import { IUrl, IUrlFieldJson } from "../Toolkit/Url"

export class TransferOfferWebPageUrl implements IUrl {
  private urlField: string;

  constructor() { this.urlField = "transfer/angebote.php"; }
  public url(): string { return this.urlField; }
  public fromJson(json: unknown): IUrl { return new TransferOfferWebPageUrl(); }
  public toJson(): IUrlFieldJson { return { urlField: this.urlField }; }
}
