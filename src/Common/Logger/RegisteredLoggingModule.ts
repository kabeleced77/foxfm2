import { ILogLevel, ILogLevelJson } from "./LogLevel"

export interface IRegisteredLoggingModuleJson {
  moduleName: string;
  moduleLogLevel: ILogLevelJson;
}

export interface IRegisteredLoggingModule {
  name(): string;
  logLevel(): ILogLevel;
  changeLogLevel(level: ILogLevel): void;
  fromJson(json: unknown): IRegisteredLoggingModule;
  toJson(): IRegisteredLoggingModuleJson;
}

export class RegisteredLoggingModule implements IRegisteredLoggingModule {
  private moduleName: string;
  private moduleLogLevel: ILogLevel;

  constructor(name: string, logLevel: ILogLevel) {
    this.moduleName = name;
    this.moduleLogLevel = logLevel;
  }

  public name(): string { return this.moduleName; }
  public logLevel(): ILogLevel { return this.moduleLogLevel; }
  public changeLogLevel(logLevel: ILogLevel): void { this.moduleLogLevel = logLevel; }

  public fromJson(json: unknown): IRegisteredLoggingModule {
    const j = json as IRegisteredLoggingModuleJson;
    return new RegisteredLoggingModule(j.moduleName, this.moduleLogLevel.fromJson(j.moduleLogLevel));
  }

  public toJson(): IRegisteredLoggingModuleJson {
    return {
      moduleName: this.moduleName,
      moduleLogLevel: this.moduleLogLevel.toJson(),
    };
  }
}
