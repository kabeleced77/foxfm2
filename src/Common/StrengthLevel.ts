import { IAwp } from "./Toolkit/Awp";
import { IStrengthLimit } from "./StrengthLimit";
import { IStrengthLimits } from "./StrengthLimits";

export interface IStrengthLevel {
  awp(): IAwp;
  currentStrengthValue(): Number;
  actualStrengthValue(): Number;
  missingAwpsToNextStrengthValue(): Number;
  nextStrengthValue(): Number;
}

export class StrengthLevel implements IStrengthLevel {
  private readonly strengthLimits: IStrengthLimits;
  private readonly strengthValue: Number;
  private readonly awpField: IAwp;

  constructor(
    strengthLimits: IStrengthLimits,
    strengthValue: Number,
    awp: IAwp
  ) {
    this.strengthLimits = strengthLimits;
    this.strengthValue = strengthValue;
    this.awpField = awp;
  }

  public awp(): IAwp {
    return this.awpField;
  }
  public currentStrengthValue(): Number {
    return this.strengthValue;
  }
  public actualStrengthValue(): Number {
    return this.strengthLimits.strengthLimitByAwp(this.awpField.awpPoints()).value();
  }
  public missingAwpsToNextStrengthValue(): Number {
    return this.nextStrengthLimit().awpDifference(this.awpField.awpPoints().valueOf());
  }
  public nextStrengthValue(): Number {
    return this.nextStrengthLimit().value();
  }

  // at the highest strength this is a StrengthLimitNotFound, which needs no special handling
  private nextStrengthLimit(): IStrengthLimit {
    return this.strengthLimits.nextStrengthLimit(this.actualStrengthValue());
  }
}
