export interface IFoxfmSettingJson {}

export interface IFoxfmSetting {
  fromJson(json: IFoxfmSettingJson): IFoxfmSetting;
  toJson(): IFoxfmSettingJson;
}

export class FoxfmSetting implements IFoxfmSetting {
  constructor() { }
  public fromJson(json: IFoxfmSettingJson): IFoxfmSetting { return new FoxfmSetting(); }
  public toJson(): IFoxfmSettingJson { return {}; }
}
