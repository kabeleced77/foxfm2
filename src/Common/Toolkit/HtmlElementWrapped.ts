import { IHtmlElement } from "./HtmlElement";

export class HtmlElementWrapped<T> implements IHtmlElement<T> {
  constructor(private readonly wrappedElement: T) {}

  public element(): T {
    return this.wrappedElement;
  }
}
