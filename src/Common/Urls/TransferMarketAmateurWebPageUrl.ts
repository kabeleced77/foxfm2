import { IUrl, IUrlFieldJson } from "../Toolkit/Url"

export class TransferMarketAmateurWebPageUrl implements IUrl {
  private urlField: string;

  constructor() { this.urlField = "transfer/amas.php"; }
  public url(): string { return this.urlField; }
  public fromJson(json: unknown): IUrl { return new TransferMarketAmateurWebPageUrl(); }
  public toJson(): IUrlFieldJson { return { urlField: this.urlField }; }
}
