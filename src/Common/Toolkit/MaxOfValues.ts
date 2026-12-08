import { IValue } from "./IValue";
import { IValues } from "./Values";

/** largest of the given values; 0 if there are none */
export class MaxOfValues implements IValue<number> {
  constructor(private readonly vals: IValues<number>) { }

  public value(): number {
    const values = this.vals.values();
    return values.length === 0 ? 0 : Math.max(...values);
  }
}
