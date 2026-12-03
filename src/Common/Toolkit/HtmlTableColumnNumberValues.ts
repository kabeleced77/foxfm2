import { IHtmlTableColumnByXpath } from "./HtmlTableColumnByXpath";
import { NumberHelper } from "./NumberHelper";
import { IValues } from "./Values";

export class HtmlTableColumnNumberValues implements IValues<Number> {
  constructor(private readonly columnValues: IHtmlTableColumnByXpath) {}

  public values(): Number[] {
    return this.columnValues.values().map(element => NumberHelper.getNumberFromNode(element));
  }
}
