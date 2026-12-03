export interface ITransferMarketSellingDurationSettingsJson {
  changeDefaultSellingDurationActivated: boolean;
  defaultSellingDurationValue: number;
}

export interface ITransferMarketSellingDurationSettings {
  activated(): boolean;
  defaultSellingDuration(): number;
  fromJson(json: ITransferMarketSellingDurationSettingsJson): ITransferMarketSellingDurationSettings;
  toJson(): ITransferMarketSellingDurationSettingsJson;
}

export class TransferMarketSellingDurationSettings implements ITransferMarketSellingDurationSettings {
  constructor(
    private readonly changeDefaultSellingDurationActivated: boolean,
    private readonly defaultSellingDurationValue: number
  ) {}

  public activated(): boolean { return this.changeDefaultSellingDurationActivated; }
  public defaultSellingDuration(): number { return this.defaultSellingDurationValue; }

  public fromJson(json: ITransferMarketSellingDurationSettingsJson): ITransferMarketSellingDurationSettings {
    return new TransferMarketSellingDurationSettings(json.changeDefaultSellingDurationActivated, json.defaultSellingDurationValue);
  }

  public toJson(): ITransferMarketSellingDurationSettingsJson {
    return {
      changeDefaultSellingDurationActivated: this.changeDefaultSellingDurationActivated,
      defaultSellingDurationValue: this.defaultSellingDurationValue,
    };
  }
}
