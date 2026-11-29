import { IUrl, IUrlJson } from "../Toolkit/Url"

export class PlayerTransferMarketPlayerWebPageUrl implements IUrl {
  private urlField: RegExp;

  constructor() { this.urlField = /\/player\/spieler_anbieten_small\.php\?spielerid=[0-9]*/; }
  public url(): RegExp { return this.urlField; }
  public fromJson(json: IUrlJson): IUrl { return new PlayerTransferMarketPlayerWebPageUrl(); }
  public toJson(): IUrlJson { return { urlField: this.urlField }; }
}
