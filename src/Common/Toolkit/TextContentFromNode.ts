import { IDomNodes } from './DomNodes';
import { IValue } from './IValue';

export class TextContentFromNode<T extends Node> implements IValue<string> {
  constructor(private readonly nodes: IDomNodes<T>) {}

  public value(): string {
    let numberOfElements = this.nodes.nodes().length;
    if (numberOfElements === 1) {
      return String(this.nodes.nodes()[0].textContent);
    } else {
      throw new Error(`No or to many elements found: number of elements: ${numberOfElements}.`);
    }
  }
}
