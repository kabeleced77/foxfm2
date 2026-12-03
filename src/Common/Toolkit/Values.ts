export interface IValues<T> {
  values(): T[];
}

export class Values<T> implements IValues<T>{
  constructor(private readonly vals: T[]) {}

  public values(): T[] {
    return this.vals;
  }
}
