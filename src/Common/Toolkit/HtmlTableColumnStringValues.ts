import { IHtmlTableColumnByXpath } from "./HtmlTableColumnByXpath";
import { IValues } from "./Values";

export class HtmlTableColumnStringValues implements IValues<string> {
  constructor(private readonly columnValues: IHtmlTableColumnByXpath) {}

  public values(): string[] {
    return this.columnValues
      .values()
      .map((element: HTMLTableDataCellElement) => this.firstInnerMost(element));
  }

  private firstInnerMost(element: Node): string {
    if (element && element.nodeType != Node.TEXT_NODE && element.hasChildNodes()) {
      return this.firstInnerMost(element.firstChild!);
    } else {
      return element.textContent!;
    }
  }
}
