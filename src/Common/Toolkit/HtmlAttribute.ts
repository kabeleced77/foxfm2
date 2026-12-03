export interface IHtmlAttribute {
  name(): String;
  value(): String;
}

export class HtmlAttribute implements IHtmlAttribute {
  constructor(
    private readonly attributeName: String,
    private readonly attributeValue: String
  ) {}

  public name(): String {
    return this.attributeName;
  }
  public value(): String {
    return this.attributeValue;
  }
}
