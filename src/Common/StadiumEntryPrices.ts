import { IStadiumEntryPrice, IStadiumEntryPriceJson } from './StadiumEntryPrice'

export interface IStadiumEntryPricesJson {
  priceLeague: IStadiumEntryPriceJson;
  priceFriendly: IStadiumEntryPriceJson;
  priceCup: IStadiumEntryPriceJson;
}

export interface IStadiumEntryPrices {
  league(): IStadiumEntryPrice;
  friendly(): IStadiumEntryPrice;
  cup(): IStadiumEntryPrice;
  fromJson(json: unknown): IStadiumEntryPrices;
  toJson(): IStadiumEntryPricesJson;
}

export class StadiumEntryPrices implements IStadiumEntryPrices {
  private priceLeague: IStadiumEntryPrice;
  private priceFriendly: IStadiumEntryPrice;
  private priceCup: IStadiumEntryPrice;

  constructor(league: IStadiumEntryPrice, friendly: IStadiumEntryPrice, cup: IStadiumEntryPrice) {
    this.priceLeague = league;
    this.priceFriendly = friendly;
    this.priceCup = cup;
  }

  public league() { return this.priceLeague; }
  public friendly() { return this.priceFriendly; }
  public cup() { return this.priceCup; }

  public fromJson(json: unknown): IStadiumEntryPrices {
    const j = json as IStadiumEntryPricesJson;
    return new StadiumEntryPrices(
      this.priceLeague.fromJson(j.priceLeague),
      this.priceFriendly.fromJson(j.priceFriendly),
      this.priceCup.fromJson(j.priceCup),
    );
  }

  public toJson(): IStadiumEntryPricesJson {
    return {
      priceLeague: this.priceLeague.toJson(),
      priceFriendly: this.priceFriendly.toJson(),
      priceCup: this.priceCup.toJson(),
    };
  }
}
