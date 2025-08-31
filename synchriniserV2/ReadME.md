# Синхронизатор Map-GIS

Сервис для двунаправленной синхронизации данных между Map и GIS системами.

## Структура проекта

```
synchriniserV2/
├── src/
│   ├── app.ts                 # Точка входа приложения
│   │
│   ├── interfaces/           # Интерфейсы и типы
│   │   ├── IMapData.ts      # Интерфейс данных Map
│   │   ├── IGisData.ts      # Интерфейс данных GIS
│   │   ├── ISyncEngine.ts   # Интерфейс движка синхронизации
│   │   └── ISaveEngine.ts   # Интерфейс движка сохранения
│   │
│   ├── services/            # Сервисы синхронизации
│   │   ├── mapSyncService.ts    # Сервис Map → GIS
│   │   └── gisSyncService.ts    # Сервис GIS → Map
│   │
│   ├── clients/             # Клиенты внешних сервисов
│   │   └── gisClient.ts     # SOAP клиент для GIS
│   │
│   ├── storage/             # Хранение данных
│   │   └── mapSaveEngine.ts # Движок сохранения в MongoDB
│   │
│   ├── models/              # Модели данных
│   │   └── mapData.ts       # Модель данных Map
│   │
│   ├── utils/               # Утилиты
│   │   ├── Logger.ts        # Логирование
│   │   └── dataTransformer.ts # Преобразование данных
│   │
│   └── types/               # Типы TypeScript
│       └── soap.d.ts        # Типы для SOAP клиента
│
├── .env                     # Конфигурация окружения
├── .env.example            # Пример конфигурации
├── package.json            # Зависимости и скрипты
├── tsconfig.json           # Конфигурация TypeScript
└── README.md               # Документация
```

## Компоненты

### Интерфейсы (`interfaces/`)
- `IMapData.ts` - структура данных Map системы
- `IGisData.ts` - структура данных GIS системы
- `ISyncEngine.ts` - интерфейс для движков синхронизации
- `ISaveEngine.ts` - интерфейс для движков сохранения

### Сервисы (`services/`)
- `mapSyncService.ts` - синхронизация из Map в GIS
- `gisSyncService.ts` - синхронизация из GIS в Map

### Клиенты (`clients/`)
- `gisClient.ts` - SOAP клиент для работы с GIS API

### Хранение (`storage/`)
- `mapSaveEngine.ts` - работа с MongoDB

### Модели (`models/`)
- `mapData.ts` - Mongoose модель для данных Map

### Утилиты (`utils/`)
- `Logger.ts` - система логирования
- `dataTransformer.ts` - преобразование данных между форматами

### Типы (`types/`)
- `soap.d.ts` - типы для SOAP клиента

## Конфигурация

### Переменные окружения (.env)
```env
# Настройки синхронизации
SERVICE_TIMEOUT=01:00:00
SERVICE_MAP_TO_GIS=true
SERVICE_GIS_TO_MAP=true

# MongoDB
MONGO_URI=mongodb://localhost:27017/map_db

# GIS SOAP
SOAP_URL=http://localhost:8080/gis?wsdl
```

## Запуск

### Установка зависимостей
```bash
pnpm install
```

### Режим разработки
```bash
pnpm dev
```

### Production режим
```bash
pnpm build
pnpm start
```

## Особенности реализации

1. **Типизация**
   - Строгая типизация всех данных
   - Интерфейсы для всех компонентов
   - Типы для SOAP клиента

2. **Оптимизация**
   - Индексы в MongoDB
   - Кэширование SOAP клиента
   - Пакетная обработка данных

3. **Безопасность**
   - Валидация данных
   - Обработка ошибок
   - Безопасное хранение конфигурации

4. **Масштабируемость**
   - Модульная архитектура
   - Легко добавлять новые преобразования
   - Поддержка фильтрации данных

Основные методы из документации: 
getCatalogList — список доступных каталогов.
getCatalogSpec — спецификация каталога (атрибуты).
getCatalogItems — получение объектов каталога.
setDataIn — добавление/обновление объектов.
getDictItem(s) — справочники.


Как будет строиться процесс заполнения
Получить список доступных каталогов:

getCatalogList

Например, каталог Инвестплощадки (id = 9277).

Получить описание структуры каталога:

getCatalogSpec

### Какие есть поля у объектов (field_id, tech_name, type, title).
- Получить все элементы каталога: getCatalogItems
Сами объекты недвижимости, с их полями.
- Преобразовать полученные объекты в формат твоих MongoDB коллекций:
Сопоставить поля из GIS → в objectentities. Отдельно вытянуть справочники → в categories, landcategories, typeofownerships и т.д.
Сохранить в базу данных MongoDB.
```
[GIS Сервис]
|
|-- getCatalogList() → Каталоги (идентификаторы каталогов)
|
|-- getCatalogSpec(catalogId) → Поля объектов
|
|-- getCatalogItems(catalogId) → Объекты каталога
|
|-- трансформация в Mongo формат
|
|-- заполнение коллекций:
- objectentities
- categories
- landcategories
- typeofownerships
```
