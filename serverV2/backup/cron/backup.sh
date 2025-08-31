#!/bin/bash

# Прекращать выполнение при ошибке
set -e

# Директория для бэкапов
BACKUP_DIR="./backup/data"
TIMESTAMP=$(date +%Y-%m-%d-%H-%M-%S)
OUT_DIR="$BACKUP_DIR/dump_$TIMESTAMP"

# Создаём директорию, если её нет
mkdir -p "$OUT_DIR"

# Лог
echo "[INFO] Starting backup at $TIMESTAMP"

# Дамп базы данных
mongodump --uri="${MONGO_HOST}" --out="$OUT_DIR"

# Удаляем дампы старше 7 дней
find "$BACKUP_DIR" -maxdepth 1 -type d -name "dump_*" -mtime +7 -exec rm -rf {} \;

echo "[INFO] Backup completed: $OUT_DIR"
