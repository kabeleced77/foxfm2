import { IUrl, IUrlJson } from "../Toolkit/Url"

export class TransferMarketAmateurWebPageUrl implements IUrl {
  private urlField: string;

  constructor() { this.urlField = "transfer/amas.php"; }
  public url(): string { return this.urlField; }
  public fromJson(json: IUrlJson): IUrl { return new TransferMarketAmateurWebPageUrl(); }
  public toJson(): IUrlJson { return { urlField: this.urlField }; }
}
