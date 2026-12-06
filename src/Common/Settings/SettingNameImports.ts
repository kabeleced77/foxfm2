import { ISettingName } from "../Toolkit/SettingName";

export class SettingNameImportTransfers implements ISettingName {
  private settingName: string = "foxfm2.setting.import.transfers";

  constructor() { }

  public name(): string {
    return this.settingName;
  }
}
