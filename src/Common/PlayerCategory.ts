import { IPlayerCategory } from "./IPlayerCategory";

export class PlayerCategory implements IPlayerCategory {
  constructor(
    private readonly positionValue: string,
    private readonly ageValue: number,
    private readonly strengthValue: number,
  ) { }

  public position(): string {
    return this.positionValue;
  }
  public age(): number {
    return this.ageValue;
  }
  public strength(): number {
    return this.strengthValue;
  }
}
