import { IDom } from "./Dom";
import { ISelect } from "./Select";

export class HtmlSelectById implements ISelect<HTMLSelectElement> {
  constructor(
    private readonly doc: IDom,
    private readonly id: String
  ) {}

  public select(): HTMLSelectElement {
    return <HTMLSelectElement>this.doc.dom().getElementById(this.id.toString());
  }
}
