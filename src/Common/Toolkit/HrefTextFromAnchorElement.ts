import { IDomNodes } from './DomNodes';
import { IValue } from './IValue';

export class HrefTextFromAnchorElement<T extends HTMLAnchorElement> implements IValue<string> {
  constructor(private readonly nodes: IDomNodes<T>) {}

  public value(): string {
    let numberOfElements = this.nodes.nodes().length;
    if (numberOfElements === 1) {
      return this.nodes.nodes()[0].href;
    } else {
      throw new Error(`No or to many elements found: number of elements: ${numberOfElements}.`);
    }
  }
}
