import { IUrl, IUrlJson } from "../Toolkit/Url"

export class TransferOfferWebPageUrl implements IUrl {
  private urlField: string;

  constructor() { this.urlField = "transfer/angebote.php"; }
  public url(): string { return this.urlField; }
  public fromJson(json: IUrlJson): IUrl { return new TransferOfferWebPageUrl(); }
  public toJson(): IUrlJson { return { urlField: this.urlField }; }
}
