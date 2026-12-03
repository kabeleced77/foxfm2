import { IValue } from "./IValue";
import { IXPathFirstResult } from './IXPathFirstResult';

export class HtmlNodeTextContent<T extends Node> implements IValue<string> {
  constructor(
    private readonly element: IXPathFirstResult<T>) {
  }
  public value(): string {
    return this.element.node().textContent ?? '';
  }
}
