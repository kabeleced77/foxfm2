import { IGameKind, IGameKindJson } from "./GameKind"

export interface IStadiumEntryPriceJson {
  kind: IGameKindJson;
  entryPrice: number;
}

export interface IStadiumEntryPrice {
  kindOfGame(): IGameKind;
  price(): number;
  fromJson(json: IStadiumEntryPriceJson): IStadiumEntryPrice;
  toJson(): IStadiumEntryPriceJson;
}

export class StadiumEntryPrice implements IStadiumEntryPrice {
  constructor(
    private readonly kind: IGameKind,
    private readonly entryPrice: number
  ) {}

  public kindOfGame(): IGameKind {
    return this.kind;
  }
  public price(): number {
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
