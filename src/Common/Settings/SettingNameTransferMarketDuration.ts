import { ISettingName } from "../Toolkit/SettingName";

export class SettingNameTransferMarketSellingDuration implements ISettingName {
  private settingName: string = "foxfm2.setting.transfermarket.sellingduration";

  constructor() { }

  public name(): string {
    return this.settingName;
  }
}
