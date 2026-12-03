import { IValue } from "./IValue";
import { IXPathFirstResult } from "./IXPathFirstResult";

export class HtmlSelectValue implements IValue<string> {
  constructor(
    private readonly moSelect: IXPathFirstResult<HTMLSelectElement>,
  ) { }

  public value(): string {
    return this.moSelect
      .node()
      .value;
  }
}
