import { IUrl, IUrlJson, IUrlFieldJson } from "./Url"

export interface IXPathInformationJson {
  xPathUrlValue: IUrlJson | IUrlFieldJson;
  xPathStringValue: String;
}

export interface IXPathInformation {
  xPathString(): String;
  xPathUrl(): IUrl;
  fromJson(json: unknown): IXPathInformation;
  toJson(): IXPathInformationJson;
}

export class XPathInformation implements IXPathInformation {
  private xPathUrlValue: IUrl;
  private xPathStringValue: String;

  constructor(xPathUrl: IUrl, xPathString: String) {
    this.xPathUrlValue = xPathUrl;
    this.xPathStringValue = xPathString;
  }

  public xPathUrl(): IUrl { return this.xPathUrlValue; }
  public xPathString(): String { return this.xPathStringValue; }

  public fromJson(json: unknown): IXPathInformation {
    const j = json as IXPathInformationJson;
    return new XPathInformation(this.xPathUrlValue.fromJson(j.xPathUrlValue), j.xPathStringValue);
  }

  public toJson(): IXPathInformationJson {
    return {
      xPathUrlValue: this.xPathUrlValue.toJson(),
      xPathStringValue: this.xPathStringValue,
    };
  }
}

export interface IXPathStringJson {
  xPathStringValue: String;
}

export interface IXPathString {
  xPathString(): String;
  fromJson(json: unknown): IXPathString;
  toJson(): IXPathStringJson;
}

export class XPathString implements IXPathString {
  private xPathStringValue: String;
  constructor(xPathString: String) { this.xPathStringValue = xPathString; }
  public xPathString(): String { return this.xPathStringValue; }
  public fromJson(json: unknown): IXPathString {
    const j = json as IXPathStringJson;
    return new XPathString(j.xPathStringValue);
  }
  public toJson(): IXPathStringJson { return { xPathStringValue: this.xPathStringValue }; }
}
