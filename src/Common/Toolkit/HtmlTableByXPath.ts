import { ITable } from "./Table";
import { IFirstElementInXPathNodeOrParents } from "./FirstElementInXPathNodeOrParents";

export class HtmlTableByXPath<T> implements ITable<HTMLTableElement> {
  constructor(private readonly xPath: IFirstElementInXPathNodeOrParents<T, HTMLTableElement>) {}

  public table(): HTMLTableElement {
    return this.xPath.element();
  }
}
