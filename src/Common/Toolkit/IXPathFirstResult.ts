export interface IXPathFirstResult<T extends Node> {
  xPathString(): string;
  node(): T;
}
