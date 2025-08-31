ENV_FILE = .env

prod:
	@cp .env.prod $(ENV_FILE)
	@echo "Switched to .env.prod → .env"

local:
	@cp .env.local $(ENV_FILE)
	@echo "Switched to .env.local → .env"

show:
	@echo "Current .env:"
	@cat $(ENV_FILE)
