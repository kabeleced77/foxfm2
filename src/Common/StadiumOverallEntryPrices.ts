import { IStadiumEntryPrices, IStadiumEntryPricesJson } from './StadiumEntryPrices'

export interface IStadiumOverallEntryPricesJson {
  overallPricesActivated: boolean;
  overallPrices: IStadiumEntryPricesJson;
}

export interface IStadiumOverallEntryPrices {
  activated(): boolean;
  activate(status: boolean): void;
  prices(): IStadiumEntryPrices;
  updatePrices(prices: IStadiumEntryPrices): void;
  fromJson(json: unknown): IStadiumOverallEntryPrices;
  toJson(): IStadiumOverallEntryPricesJson;
}

export class StadiumOverallEntryPrices implements IStadiumOverallEntryPrices {
  private overallPricesActivated: boolean;
  private overallPrices: IStadiumEntryPrices;

  constructor(activated: boolean, prices: IStadiumEntryPrices) {
    this.overallPricesActivated = activated;
    this.overallPrices = prices;
  }

  public activated(): boolean { return this.overallPricesActivated; }
  public activate(status: boolean): void { this.overallPricesActivated = status; }
  public prices(): IStadiumEntryPrices { return this.overallPrices; }
  public updatePrices(prices: IStadiumEntryPrices): void { this.overallPrices = prices; }

  public fromJson(json: unknown): IStadiumOverallEntryPrices {
    const j = json as IStadiumOverallEntryPricesJson;
    return new StadiumOverallEntryPrices(
      j.overallPricesActivated,
      this.overallPrices.fromJson(j.overallPrices),
    );
  }

  public toJson(): IStadiumOverallEntryPricesJson {
    return {
      overallPricesActivated: this.overallPricesActivated,
      overallPrices: this.overallPrices.toJson(),
    };
  }
}
