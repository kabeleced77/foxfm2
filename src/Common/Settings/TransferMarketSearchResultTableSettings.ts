export interface ITransferMarketSearchResultTableSettingsJson {
  extendStrengthColumn: boolean;
  addAwpColumn: boolean;
  addAwpDiffColumn: boolean;
  addNextStrengthColumn: boolean;
  addColumnTransferPriceCurrentStrength: boolean;
  addColumnTransferPriceNextStrength: boolean;
  addColumnTransferPriceNextAgeCurrentStrength: boolean;
  addColumnTransferPriceNextAgeNextStrength: boolean;
}

export interface ITransferMarketSearchResultTableSettings {
  addTransferPriceStrengthColumnActivated(): boolean;
  addTransferPriceNextStrengthColumnActivated(): boolean;
  addTransferPriceNextAgeStrengthColumnActivated(): boolean;
  addTransferPriceNextAgeNextStrengthColumnActivated(): boolean;
  extendStrengthColumnActivated(): boolean;
  addAwpColumnActivated(): boolean;
  addAwpDiffColumnActivated(): boolean;
  addNextStrengthColumnActivated(): boolean;
  fromJson(json: ITransferMarketSearchResultTableSettingsJson): ITransferMarketSearchResultTableSettings;
  toJson(): ITransferMarketSearchResultTableSettingsJson;
}

export class TransferMarketSearchResultTableSettings implements ITransferMarketSearchResultTableSettings {
  private readonly extendStrengthColumn: boolean;
  private readonly addAwpColumn: boolean;
  private readonly addAwpDiffColumn: boolean;
  private readonly addNextStrengthColumn: boolean;

  constructor(
    extendStrengthColumn: boolean,
    addAwpColumn: boolean,
    addAwpDiffColumn: boolean,
    addNextStrengthColumn: boolean,
    private readonly addColumnTransferPriceCurrentStrength: boolean,
    private readonly addColumnTransferPriceNextStrength: boolean,
    private readonly addColumnTransferPriceNextAgeCurrentStrength: boolean,
    private readonly addColumnTransferPriceNextAgeNextStrength: boolean,
  ) {
    this.extendStrengthColumn = extendStrengthColumn;
    this.addAwpColumn = addAwpColumn;
    this.addAwpDiffColumn = addAwpDiffColumn;
    this.addNextStrengthColumn = addNextStrengthColumn;
  }

  public extendStrengthColumnActivated(): boolean { return this.extendStrengthColumn; }
  public addAwpColumnActivated(): boolean { return this.addAwpColumn; }
  public addAwpDiffColumnActivated(): boolean { return this.addAwpDiffColumn; }
  public addNextStrengthColumnActivated(): boolean { return this.addNextStrengthColumn; }
  public addTransferPriceStrengthColumnActivated() { return this.addColumnTransferPriceCurrentStrength; }
  public addTransferPriceNextStrengthColumnActivated() { return this.addColumnTransferPriceNextStrength; }
  public addTransferPriceNextAgeStrengthColumnActivated() { return this.addColumnTransferPriceNextAgeCurrentStrength; }
  public addTransferPriceNextAgeNextStrengthColumnActivated() { return this.addColumnTransferPriceNextAgeNextStrength; }

  public fromJson(json: ITransferMarketSearchResultTableSettingsJson): ITransferMarketSearchResultTableSettings {
    return new TransferMarketSearchResultTableSettings(
      json.extendStrengthColumn,
      json.addAwpColumn,
      json.addAwpDiffColumn,
      json.addNextStrengthColumn,
      json.addColumnTransferPriceCurrentStrength,
      json.addColumnTransferPriceNextStrength,
      json.addColumnTransferPriceNextAgeCurrentStrength,
      json.addColumnTransferPriceNextAgeNextStrength,
    );
  }

  public toJson(): ITransferMarketSearchResultTableSettingsJson {
    return {
      extendStrengthColumn: this.extendStrengthColumn,
      addAwpColumn: this.addAwpColumn,
      addAwpDiffColumn: this.addAwpDiffColumn,
      addNextStrengthColumn: this.addNextStrengthColumn,
      addColumnTransferPriceCurrentStrength: this.addColumnTransferPriceCurrentStrength,
      addColumnTransferPriceNextStrength: this.addColumnTransferPriceNextStrength,
      addColumnTransferPriceNextAgeCurrentStrength: this.addColumnTransferPriceNextAgeCurrentStrength,
      addColumnTransferPriceNextAgeNextStrength: this.addColumnTransferPriceNextAgeNextStrength,
    };
  }
}
