import { IGameKind, IGameKindJson } from "./GameKind"

export interface IStadiumEntryPriceJson {
  kind: IGameKindJson;
  entryPrice: Number;
}

export interface IStadiumEntryPrice {
  kindOfGame(): IGameKind;
  price(): Number;
  fromJson(json: IStadiumEntryPriceJson): IStadiumEntryPrice;
  toJson(): IStadiumEntryPriceJson;
}

export class StadiumEntryPrice implements IStadiumEntryPrice {
  private kind: IGameKind;
  private entryPrice: Number;

  constructor(kind: IGameKind, price: Number) {
    this.kind = kind;
    this.entryPrice = price;
  }

  public kindOfGame(): IGameKind {
    return this.kind;
  }
  public price(): Number {
    return this.entryPrice;
  }
  public fromJson(json: IStadiumEntryPriceJson): IStadiumEntryPrice {
    return new StadiumEntryPrice(this.kind.fromJson(json.kind), json.entryPrice);
  }
  public toJson(): IStadiumEntryPriceJson {
    return {
      kind: this.kind.toJson(),
      entryPrice: this.entryPrice,
    };
  }
}
