import { ISettingName } from "../Toolkit/SettingName";

export class SettingNameTransferMarketProfessionalsSearchResultTable implements ISettingName {
  private settingName: string = "foxfm2.setting.transfer.market.professionals.searchresulttable";
  constructor() { }
  public name(): string {
    return this.settingName;
  }
}
