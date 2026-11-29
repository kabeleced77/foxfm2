import { IUserSetting } from "../Toolkit/UserSetting";

export interface ITransferMarketSaveSoldPlayersSettingJson {
  saveSoldPlayersActivated: Boolean;
}

export interface ITransferMarketSaveSoldPlayersSetting extends IUserSetting {
  fromJson(json: ITransferMarketSaveSoldPlayersSettingJson): ITransferMarketSaveSoldPlayersSetting;
  toJson(): ITransferMarketSaveSoldPlayersSettingJson;
}

export class TransferMarketSaveSoldPlayersSetting implements ITransferMarketSaveSoldPlayersSetting {
  constructor(private saveSoldPlayersActivated: Boolean) { }

  public activated(): Boolean { return this.saveSoldPlayersActivated; }

  public fromJson(json: ITransferMarketSaveSoldPlayersSettingJson): ITransferMarketSaveSoldPlayersSetting {
    return new TransferMarketSaveSoldPlayersSetting(json.saveSoldPlayersActivated);
  }

  public toJson(): ITransferMarketSaveSoldPlayersSettingJson {
    return { saveSoldPlayersActivated: this.saveSoldPlayersActivated };
  }
}
