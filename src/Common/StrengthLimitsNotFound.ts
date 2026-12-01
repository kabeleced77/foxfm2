import { IStrengthLimits, StrengthLimits } from "./StrengthLimits";

export class StrengthLimitsNotFound
  extends StrengthLimits
  implements IStrengthLimits
{
  constructor() {
    super(-1, -1, -1);
  }

  public wage(): number {
    return -1;
  }

  public awpDifference(_awps: number): number {
    return 0;
  }
}
