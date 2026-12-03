import { ISelect } from "./Select";

export interface IHtmlSelect {
  select(): HTMLSelectElement;
}

export class HtmlSelect implements IHtmlSelect {
  constructor(private readonly selectElement: ISelect<HTMLSelectElement>) {}

  select(): HTMLSelectElement {
    return this.selectElement.select();
  }
}
