#!/bin/bash
# backup.sh

TIMESTAMP=$(date +%Y%m%d_%H%M%S)
BACKUP_DIR="./backups/backup_$TIMESTAMP"
MONGODB_URI="mongodb://invest:AaBb1122!!@localhost:27017/invest-map"

# Создание дампа
mongodump --uri="$MONGODB_URI" --out="$BACKUP_DIR"

# Архивирование
tar -czf "$BACKUP_DIR.tar.gz" "$BACKUP_DIR"

# Удаление временной директории
rm -rf "$BACKUP_DIR"

echo "Backup created: $BACKUP_DIR.tar.gz"
