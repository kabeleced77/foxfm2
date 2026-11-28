export interface ILogLevelJson {
  levelName: string;
  levelNumber: number;
}

export interface ILogLevel {
  name(): string;
  level(): number;
  update(level: ILogLevel): void;
  fromJson(json: unknown): ILogLevel;
  toJson(): ILogLevelJson;
}

export class LogLevel implements ILogLevel {
  private levelName: string;
  private levelNumber: number;

  constructor(name: string, level: number) {
    this.levelName = name;
    this.levelNumber = level;
  }

  public name(): string { return this.levelName; }
  public level(): number { return this.levelNumber; }
  public update(level: ILogLevel): void {
    this.levelNumber = level.level();
    this.levelName = level.name();
  }
  public fromJson(json: unknown): ILogLevel {
    const j = json as ILogLevelJson;
    return new LogLevel(j.levelName, j.levelNumber);
  }
  public toJson(): ILogLevelJson {
    return { levelName: this.levelName, levelNumber: this.levelNumber };
  }
}

export class LogLevelOff extends LogLevel { constructor() { super("Off", 0); } }
export class LogLevelError extends LogLevel { constructor() { super("Error", 1); } }
export class LogLevelInfo extends LogLevel { constructor() { super("Info", 2); } }
export class LogLevelWarn extends LogLevel { constructor() { super("Warn", 3); } }
export class LogLevelDebug extends LogLevel { constructor() { super("Debug", 4); } }
export class LogLevelAll extends LogLevel { constructor() { super("All", 99); } }

export const LogLevels: Array<ILogLevel> = [
  new LogLevelOff(),
  new LogLevelError(),
  new LogLevelInfo(),
  new LogLevelWarn(),
  new LogLevelDebug(),
  new LogLevelAll(),
];
