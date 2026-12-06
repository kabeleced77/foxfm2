import { ISettingName } from "../Toolkit/SettingName";

export class SettingNameTeamTable implements ISettingName {
  private settingName: string = "foxfm2.teamui.setting";
  constructor() { }
  public name(): string {
    return this.settingName;
  }
}
