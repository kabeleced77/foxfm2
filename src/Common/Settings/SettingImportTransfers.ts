import { ISettingImportTransfers, ISettingImportTransfersJson } from "./ISettingImportTransfers";

export class SettingImportTransfers implements ISettingImportTransfers {
  constructor(private readonly mbActivated: boolean) { }

  public activated(): boolean { return this.mbActivated; }

  public fromJson(json: unknown): ISettingImportTransfers {
    const j = json as ISettingImportTransfersJson;
    return new SettingImportTransfers(j.mbActivated);
  }

  public toJson(): ISettingImportTransfersJson {
    return { mbActivated: this.mbActivated };
  }
}
