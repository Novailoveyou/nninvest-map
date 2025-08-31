// 1. Создаём пользователя с правами доступа к базе 'invest-map'
db = db.getSiblingDB("invest-map");

db.createUser({
  user: "invest",
  pwd: "AaBb1122!!",
  roles: [
    {
      role: "readWrite",
      db: "invest-map",
    },
  ],
});

// 2. Создаём начальную коллекцию, чтобы база действительно появилась
db.init.insertOne({
  createdAt: new Date(),
  message: "База invest-map инициализирована автоматически.",
});
