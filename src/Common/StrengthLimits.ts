import { IStrengthLimit, IStrengthLimitJson } from "./StrengthLimit";
import { StrengthLimitNotFound } from "./StrengthLimitNotFound";

export interface IStrengthLimitsJson {
  strengthLimitsArray: IStrengthLimitJson[];
}

export interface IStrengthLimits {
  strengthLimit(strength: Number): IStrengthLimit;
  nextStrengthLimit(strength: Number): IStrengthLimit;
  strengthLimitByAwp(awps: Number): IStrengthLimit;
  array(): Array<IStrengthLimit>;
  update(strengthLimit: IStrengthLimit): void;
  updateAll(strengthLimits: Array<IStrengthLimit>): void;
  fromJson(json: IStrengthLimitsJson): IStrengthLimits;
  toJson(): IStrengthLimitsJson;
}

export class StrengthLimits implements IStrengthLimits {
  // key: strength, value: all limits belonging to that strength
  private limitsByStrength: Map<number, IStrengthLimit>;

  constructor(strengthLimits: Array<IStrengthLimit>) {
    this.limitsByStrength = this.mapOf(strengthLimits);
  }

  public strengthLimit(strength: Number): IStrengthLimit {
    return this.limitsByStrength.get(strength.valueOf()) ?? new StrengthLimitNotFound();
  }

  public nextStrengthLimit(strength: Number): IStrengthLimit {
    return (
      this.array().find((limits) => limits.value() > strength.valueOf()) ??
      new StrengthLimitNotFound()
    );
  }

  public strengthLimitByAwp(awps: Number): IStrengthLimit {
    const sorted = this.array();
    const reached = sorted.filter((limits) => limits.awpPoints() <= awps.valueOf());
    if (reached.length > 0) return reached[reached.length - 1];
    // below the lowest limit: the lowest strength is the best answer
    return sorted.length > 0 ? sorted[0] : new StrengthLimitNotFound();
  }

  public array(): Array<IStrengthLimit> {
    return Array.from(this.limitsByStrength.values());
  }

  public update(strengthLimit: IStrengthLimit): void {
    this.updateAll([strengthLimit]);
  }

  /**
   * Adds or replaces the given limits in one step. The result is validated as a whole;
   * if it is invalid an error is thrown and nothing is changed.
   */
  public updateAll(strengthLimits: Array<IStrengthLimit>): void {
    const candidate = this.mapOf(strengthLimits, this.limitsByStrength);
    this.validate(candidate);
    this.limitsByStrength = candidate;
  }

  public fromJson(json: IStrengthLimitsJson): IStrengthLimits {
    // fromJson of a StrengthLimit does not depend on the instance, any instance can be the prototype
    const prototype = new StrengthLimitNotFound();
    return new StrengthLimits(
      json.strengthLimitsArray.map((strengthLimit: IStrengthLimitJson) =>
        prototype.fromJson(strengthLimit),
      ),
    );
  }

  public toJson(): IStrengthLimitsJson {
    return {
      strengthLimitsArray: this.array().map((strengthLimit: IStrengthLimit) =>
        strengthLimit.toJson(),
      ),
    };
  }

  /**
   * Merges the given limits into a copy of the base. The result is ordered ascending by strength.
   * This is the only place that orders the map: every reader can rely on that order.
   */
  private mapOf(
    limits: Array<IStrengthLimit>,
    base: Map<number, IStrengthLimit> = new Map(),
  ): Map<number, IStrengthLimit> {
    const merged = new Map(base);
    limits.forEach((strengthLimit) => merged.set(strengthLimit.value(), strengthLimit));
    return new Map([...merged.entries()].sort(([a], [b]) => a - b));
  }

  private validate(limitsByStrength: Map<number, IStrengthLimit>): void {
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
