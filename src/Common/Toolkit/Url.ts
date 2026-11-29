export interface IUrlJson {
  // urlString is a legacy key kept for backward-compatible deserialization.
  urlString?: string | RegExp;
  urlField?: string | RegExp;
}

export interface IUrl {
  url(): string | RegExp;
  fromJson(json: IUrlJson): IUrl;
  toJson(): IUrlJson;
}

export class Url implements IUrl {
  private urlString: string | RegExp;

  constructor(url: string | RegExp) { this.urlString = url; }
  public url(): string | RegExp { return this.urlString; }

  public fromJson(json: IUrlJson): IUrl {
    const url = json.urlField ?? json.urlString;
    return new Url(url ?? "");
  }

  public toJson(): IUrlJson { return { urlField: this.urlString }; }
}
