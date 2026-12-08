import { IValues } from "./Values";

/** the given values without duplicates, in order of their first occurrence */
export class DistinctValues<T> implements IValues<T> {
  constructor(private readonly vals: IValues<T>) { }

  public values(): T[] {
    return Array.from(new Set(this.vals.values()));
  }
}
