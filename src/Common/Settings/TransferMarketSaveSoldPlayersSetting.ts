import { IUserSetting } from "../Toolkit/UserSetting";

export interface ITransferMarketSaveSoldPlayersSettingJson {
  saveSoldPlayersActivated: Boolean;
}

export interface ITransferMarketSaveSoldPlayersSetting extends IUserSetting {
  fromJson(json: unknown): ITransferMarketSaveSoldPlayersSetting;
  toJson(): ITransferMarketSaveSoldPlayersSettingJson;
}

export class TransferMarketSaveSoldPlayersSetting implements ITransferMarketSaveSoldPlayersSetting {
  constructor(private saveSoldPlayersActivated: Boolean) { }

  public activated(): Boolean { return this.saveSoldPlayersActivated; }

  public fromJson(json: unknown): ITransferMarketSaveSoldPlayersSetting {
    const j = json as ITransferMarketSaveSoldPlayersSettingJson;
    return new TransferMarketSaveSoldPlayersSetting(j.saveSoldPlayersActivated);
  }

  public toJson(): ITransferMarketSaveSoldPlayersSettingJson {
    return { saveSoldPlayersActivated: this.saveSoldPlayersActivated };
  }
}
