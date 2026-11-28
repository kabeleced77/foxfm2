import { IUrl, IUrlFieldJson } from "../Toolkit/Url"

export class HeaderWebPageUrl implements IUrl {
  private urlField: RegExp;

  constructor() { this.urlField = /game/; }
  public url(): RegExp { return this.urlField; }
  public fromJson(json: unknown): IUrl { return new HeaderWebPageUrl(); }
  public toJson(): IUrlFieldJson { return { urlField: this.urlField }; }
}
