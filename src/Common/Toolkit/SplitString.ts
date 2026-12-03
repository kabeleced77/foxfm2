import { NumberFromString } from './NumberFromString';
import { Value } from './Value';

export interface ISplitString<T1, T2> {
  firstValue(): T1;
  secondValue(): T2;
}

export class SplitStringToNumbers implements ISplitString<number, number> {
  private readonly string: string;
  private readonly splitBy: string;
  private readonly decimalPoint: string;

  constructor(
    string: string,
    splitBy: string,
    decimalPoint: string
  ) {
    this.string = string;
    this.splitBy = splitBy;
    this.decimalPoint = decimalPoint;
  }

  public firstValue(): number {
    const splittedString = this.split();
    return new NumberFromString(
      new Value<string>(splittedString.length >= 1 ? splittedString[0].trim() : ''),
      this.decimalPoint).value();
  }
  public secondValue(): number {
    const splittedString = this.split();
    return new NumberFromString(
      new Value<string>(splittedString.length >= 2 ? splittedString[1].trim() : ''),
      this.decimalPoint).value();
  }

  private split(): string[] {
    return this.string.split(this.splitBy);
  }
}
