import { ISetting } from "../Toolkit/Setting"
import { IGameKind } from '../GameKind';
import { GameKindLeague, GameKindFriendly, GameKindCup } from '../GameKind';
import { IStadiumOverallEntryPrices } from '../StadiumOverallEntryPrices';
import { StadiumOverallEntryPrices } from '../StadiumOverallEntryPrices';
import { StadiumEntryPrices } from '../StadiumEntryPrices';
import { StadiumEntryPrice } from '../StadiumEntryPrice';
import { ISettingName } from "../Toolkit/SettingName";
import { StorageLocal } from "../Toolkit/StorageLocal";

export interface IStadiumOverallEntryPricesSetting {
  overallEntryPrices(): Promise<IStadiumOverallEntryPrices>;
  changeOverallEntryPrice(kindOfGame: IGameKind, price: number): void;
  changeOverallEntryPricesStatus(status: Boolean): void;
  changeOverallEntryPriceLeague(price: number): void;
  changeOverallEntryPriceFriendly(price: number): void;
  changeOverallEntryPriceCup(price: number): void;
}

export class SettingNameStadiumOverllEntryPrices implements ISettingName {
  private settingName: string = 'foxfm2.stadium.overallEntryPrices';
  constructor() {}
  public name(): string {
    return this.settingName;
  }
}


export class StadiumOverallEntryPricesSetting implements IStadiumOverallEntryPricesSetting {
  private stadiumOverallEntryPrices: ISetting<IStadiumOverallEntryPrices>;

  constructor() {
    this.stadiumOverallEntryPrices = new StorageLocal<IStadiumOverallEntryPrices>(
      new SettingNameStadiumOverllEntryPrices(),
      new StadiumOverallEntryPrices(
        false,
        new StadiumEntryPrices(
          new StadiumEntryPrice(
            new GameKindLeague(),
            1
          ),
          new StadiumEntryPrice(
            new GameKindFriendly(),
            1
          ),
          new StadiumEntryPrice(
            new GameKindCup(),
            1
          )
        )
      )
    );
  }

  public overallEntryPrices(): Promise<IStadiumOverallEntryPrices> {
    return this.stadiumOverallEntryPrices.value();
  }

  public changeOverallEntryPricesStatus(status: Boolean): void {
    this.stadiumOverallEntryPrices.update((prices: IStadiumOverallEntryPrices) => {
      prices.activate(status.valueOf());
      return prices;
    });
  }

  public changeOverallEntryPrice(kindOfGame: IGameKind, price: number): void {
    switch (kindOfGame.name()) {
      case new GameKindLeague().name():
        this.changeOverallEntryPriceLeague(price);
        break;
      case new GameKindFriendly().name():
        this.changeOverallEntryPriceFriendly(price);
        break;
      case new GameKindCup().name():
        this.changeOverallEntryPriceCup(price);
        break;
      default:
        break;
    }
  }

  public changeOverallEntryPriceLeague(price: number): void {
    this.stadiumOverallEntryPrices.update((overallEntryPrices: IStadiumOverallEntryPrices) => {
      overallEntryPrices.updatePrices(
        new StadiumEntryPrices(
          new StadiumEntryPrice(
            new GameKindLeague(),
            price
          ),
          overallEntryPrices.prices().friendly(),
          overallEntryPrices.prices().cup()
        )
      );
      return overallEntryPrices;
    });
  }

  public changeOverallEntryPriceFriendly(price: number): void {
    this.stadiumOverallEntryPrices.update((overallEntryPrices: IStadiumOverallEntryPrices) => {
      overallEntryPrices.updatePrices(
        new StadiumEntryPrices(
          overallEntryPrices.prices().league(),
          new StadiumEntryPrice(
            new GameKindFriendly(),
            price
          ),
          overallEntryPrices.prices().cup()
        )
      );
      return overallEntryPrices;
    });
  }

  public changeOverallEntryPriceCup(price: number): void {
    this.stadiumOverallEntryPrices.update((overallEntryPrices: IStadiumOverallEntryPrices) => {
      overallEntryPrices.updatePrices(
        new StadiumEntryPrices(
          overallEntryPrices.prices().league(),
          overallEntryPrices.prices().friendly(),
          new StadiumEntryPrice(
            new GameKindCup(),
            price
          )
        )
      );
      return overallEntryPrices;
    });
  }
}
