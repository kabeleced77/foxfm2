import { IValue } from "./IValue";

export class Sum implements IValue<number> {
  constructor(
    private readonly moAugend: IValue<number>,
    private readonly miAddend: number,
  ) { }

  public value(): number {
    return this.moAugend.value() + this.miAddend;
  }
}
