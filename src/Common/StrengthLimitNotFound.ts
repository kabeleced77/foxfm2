import { IStrengthLimit, StrengthLimit } from "./StrengthLimit";

export class StrengthLimitNotFound
  extends StrengthLimit
  implements IStrengthLimit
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
