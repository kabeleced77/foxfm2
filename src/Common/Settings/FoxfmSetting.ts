export interface IFoxfmSettingJson {}

export interface IFoxfmSetting {
  fromJson(json: unknown): IFoxfmSetting;
  toJson(): IFoxfmSettingJson;
}

export class FoxfmSetting implements IFoxfmSetting {
  constructor() { }
  public fromJson(json: unknown): IFoxfmSetting { const j = json as IFoxfmSettingJson; return new FoxfmSetting(); }
  public toJson(): IFoxfmSettingJson { return {}; }
}
