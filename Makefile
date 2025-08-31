.PHONY: up down build rebuild clean logs help

# Показать справку по всем командам
help:
	@echo "Доступные команды:"
	@echo "  make up              - Запуск всех контейнеров"
	@echo "  make down            - Остановка всех контейнеров"
	@echo "  make build           - Сборка всех контейнеров"
	@echo "  make rebuild         - Пересборка всех контейнеров (остановка, пересборка, запуск)"
	@echo "  make clean           - Очистка всех контейнеров и томов"
	@echo "  make logs            - Просмотр логов всех контейнеров"
	@echo "  make status          - Проверка статуса контейнеров"
	@echo ""
	@echo "Команды для работы с конкретными сервисами:"
	@echo "  make logs-service SERVICE=map.frontend    - Просмотр логов конкретного сервиса"
	@echo "  make restart-service SERVICE=map.frontend - Перезапуск конкретного сервиса"
	@echo ""
	@echo "Примеры использования:"
	@echo "  make logs-service SERVICE=map.backend     - Просмотр логов бэкенда"
	@echo "  make restart-service SERVICE=map.mongodb  - Перезапуск базы данных"

# Запуск всех контейнеров
up:
	docker-compose up -d

# Остановка всех контейнеров
down:
	docker-compose down

# Сборка всех контейнеров
build:
	docker-compose build

# Пересборка всех контейнеров
rebuild:
	docker-compose down
	docker-compose build --no-cache
	docker-compose up -d

# Очистка всех контейнеров и томов
clean:
	docker-compose down -v
	docker system prune -f

# Просмотр логов всех контейнеров
logs:
	docker-compose logs -f

# Просмотр логов конкретного сервиса (использовать: make logs-service SERVICE=map.frontend)
logs-service:
	docker-compose logs -f $(SERVICE)

# Перезапуск конкретного сервиса (использовать: make restart-service SERVICE=map.frontend)
restart-service:
	docker-compose restart $(SERVICE)

# Проверка статуса контейнеров
status:
	docker-compose ps

# Пересобрать фронтед
rf:
	docker-compose up --build map.frontend
