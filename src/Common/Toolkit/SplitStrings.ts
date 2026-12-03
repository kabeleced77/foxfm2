import { SplitStringToNumbers } from './SplitString';
import { IValues, Values } from './Values';

export interface ISplitStrings<T1, T2> {
  firstValues(): IValues<T1>;
  secondValues(): IValues<T2>;
}

export class SplitStringsToNumbers implements ISplitStrings<number, number> {
  private readonly strings: IValues<string>;
  private readonly splitBy: string;
  private readonly decimalPoint: string;
  private firstValuesOfStrings: number[];
  private secondValuesOfStrings: number[];

  constructor(
    strings: IValues<string>,
    splitBy: string,
    decimalPoint: string
  ) {
    this.strings = strings;
    this.splitBy = splitBy;
    this.decimalPoint = decimalPoint;
    this.firstValuesOfStrings = [];
    this.secondValuesOfStrings = [];
  }

  firstValues(): IValues<number> {
    if (this.strings.values().length !== this.firstValuesOfStrings.length) this.split();
    return new Values<number>(this.firstValuesOfStrings);
  }
  secondValues(): IValues<number>{
    if (this.strings.values().length !== this.secondValuesOfStrings.length) this.split();
    return new Values<number>(this.secondValuesOfStrings);
  }
  private split(): void {
    this.strings.values().forEach(string => {
      let values = new SplitStringToNumbers(string, this.splitBy, this.decimalPoint);
      this.firstValuesOfStrings.push(values.firstValue());
      this.secondValuesOfStrings.push(values.secondValue());
    });
  }
}
