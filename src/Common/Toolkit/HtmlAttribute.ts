export interface IHtmlAttribute {
  name(): string;
  value(): string;
}

export class HtmlAttribute implements IHtmlAttribute {
  constructor(
    private readonly attributeName: string,
    private readonly attributeValue: string
  ) {}

  public name(): string {
    return this.attributeName;
  }
  public value(): string {
    return this.attributeValue;
  }
}
