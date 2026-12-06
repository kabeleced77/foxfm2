import { ILogger } from "./Logger";
import { IRegisteredLoggingModule } from "./RegisteredLoggingModule";

export interface IEasyLogger {
  logger(): ILogger;
  info(msg: string): void;
  warn(msg: string): void;
  debug(msg: string): void;
  error(msg: string): void;
}

export class EasyLogger implements IEasyLogger {
  private log: ILogger;
  private loggingModule: IRegisteredLoggingModule;

  constructor(logger: ILogger, loggingModule: IRegisteredLoggingModule) {
    this.log = logger;
    this.loggingModule = loggingModule;
    this.log.registerModuleForLogging(loggingModule);
  }

  public logger(): ILogger {
    return this.log;
  }
  info(msg: string): void {
    this.log.info(this.loggingModule.name().toString(), msg.toString());
  }
  warn(msg: string): void {
    this.log.warn(this.loggingModule.name().toString(), msg.toString());
  }
  debug(msg: string): void {
    this.log.debug(this.loggingModule.name().toString(), msg.toString());
  }
  error(msg: string): void {
    this.log.error(this.loggingModule.name().toString(), msg.toString());
  }
}
