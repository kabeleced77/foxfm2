import { IHtmlTableColumnByXpath } from "./Toolkit/HtmlTableColumnByXpath";
import { NumberHelper } from "./Toolkit/NumberHelper";

export interface IStrengthValues {
  values(): number[];
}

export class StrengthValues implements IStrengthValues {
  constructor(private readonly columnValues: IHtmlTableColumnByXpath) {}

  public values(): number[] {
    return this
      .columnValues
      .values()
      .map(element => NumberHelper.getNumberFromNode(element));
  }
}
