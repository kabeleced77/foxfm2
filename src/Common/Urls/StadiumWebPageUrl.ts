import { IUrl, IUrlFieldJson } from "../Toolkit/Url"

export class StadiumWebPageUrl implements IUrl {
  private urlField: string;

  constructor() { this.urlField = "stadium/stadium.php"; }
  public url(): string { return this.urlField; }
  public fromJson(json: unknown): IUrl { return new StadiumWebPageUrl(); }
  public toJson(): IUrlFieldJson { return { urlField: this.urlField }; }
}
