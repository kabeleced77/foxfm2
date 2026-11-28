export interface IUrlJson {
  urlString: string | RegExp;
}

export interface IUrlFieldJson {
  urlField: string | RegExp;
}

export interface IUrl {
  url(): string | RegExp;
  fromJson(json: unknown): IUrl;
  toJson(): IUrlJson | IUrlFieldJson;
}

export class Url implements IUrl {
  private urlString: string | RegExp;

  constructor(url: string | RegExp) { this.urlString = url; }
  public url(): string | RegExp { return this.urlString; }

  public fromJson(json: unknown): IUrl {
    const j = json as IUrlJson;
    return new Url(j.urlString);
  }

  public toJson(): IUrlJson | IUrlFieldJson { return { urlString: this.urlString }; }
}
