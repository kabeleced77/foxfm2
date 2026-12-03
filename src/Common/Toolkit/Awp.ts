export interface IAwp {
  awpPoints(): Number;
}

export class AwpByEpTp implements IAwp {
  constructor(
    private readonly experiencePointsField: Number,
    private readonly trainingPointsField: Number
  ) {}

  public awpPoints(): Number {
    var ep = this.experiencePointsField.valueOf();
    var tp = this.trainingPointsField.valueOf();
    return Math.round(2 * ep * tp / (ep + tp));
  }
}

export class Awp implements IAwp {
  constructor(private readonly awpField: Number) {}

  public awpPoints(): Number {
    return this.awpField;
  }
}
