import { IAwp } from "./Toolkit/Awp";
import { IStrengthLimit } from "./StrengthLimit";
import { IStrengthLimits } from "./StrengthLimits";

export interface IStrengthLevel {
  awp(): IAwp;
  currentStrengthValue(): number;
  actualStrengthValue(): number;
  missingAwpsToNextStrengthValue(): number;
  nextStrengthValue(): number;
}

export class StrengthLevel implements IStrengthLevel {
  constructor(
    private readonly strengthLimits: IStrengthLimits,
    private readonly strengthValue: number,
    private readonly awpField: IAwp
  ) {}

  public awp(): IAwp {
    return this.awpField;
  }
  public currentStrengthValue(): number {
    return this.strengthValue;
  }
  public actualStrengthValue(): number {
    return this.strengthLimits.strengthLimitByAwp(this.awpField.awpPoints()).value();
  }
  public missingAwpsToNextStrengthValue(): number {
    return this.nextStrengthLimit().awpDifference(this.awpField.awpPoints());
  }
  public nextStrengthValue(): number {
    return this.nextStrengthLimit().value();
  }

  // at the highest strength this is a StrengthLimitNotFound, which needs no special handling
  private nextStrengthLimit(): IStrengthLimit {
    return this.strengthLimits.nextStrengthLimit(this.actualStrengthValue());
  }
}
