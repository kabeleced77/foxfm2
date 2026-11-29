import { IUrl, IUrlJson } from "../Toolkit/Url"

export class TransferMarketProfessionalsUiUrl implements IUrl {
  private urlField: string;

  constructor() { this.urlField = "transfer/transfermarkt.php"; }
  public url(): string { return this.urlField; }
  public fromJson(json: IUrlJson): IUrl { return new TransferMarketProfessionalsUiUrl(); }
  public toJson(): IUrlJson { return { urlField: this.urlField }; }
}
