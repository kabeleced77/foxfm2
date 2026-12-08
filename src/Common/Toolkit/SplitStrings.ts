import { ISplitString, SplitStringToNumbers } from './SplitString';
import { IValues, Values } from './Values';

export interface ISplitStrings<T1, T2> {
  firstValues(): IValues<T1>;
  secondValues(): IValues<T2>;
}

export class SplitStringsToNumbers implements ISplitStrings<number, number> {
  private readonly strings: IValues<string>;
  private readonly splitBy: string;
  private readonly decimalPoint: string;

  constructor(
    strings: IValues<string>,
    splitBy: string,
    decimalPoint: string
  ) {
    this.strings = strings;
    this.splitBy = splitBy;
    this.decimalPoint = decimalPoint;
  }

  firstValues(): IValues<number> {
    return new Values<number>(this.split().map(values => values.firstValue()));
  }
  secondValues(): IValues<number>{
    return new Values<number>(this.split().map(values => values.secondValue()));
  }
  // not cached: the strings might change, e.g. the table of the search results is replaced
  private split(): ISplitString<number, number>[] {
    return this.strings.values().map(string => new SplitStringToNumbers(string, this.splitBy, this.decimalPoint));
  }
}
