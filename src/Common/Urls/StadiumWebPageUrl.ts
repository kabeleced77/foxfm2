import { IUrl, IUrlJson } from "../Toolkit/Url"

export class StadiumWebPageUrl implements IUrl {
  private urlField: string;

  constructor() { this.urlField = "stadium/stadium.php"; }
  public url(): string { return this.urlField; }
  public fromJson(json: IUrlJson): IUrl { return new StadiumWebPageUrl(); }
  public toJson(): IUrlJson { return { urlField: this.urlField }; }
}
