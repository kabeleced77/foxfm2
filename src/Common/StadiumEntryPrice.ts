import { IGameKind, IGameKindJson } from "./GameKind"

export interface IStadiumEntryPriceJson {
  kind: IGameKindJson;
  entryPrice: Number;
}

export interface IStadiumEntryPrice {
  kindOfGame(): IGameKind;
  price(): Number;
  fromJson(json: unknown): IStadiumEntryPrice;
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
  public fromJson(json: unknown): IStadiumEntryPrice {
    const j = json as IStadiumEntryPriceJson;
    return new StadiumEntryPrice(this.kind.fromJson(j.kind), j.entryPrice);
  }
  public toJson(): IStadiumEntryPriceJson {
    return {
      kind: this.kind.toJson(),
      entryPrice: this.entryPrice,
    };
  }
}
