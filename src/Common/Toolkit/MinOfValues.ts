import { IValue } from "./IValue";
import { IValues } from "./Values";

/** smallest of the given values; 0 if there are none */
export class MinOfValues implements IValue<number> {
  constructor(private readonly vals: IValues<number>) { }

  public value(): number {
    const values = this.vals.values();
    return values.length === 0 ? 0 : Math.min(...values);
  }
}
