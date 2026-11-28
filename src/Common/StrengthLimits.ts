export interface IStrengthLimitsJson {
  valueOfStrength: number;
  wageOfStrength: number;
  awpsOfStrength: number;
}

export interface IStrengthLimits {
  value(): number;
  wage(): number;
  awpPoints(): number;
  fromJson(json: unknown): IStrengthLimits;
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
    this.wageOfStrength = wageOfStrength;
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

  public fromJson(json: unknown): IStrengthLimits {
    const j = json as IStrengthLimitsJson;
    return new StrengthLimits(
      j.valueOfStrength,
      j.wageOfStrength,
      j.awpsOfStrength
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
