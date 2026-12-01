import { ISetting } from '../Toolkit/Setting'
import { IStrengthLimits } from '../StrengthLimits'
import { StrengthLimits } from '../StrengthLimits'
import { IStrengthsLimits } from '../StrengthsLimits'
import { StrengthsLimits } from '../StrengthsLimits'
import { StrengthDefaultWage } from '../StrengthDefaultWage'
import { StorageLocal } from "../Toolkit/StorageLocal";
import { SettingNameStrengthsLimits } from './SettingNameStrengthsLimits';

export interface IStrengthsLimitsSetting {
  strengthsLimits(): Promise<IStrengthsLimits>;
  strengthLevel(strength: Number): Promise<IStrengthLimits>;
  changeStrengthsLimits(strengthsLimits: Array<IStrengthLimits>): Promise<void>;
  changeStrengthLimits(strengthLimits: IStrengthLimits): Promise<void>;
}

export class StrengthsLimitsSetting implements IStrengthsLimitsSetting {
  private strengthsLimitsSetting: ISetting<IStrengthsLimits>;

  constructor() {
    const defaultWage = new StrengthDefaultWage();
    // AWP limits of the strengths 1, 2, 3, ... (index + 1 = strength)
    const defaultAwps: number[] = [
      0, 96, 293, 542, 905, 1388, 1973, 2751, 3703, 4727, 5755, 6794, 7906, 9050,
      10192, 11302, 12389, 13474, 14503, 15490, 16540, 17515, 18460, 19706, 20431,
      20783, 21030,
    ];
    this.strengthsLimitsSetting = new StorageLocal<IStrengthsLimits>(
      new SettingNameStrengthsLimits(),
      new StrengthsLimits(
        defaultAwps.map((awps, i) => new StrengthLimits(i + 1, defaultWage.wage(i + 1), awps)),
      ),
    );
  }

  public strengthsLimits(): Promise<IStrengthsLimits> {
    return this.strengthsLimitsSetting.value();
  }

  public strengthLevel(strength: Number): Promise<IStrengthLimits> {
    return this.strengthsLimits()
      .then(strengthsLimits => strengthsLimits.strengthLimits(strength));
  }

  public async changeStrengthsLimits(strengthLevelsLimits: Array<IStrengthLimits>): Promise<void> {
    await this.strengthsLimitsSetting.update((currentStrengthsLimits) => {
      // validated as a whole; throws (and nothing is saved) if the result is invalid
      currentStrengthsLimits.updateAll(strengthLevelsLimits);
      return currentStrengthsLimits;
    });
  }

  public async changeStrengthLimits(strengthLimits: IStrengthLimits): Promise<void> {
    await this.strengthsLimitsSetting.update((currentStrengthsLimits) => {
      currentStrengthsLimits.update(strengthLimits);
      return currentStrengthsLimits;
    });
  }
}
