import { IStrengthLevel, StrengthLevel } from "./StrengthLevel";
import { IAwpPoints } from "./Toolkit/AwpPoints";
import { IStrengthValues } from "./StrengthValues";
import { IStrengthLimitsSetting } from "./Settings/StrengthLimitsSetting";

export interface IStrengthLevels {
  strengthLevels(): Promise<IStrengthLevel[]>;
}

export class StrengthLevels implements IStrengthLevels {
  constructor(
    private readonly strengthLimitsSetting: IStrengthLimitsSetting,
    private readonly strengthValues: IStrengthValues,
    private readonly awps: IAwpPoints
  ) { }

  public strengthLevels(): Promise<IStrengthLevel[]> {
    if (this.strengthValues.values().length !== this.awps.points().length)
      throw new Error(`Length of strength values and AWPs array differ. Cannot calculate array of strength levels.`);

    return this
      .strengthLimitsSetting
      .strengthLimits()
      .then(strengthLimits => this
        .awps
        .points()
        .map((awp, i) => new StrengthLevel(strengthLimits, this.strengthValues.values()[i], awp)));
  }
}
