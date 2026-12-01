import { StrengthDefaultWage } from "./StrengthDefaultWage";

export interface IStrengthLimitsJson {
  valueOfStrength: number;
  wageOfStrength: number;
  awpsOfStrength: number;
}

export interface IStrengthLimits {
  value(): number;
  wage(): number;
  awpPoints(): number;
  /** Difference between the given AWPs and the AWP limit of this strength (awps - awpPoints()). */
  awpDifference(awps: number): number;
  fromJson(json: IStrengthLimitsJson): IStrengthLimits;
  toJson(): IStrengthLimitsJson;
}

export class StrengthLimits implements IStrengthLimits {
  private valueOfStrength: number;
  private wageOfStrength: number;
  private awpsOfStrength: number;

  constructor(
    strengthValue: number,
    wageOfStrength: number,
    awpsOfStrength: number
  ) {
    this.valueOfStrength = strengthValue;
    // A wage is always positive. Anything else (e.g. -1 stored by earlier versions)
    // is replaced by the default wage of the strength.
    this.wageOfStrength =
      wageOfStrength > 0 ? wageOfStrength : new StrengthDefaultWage().wage(strengthValue);
    this.awpsOfStrength = awpsOfStrength;
  }

  public value(): number {
    return this.valueOfStrength;
  }

  public wage(): number {
    return this.wageOfStrength;
  }

  public awpPoints(): number {
    return this.awpsOfStrength;
  }

  public awpDifference(awps: number): number {
    return awps - this.awpsOfStrength;
  }

  public fromJson(json: IStrengthLimitsJson): IStrengthLimits {
    return new StrengthLimits(
      json.valueOfStrength,
      json.wageOfStrength,
      json.awpsOfStrength
    );
  }

  public toJson(): IStrengthLimitsJson {
    return {
      valueOfStrength: this.valueOfStrength,
      wageOfStrength: this.wageOfStrength,
      awpsOfStrength: this.awpsOfStrength,
    };
  }
}
