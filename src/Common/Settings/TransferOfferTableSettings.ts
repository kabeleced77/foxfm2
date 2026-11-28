export interface ITransferOfferTableSettingsJson {
  extendStrengthColumn: Boolean;
  addAwpDiffColumn: Boolean;
  addNextStrengthColumn: Boolean;
}

export interface ITransferOfferTableSettings {
  extendStrengthColumnActivated(): Boolean;
  addAwpDiffColumnActivated(): Boolean;
  addNextStrengthColumnActivated(): Boolean;
  fromJson(json: unknown): ITransferOfferTableSettings;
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

  public fromJson(json: unknown): ITransferOfferTableSettings {
    const j = json as ITransferOfferTableSettingsJson;
    return new TransferOfferTableSettings(j.extendStrengthColumn, j.addAwpDiffColumn, j.addNextStrengthColumn);
  }

  public toJson(): ITransferOfferTableSettingsJson {
    return {
      extendStrengthColumn: this.extendStrengthColumn,
      addAwpDiffColumn: this.addAwpDiffColumn,
      addNextStrengthColumn: this.addNextStrengthColumn,
    };
  }
}
