import { ISettingName } from "../Toolkit/SettingName";

export class SettingNameStadiumPrices implements ISettingName {
  private settingName: string = "foxfm2.stadium.prices";

  constructor() { }

  public name(): string {
    return this.settingName;
  }
}
