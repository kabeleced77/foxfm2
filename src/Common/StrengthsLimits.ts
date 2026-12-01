import { IStrengthLimits, IStrengthLimitsJson } from "./StrengthLimits";
import { StrengthLimitsNotFound } from "./StrengthLimitsNotFound";

export interface IStrengthsLimitsJson {
  strengthLimitsArray: IStrengthLimitsJson[];
}

export interface IStrengthsLimits {
  strengthLimits(strength: Number): IStrengthLimits;
  nextStrengthLimits(strength: Number): IStrengthLimits;
  strengthLimitsByAwp(awps: Number): IStrengthLimits;
  strengthsLimits(): Array<IStrengthLimits>;
  update(strengthLimits: IStrengthLimits): void;
  updateAll(strengthsLimits: Array<IStrengthLimits>): void;
  fromJson(json: IStrengthsLimitsJson): IStrengthsLimits;
  toJson(): IStrengthsLimitsJson;
}

export class StrengthsLimits implements IStrengthsLimits {
  // key: strength, value: all limits belonging to that strength
  private limitsByStrength: Map<number, IStrengthLimits>;

  constructor(stengthLevelsLimits: Array<IStrengthLimits>) {
    this.limitsByStrength = this.mapOf(stengthLevelsLimits);
  }

  public strengthLimits(strength: Number): IStrengthLimits {
    return this.limitsByStrength.get(strength.valueOf()) ?? new StrengthLimitsNotFound();
  }

  public nextStrengthLimits(strength: Number): IStrengthLimits {
    return (
      this.strengthsLimits().find((limits) => limits.value() > strength.valueOf()) ??
      new StrengthLimitsNotFound()
    );
  }

  public strengthLimitsByAwp(awps: Number): IStrengthLimits {
    const sorted = this.strengthsLimits();
    const reached = sorted.filter((limits) => limits.awpPoints() <= awps.valueOf());
    if (reached.length > 0) return reached[reached.length - 1];
    // below the lowest limit: the lowest strength is the best answer
    return sorted.length > 0 ? sorted[0] : new StrengthLimitsNotFound();
  }

  public strengthsLimits(): Array<IStrengthLimits> {
    return Array.from(this.limitsByStrength.values());
  }

  public update(strengthLimits: IStrengthLimits): void {
    this.updateAll([strengthLimits]);
  }

  /**
   * Adds or replaces the given limits in one step. The result is validated as a whole;
   * if it is invalid an error is thrown and nothing is changed.
   */
  public updateAll(strengthsLimits: Array<IStrengthLimits>): void {
    const candidate = this.mapOf(strengthsLimits, this.limitsByStrength);
    this.validate(candidate);
    this.limitsByStrength = candidate;
  }

  public fromJson(json: IStrengthsLimitsJson): IStrengthsLimits {
    // fromJson of a StrengthLimits does not depend on the instance, any instance can be the prototype
    const prototype = new StrengthLimitsNotFound();
    return new StrengthsLimits(
      json.strengthLimitsArray.map((strengthLimits: IStrengthLimitsJson) =>
        prototype.fromJson(strengthLimits),
      ),
    );
  }

  public toJson(): IStrengthsLimitsJson {
    return {
      strengthLimitsArray: this.strengthsLimits().map((strengthLimit: IStrengthLimits) =>
        strengthLimit.toJson(),
      ),
    };
  }

  /**
   * Merges the given limits into a copy of the base. The result is ordered ascending by strength.
   * This is the only place that orders the map: every reader can rely on that order.
   */
  private mapOf(
    limits: Array<IStrengthLimits>,
    base: Map<number, IStrengthLimits> = new Map(),
  ): Map<number, IStrengthLimits> {
    const merged = new Map(base);
    limits.forEach((strengthLimits) => merged.set(strengthLimits.value(), strengthLimits));
    return new Map([...merged.entries()].sort(([a], [b]) => a - b));
  }

  private validate(limitsByStrength: Map<number, IStrengthLimits>): void {
    const sorted = Array.from(limitsByStrength.values()); // already ascending, see mapOf
    sorted.forEach((limits, i) => {
      if (!Number.isInteger(limits.value()) || limits.value() < 1)
        throw new Error(`Invalid strength ${limits.value()}: must be an integer >= 1.`);
      if (!Number.isFinite(limits.awpPoints()) || limits.awpPoints() < 0)
        throw new Error(`Invalid AWPs of strength ${limits.value()}: ${limits.awpPoints()}.`);
      if (i > 0 && limits.awpPoints() <= sorted[i - 1].awpPoints())
        throw new Error(
          `AWPs of strength ${limits.value()} (${limits.awpPoints()}) must be greater than ` +
            `AWPs of strength ${sorted[i - 1].value()} (${sorted[i - 1].awpPoints()}).`,
        );
    });
  }
}
