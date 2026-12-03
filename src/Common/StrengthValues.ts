import { IHtmlTableColumnByXpath } from "./Toolkit/HtmlTableColumnByXpath";
import { NumberHelper } from "./Toolkit/NumberHelper";

export interface IStrengthValues {
  values(): Number[];
}

export class StrengthValues implements IStrengthValues {
  constructor(private readonly columnValues: IHtmlTableColumnByXpath) {}

  public values(): Number[] {
    return this
      .columnValues
      .values()
      .map(element => NumberHelper.getNumberFromNode(element));
  }
}
