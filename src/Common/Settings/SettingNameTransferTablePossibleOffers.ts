import { ISettingName } from "../Toolkit/SettingName";

export class SettingNameTransferTablePossibleOffers implements ISettingName {
  private settingName: string = "foxfm2.setting.transfer.possibleOffers";
  constructor() { }
  public name(): string {
    return this.settingName;
  }
}
