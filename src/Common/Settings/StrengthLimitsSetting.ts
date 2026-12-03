import { ISetting } from '../Toolkit/Setting'
import { IStrengthLimit } from '../StrengthLimit'
import { StrengthLimit } from '../StrengthLimit'
import { IStrengthLimits } from '../StrengthLimits'
import { StrengthLimits } from '../StrengthLimits'
import { StrengthDefaultWage } from '../StrengthDefaultWage'
import { StorageLocal } from "../Toolkit/StorageLocal";
import { SettingNameStrengthLimits } from './SettingNameStrengthLimits';

export interface IStrengthLimitsSetting {
  strengthLimits(): Promise<IStrengthLimits>;
  strengthLimit(strength: Number): Promise<IStrengthLimit>;
  changeStrengthLimits(strengthLimits: Array<IStrengthLimit>): Promise<void>;
  changeStrengthLimit(strengthLimit: IStrengthLimit): Promise<void>;
}

export class StrengthLimitsSetting implements IStrengthLimitsSetting {
  private strengthLimitsSetting: ISetting<IStrengthLimits>;

  constructor() {
    const defaultWage = new StrengthDefaultWage();
    // AWP limits of the strengths 1, 2, 3, ... (index + 1 = strength)
    const defaultAwps: number[] = [
      0, 96, 293, 542, 905, 1388, 1973, 2751, 3703, 4727, 5755, 6794, 7906, 9050,
      10192, 11302, 12389, 13474, 14503, 15490, 16540, 17515, 18460, 19706, 20431,
      20783, 21030,
    ];
    this.strengthLimitsSetting = new StorageLocal<IStrengthLimits>(
      new SettingNameStrengthLimits(),
      new StrengthLimits(
        defaultAwps.map((awps, i) => new StrengthLimit(i + 1, defaultWage.wage(i + 1), awps)),
      ),
    );
  }

  public strengthLimits(): Promise<IStrengthLimits> {
    return this.strengthLimitsSetting.value();
  }

  public strengthLimit(strength: Number): Promise<IStrengthLimit> {
    return this.strengthLimits()
      .then(strengthLimits => strengthLimits.strengthLimit(strength));
  }

  public async changeStrengthLimits(strengthLimits: Array<IStrengthLimit>): Promise<void> {
    await this.strengthLimitsSetting.update((currentStrengthLimits) => {
      // validated as a whole; throws (and nothing is saved) if the result is invalid
      currentStrengthLimits.updateAll(strengthLimits);
      return currentStrengthLimits;
    });
  }

  public async changeStrengthLimit(strengthLimit: IStrengthLimit): Promise<void> {
    await this.strengthLimitsSetting.update((currentStrengthLimits) => {
      currentStrengthLimits.update(strengthLimit);
      return currentStrengthLimits;
    });
  }
}
