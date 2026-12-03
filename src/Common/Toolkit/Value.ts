import { IValue } from "./IValue";

export class Value<T> implements IValue<T> {
  constructor(private readonly v: T) {}

  public value(): T {
    return this.v;
  }
}
