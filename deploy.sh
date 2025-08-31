#!/bin/bash

SERVER_USER="root"
SERVER_IP="195.19.98.199"
DIVIDER="----------------------------------------------"

function copyDirectoryToServer() {
    scp -r $1 $SERVER_USER@$SERVER_IP:$2
}

function copyFileToServer() {
    scp $1 $SERVER_USER@$SERVER_IP:$2
}

function copyAllFilesAndDirectoriesToServer() {
    scp -rp $1 $SERVER_USER@$SERVER_IP$2
}

function runCommandsOnServer() {
    ssh $SERVER_USER@$SERVER_IP $1
}

function buildServer() {
    echo "Build server..."
    cd ./server
    npm run build
    cd ../
}

function buildFrontend() {
    echo "Build frontend..."
    cd ./client
    npm run build
    cd ../
}

function deployFrontend() {
    echo "Removing frontend bundle..."
    runCommandsOnServer "rm -rf ./newmap.nn-invest.ru/ && exit"
    echo "End remove"

    echo "Start copying frontend bundle..."
    copyDirectoryToServer "dist/newmap.nn-invest.ru" "/root/newmap.nn-invest.ru/"
    echo "End copy"

    echo "Replacing nginx bundle..."
    runCommandsOnServer "rm -rf /var/www/html/newmap.nn-invest.ru/ && cp -r newmap.nn-invest.ru/ /var/www/html/newmap.nn-invest.ru/ && exit"
    echo "End replace"

    echo $DIVIDER
}

function deployServer() {
    echo "Removing server bundle..."
    runCommandsOnServer "rm -f ./server.js && exit"
    echo "End remove"

    echo "Start copying server file..."
    copyFileToServer "dist/server.js" "/root"
    echo "Copy server!"

    echo "Restart server..."
    runCommandsOnServer "pm2 restart newmap.nn-invest.ru"
    echo $DIVIDER
}

echo "Start deploy!"
echo $DIVIDER

if [ -n "$1" ]
then
    if [ "$1" = "all" ]
    then
        buildServer
        buildFrontend
        deployServer
        deployFrontend
    fi

    if [ "$1" = "frontend" ] || [ "$1" = "fr" ]
    then
        buildFrontend
        deployFrontend
    fi

    if [ "$1" = "frontend-deploy" ] || [ "$1" = "fr-deploy" ]
    then
        deployFrontend
    fi

    if [ "$1" = "backend" ] || [ "$1" = "bk" ]
    then
        buildServer
        deployServer
    fi

    if [ "$1" = "backend-deploy" ] || [ "$1" = "bk-deploy" ]
    then
        deployServer
    fi
else 
    buildServer
    buildFrontend
    deployServer
    deployFrontend
fi
echo "Done!"