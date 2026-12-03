import { Awp, AwpByEpTp, IAwp } from './Awp';
import { ISplitStrings } from './SplitStrings';
import { IValues } from './Values';

export interface IAwpPoints {
  points(): IAwp[];
}

export class AwpPoints implements IAwpPoints {
  constructor(private readonly awps: IValues<number>) {}

  public points(): IAwp[] {
    return this.awps.values().map(awp => new Awp(awp));
  }
}

export class AwpPointsByEpTp implements IAwpPoints {
  constructor(
    private readonly eps: IValues<number>,
    private readonly tps: IValues<number>
  ) {}

  public points(): IAwp[] {
    if (this.tps.values().length !== this.eps.values().length)
      throw new Error(`Length of TPs and EPs array differ. Cannot calculate array of awp points.`);

    return this
      .eps
      .values()
      .map((ep, i) => new AwpByEpTp(ep, this.tps.values()[i]));
  }
}

export class AwpPointsBySplittedString implements IAwpPoints {
  constructor(private readonly splittedStrings: ISplitStrings<number, number>) {}

  public points(): IAwp[] {
    return new AwpPointsByEpTp(this.splittedStrings.firstValues(), this.splittedStrings.secondValues()).points();
  }
}
