import { IUrl, IUrlFieldJson } from "../Toolkit/Url"

export class TransferMarketProfessionalsUiUrl implements IUrl {
  private urlField: string;

  constructor() { this.urlField = "transfer/transfermarkt.php"; }
  public url(): string { return this.urlField; }
  public fromJson(json: unknown): IUrl { return new TransferMarketProfessionalsUiUrl(); }
  public toJson(): IUrlFieldJson { return { urlField: this.urlField }; }
}
