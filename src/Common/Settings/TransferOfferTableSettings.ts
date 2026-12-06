export interface ITransferOfferTableSettingsJson {
  extendStrengthColumn: boolean;
  addAwpDiffColumn: boolean;
  addNextStrengthColumn: boolean;
}

export interface ITransferOfferTableSettings {
  extendStrengthColumnActivated(): boolean;
  addAwpDiffColumnActivated(): boolean;
  addNextStrengthColumnActivated(): boolean;
  fromJson(json: ITransferOfferTableSettingsJson): ITransferOfferTableSettings;
  toJson(): ITransferOfferTableSettingsJson;
}

export class TransferOfferTableSettings implements ITransferOfferTableSettings {
  constructor(
    private readonly extendStrengthColumn: boolean,
    private readonly addAwpDiffColumn: boolean,
    private readonly addNextStrengthColumn: boolean
  ) {}

  public extendStrengthColumnActivated(): boolean { return this.extendStrengthColumn; }
  public addAwpDiffColumnActivated(): boolean { return this.addAwpDiffColumn; }
  public addNextStrengthColumnActivated(): boolean { return this.addNextStrengthColumn; }

  public fromJson(json: ITransferOfferTableSettingsJson): ITransferOfferTableSettings {
    return new TransferOfferTableSettings(json.extendStrengthColumn, json.addAwpDiffColumn, json.addNextStrengthColumn);
  }

  public toJson(): ITransferOfferTableSettingsJson {
    return {
      extendStrengthColumn: this.extendStrengthColumn,
      addAwpDiffColumn: this.addAwpDiffColumn,
      addNextStrengthColumn: this.addNextStrengthColumn,
    };
  }
}
