import { IUrl, IUrlJson } from "./Url"

export interface IXPathInformationJson {
  xPathUrlValue: IUrlJson;
  xPathStringValue: String;
}

export interface IXPathInformation {
  xPathString(): String;
  xPathUrl(): IUrl;
  fromJson(json: IXPathInformationJson): IXPathInformation;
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

  public fromJson(json: IXPathInformationJson): IXPathInformation {
    return new XPathInformation(this.xPathUrlValue.fromJson(json.xPathUrlValue), json.xPathStringValue);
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
  fromJson(json: IXPathStringJson): IXPathString;
  toJson(): IXPathStringJson;
}

export class XPathString implements IXPathString {
  private xPathStringValue: String;
  constructor(xPathString: String) { this.xPathStringValue = xPathString; }
  public xPathString(): String { return this.xPathStringValue; }
  public fromJson(json: IXPathStringJson): IXPathString {
    return new XPathString(json.xPathStringValue);
  }
  public toJson(): IXPathStringJson { return { xPathStringValue: this.xPathStringValue }; }
}
