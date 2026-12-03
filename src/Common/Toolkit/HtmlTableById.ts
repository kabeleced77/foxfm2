import { ITable } from "./Table";
import { IDom } from "./Dom";

export class HtmlTableById implements ITable<HTMLTableElement> {
  constructor(
    private readonly doc: IDom,
    private readonly id: String
  ) {}

  public table(): HTMLTableElement {
    return <HTMLTableElement>this.doc.dom().getElementById(this.id.toString());
  }
}
