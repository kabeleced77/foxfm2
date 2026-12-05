import { IUrl, IUrlJson } from './Url'

export interface IXPathInformationJson {
  xPathUrlValue: IUrlJson;
  xPathStringValue: string;
}

export interface IXPathInformation {
  xPathString(): string;
  xPathUrl(): IUrl;
  fromJson(json: IXPathInformationJson): IXPathInformation;
  toJson(): IXPathInformationJson;
}

export class XPathInformation implements IXPathInformation {
  private xPathUrlValue: IUrl;
  private xPathStringValue: string;

  constructor(xPathUrl: IUrl, xPathString: string) {
    this.xPathUrlValue = xPathUrl;
    this.xPathStringValue = xPathString;
  }

  public xPathUrl(): IUrl { return this.xPathUrlValue; }
  public xPathString(): string { return this.xPathStringValue; }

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
  xPathStringValue: string;
}

export interface IXPathString {
  xPathString(): string;
  fromJson(json: IXPathStringJson): IXPathString;
  toJson(): IXPathStringJson;
}

export class XPathString implements IXPathString {
  private xPathStringValue: string;
  constructor(xPathString: string) { this.xPathStringValue = xPathString; }
  public xPathString(): string { return this.xPathStringValue; }
  public fromJson(json: IXPathStringJson): IXPathString {
    return new XPathString(json.xPathStringValue);
  }
  public toJson(): IXPathStringJson { return { xPathStringValue: this.xPathStringValue }; }
}
