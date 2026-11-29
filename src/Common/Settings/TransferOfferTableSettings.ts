export interface ITransferOfferTableSettingsJson {
  extendStrengthColumn: Boolean;
  addAwpDiffColumn: Boolean;
  addNextStrengthColumn: Boolean;
}

export interface ITransferOfferTableSettings {
  extendStrengthColumnActivated(): Boolean;
  addAwpDiffColumnActivated(): Boolean;
  addNextStrengthColumnActivated(): Boolean;
  fromJson(json: ITransferOfferTableSettingsJson): ITransferOfferTableSettings;
  toJson(): ITransferOfferTableSettingsJson;
}

export class TransferOfferTableSettings implements ITransferOfferTableSettings {
  private readonly extendStrengthColumn: Boolean;
  private readonly addAwpDiffColumn: Boolean;
  private readonly addNextStrengthColumn: Boolean;

  constructor(extendStrengthColumn: Boolean, addAwpDiffColumn: Boolean, addNextStrengthColumn: Boolean) {
    this.extendStrengthColumn = extendStrengthColumn;
    this.addAwpDiffColumn = addAwpDiffColumn;
    this.addNextStrengthColumn = addNextStrengthColumn;
  }

  public extendStrengthColumnActivated(): Boolean { return this.extendStrengthColumn; }
  public addAwpDiffColumnActivated(): Boolean { return this.addAwpDiffColumn; }
  public addNextStrengthColumnActivated(): Boolean { return this.addNextStrengthColumn; }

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
