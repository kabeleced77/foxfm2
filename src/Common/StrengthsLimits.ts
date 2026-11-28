import { IStrengthLimits, IStrengthLimitsJson } from "./StrengthLimits";
import { StrengthLimits } from "./StrengthLimits";
import { StrengthLimitsNotFound } from "./StrengthLimitsNotFound";

export interface IStrengthsLimitsJson {
  strengthLimitsArray: IStrengthLimitsJson[];
}

export interface IStrengthsLimits {
  strengthLimits(strength: Number): IStrengthLimits;
  strengthLimitsByAwp(awps: Number): IStrengthLimits;
  strengthsLimits(): Array<IStrengthLimits>;
  update(strengthLimits: IStrengthLimits): void;
  fromJson(json: unknown): IStrengthsLimits;
  toJson(): IStrengthsLimitsJson;
}

export class StrengthsLimits implements IStrengthsLimits {
  private readonly strengthLimitsArray: Array<IStrengthLimits>;

  constructor(stengthLevelsLimits: Array<IStrengthLimits>) {
    this.strengthLimitsArray = stengthLevelsLimits;
  }

  public strengthLimits(strength: Number): IStrengthLimits {
    var index = this.strengthLimitsArray.findIndex((strengthLevel) => strengthLevel.value() === strength);
    return index == -1 ? new StrengthLimitsNotFound() : this.strengthLimitsArray[index];
  }

  public strengthLimitsByAwp(awps: Number): IStrengthLimits {
    for (var i = 0; i < this.strengthLimitsArray.length; i++) {
      if (awps.valueOf() < this.strengthLimitsArray[i].awpPoints() && i > 0) {
        return this.strengthLimitsArray[i - 1];
      }
    }
    return new StrengthLimitsNotFound();
  }

  public strengthsLimits(): Array<IStrengthLimits> {
    return this.strengthLimitsArray.slice();
  }

  public update(strengthLimits: IStrengthLimits): void {
    let levelIndex = this.strengthLimitsArray.findIndex(sl => sl.value() == strengthLimits.value());
    if (levelIndex == -1) {
      this.strengthLimitsArray.push(strengthLimits);
    } else {
      this.strengthLimitsArray[levelIndex] = strengthLimits;
    }
  }

  public fromJson(json: unknown): IStrengthsLimits {
    const j = json as IStrengthsLimitsJson;
    if (this.strengthLimitsArray.length) {
      return new StrengthsLimits(
        j.strengthLimitsArray.map((strengthLevel: IStrengthLimitsJson) =>
          this.strengthLimitsArray[0].fromJson(strengthLevel),
        ),
      );
    }
    return new StrengthsLimits([]);
  }

  public toJson(): IStrengthsLimitsJson {
    return {
      strengthLimitsArray: this.strengthLimitsArray.map((strengthLimit: IStrengthLimits) =>
        strengthLimit.toJson(),
      ),
    };
  }
}
