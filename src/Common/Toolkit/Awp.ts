export interface IAwp {
  awpPoints(): number;
}

export class AwpByEpTp implements IAwp {
  constructor(
    private readonly experiencePointsField: number,
    private readonly trainingPointsField: number
  ) {}

  public awpPoints(): number {
    var ep = this.experiencePointsField;
    var tp = this.trainingPointsField;
    return Math.round(2 * ep * tp / (ep + tp));
  }
}

export class Awp implements IAwp {
  constructor(private readonly awpField: number) {}

  public awpPoints(): number {
    return this.awpField;
  }
}
