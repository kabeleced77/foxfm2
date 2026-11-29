import { IUrl, IUrlJson } from "../Toolkit/Url"

export class HeaderWebPageUrl implements IUrl {
  private urlField: RegExp;

  constructor() { this.urlField = /game/; }
  public url(): RegExp { return this.urlField; }
  public fromJson(json: IUrlJson): IUrl { return new HeaderWebPageUrl(); }
  public toJson(): IUrlJson { return { urlField: this.urlField }; }
}
