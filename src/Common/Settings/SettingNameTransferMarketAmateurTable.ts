import { ISettingName } from "../Toolkit/SettingName";

export class SettingNameTransferMarketAmateurTable implements ISettingName {
  private settingName: string = "foxfm2.setting.transfermarket.amateur.playertable";
  constructor() { }
  public name(): string {
    return this.settingName;
  }
}
