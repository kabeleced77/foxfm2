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
  fromJson(json: IStadiumEntryPricesJson): IStadiumEntryPrices;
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

  public fromJson(json: IStadiumEntryPricesJson): IStadiumEntryPrices {
    return new StadiumEntryPrices(
      this.priceLeague.fromJson(json.priceLeague),
      this.priceFriendly.fromJson(json.priceFriendly),
      this.priceCup.fromJson(json.priceCup),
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
