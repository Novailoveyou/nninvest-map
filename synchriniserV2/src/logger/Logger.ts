class Logger {
  // eslint-disable-next-line class-methods-use-this
  public debug(message: string, ...args: unknown[]): void {
    // eslint-disable-next-line no-console
    console.debug(`[DEBUG] ${message}`, ...args);
  }

  // eslint-disable-next-line class-methods-use-this
  public message(message: string, ...args: unknown[]): void {
    // eslint-disable-next-line no-console
    console.log(`[INFO] ${message}`, ...args);
  }

  // eslint-disable-next-line class-methods-use-this
  public error(message: string, ...args: unknown[]): void {
    // eslint-disable-next-line no-console
    console.error(`[ERROR] ${message}`, ...args);
  }
}

export { Logger };

// TODO Добавить логгер в телегу и возможность внедрить зависимость для других сервисов и уровни логирования
