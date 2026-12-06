import { ISettingName } from '../Toolkit/SettingName';

export class TransferMarketSaveSoldPlayersSettingName implements ISettingName {
  private settingName: string = "foxfm2.setting.transfermarket.savesoldplayers";

  constructor() { }

  public name(): string {
    return this.settingName;
  }
}
