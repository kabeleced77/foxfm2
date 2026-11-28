import { IUrl, IUrlFieldJson } from "../Toolkit/Url"

export class PlayerTransferMarketPlayerWebPageUrl implements IUrl {
  private urlField: RegExp;

  constructor() { this.urlField = /\/player\/spieler_anbieten_small\.php\?spielerid=[0-9]*/; }
  public url(): RegExp { return this.urlField; }
  public fromJson(json: unknown): IUrl { return new PlayerTransferMarketPlayerWebPageUrl(); }
  public toJson(): IUrlFieldJson { return { urlField: this.urlField }; }
}
