import { IValues } from "./Values";
import { IXPathAllResults } from "./XPathAllResults";

export class LabelsOfCheckedCheckboxes implements IValues<string> {
  constructor(
    private readonly mcXPathAllResults: IXPathAllResults,
  ) { }

  public values(): string[] {
    return this.mcXPathAllResults
      .allNodes()
      .filter((node): node is HTMLInputElement =>
        node instanceof HTMLInputElement
        && node.checked
        && !!node.parentNode
        && !!node.parentNode.textContent)
      .map(checkbox => checkbox.parentNode!.textContent!.trim());
  }
}
