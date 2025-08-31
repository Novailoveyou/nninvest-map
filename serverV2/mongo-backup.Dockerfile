FROM mongo:7

COPY ./backup/cron/backup.sh /backup.sh

RUN chmod +x /backup.sh

CMD ["bash", "-c", "while true; do /backup.sh; sleep 3600; done"]
