import { ISettingName } from "../Toolkit/SettingName";

export class SettingNameStrengthLimits implements ISettingName {
  // The storage key keeps its old name on purpose: renaming it would lose the saved limits.
  private settingName: string = "foxfm2.strengthsLimits";
  constructor() { }
  public name(): string {
    return this.settingName;
  }
}
