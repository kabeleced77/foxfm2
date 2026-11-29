export interface ITransferMarketAmateurPlayerTableSettingsJson {
  addAwpColumn: boolean;
  addAwpDiffColumn: boolean;
  addNextStrengthColumn: boolean;
  extendStrengthColumn: boolean;
}

export interface ITransferMarketAmateurPlayerTableSettings {
  addAwpColumnActivated(): boolean;
  extendStrengthColumnActivated(): boolean;
  addAwpDiffColumnActivated(): boolean;
  addNextStrengthColumnActivated(): boolean;
  fromJson(json: ITransferMarketAmateurPlayerTableSettingsJson): ITransferMarketAmateurPlayerTableSettings;
  toJson(): ITransferMarketAmateurPlayerTableSettingsJson;
}

export class TransferMarketAmateurPlayerTableSettings implements ITransferMarketAmateurPlayerTableSettings {
  private readonly addAwpColumn: boolean;
  private readonly addAwpDiffColumn: boolean;
  private readonly addNextStrengthColumn: boolean;
  private readonly extendStrengthColumn: boolean;

  constructor(addAwpColumn: boolean, addAwpDiffColumn: boolean, addNextStrengthColumn: boolean, extendStrengthColumn: boolean) {
    this.addAwpColumn = addAwpColumn;
    this.addAwpDiffColumn = addAwpDiffColumn;
    this.addNextStrengthColumn = addNextStrengthColumn;
    this.extendStrengthColumn = extendStrengthColumn;
  }

  public addAwpColumnActivated(): boolean { return this.addAwpColumn; }
  public addAwpDiffColumnActivated(): boolean { return this.addAwpDiffColumn; }
  public addNextStrengthColumnActivated(): boolean { return this.addNextStrengthColumn; }
  public extendStrengthColumnActivated(): boolean { return this.extendStrengthColumn; }

  public fromJson(json: ITransferMarketAmateurPlayerTableSettingsJson): ITransferMarketAmateurPlayerTableSettings {
    return new TransferMarketAmateurPlayerTableSettings(json.addAwpColumn, json.addAwpDiffColumn, json.addNextStrengthColumn, json.extendStrengthColumn);
  }

  public toJson(): ITransferMarketAmateurPlayerTableSettingsJson {
    return {
      addAwpColumn: this.addAwpColumn,
      addAwpDiffColumn: this.addAwpDiffColumn,
      addNextStrengthColumn: this.addNextStrengthColumn,
      extendStrengthColumn: this.extendStrengthColumn,
    };
  }
}
