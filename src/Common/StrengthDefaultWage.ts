export interface IStrengthDefaultWage {
  wage(strength: number): number;
}

/**
 * Placeholder wage of a strength as long as no real wage was imported or maintained.
 * It rises with the strength so that comparisons stay meaningful.
 */
export class StrengthDefaultWage implements IStrengthDefaultWage {
  private readonly factor = 10;

  public wage(strength: number): number {
    return strength * this.factor;
  }
}
