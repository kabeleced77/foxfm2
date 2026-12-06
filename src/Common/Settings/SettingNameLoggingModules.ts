import { ISettingName } from "../Toolkit/SettingName";

export class SettingNameLoggingModules implements ISettingName {
  private nameField: string;

  constructor() {
    this.nameField = "foxfm2.logger.loggingModules";
  }
  name(): string {
    return this.nameField;
  }
}
