import { IHtmlTableColumnByXpath } from "./HtmlTableColumnByXpath";
import { NumberHelper } from "./NumberHelper";
import { IValues } from "./Values";

export class HtmlTableColumnNumberValues implements IValues<number> {
  constructor(private readonly columnValues: IHtmlTableColumnByXpath) {}

  public values(): number[] {
    return this.columnValues.values().map(element => NumberHelper.getNumberFromNode(element));
  }
}
