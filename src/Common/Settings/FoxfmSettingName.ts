import { ISettingName } from "../Toolkit/SettingName";

export class FoxfmSettingName implements ISettingName {
  private settingName: string = "foxfm2.setting.application";

  constructor() { }

  public name(): string {
    return this.settingName;
  }
}
