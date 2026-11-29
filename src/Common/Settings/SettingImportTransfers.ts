import { ISettingImportTransfers, ISettingImportTransfersJson } from "./ISettingImportTransfers";

export class SettingImportTransfers implements ISettingImportTransfers {
  constructor(private readonly mbActivated: boolean) { }

  public activated(): boolean { return this.mbActivated; }

  public fromJson(json: ISettingImportTransfersJson): ISettingImportTransfers {
    return new SettingImportTransfers(json.mbActivated);
  }

  public toJson(): ISettingImportTransfersJson {
    return { mbActivated: this.mbActivated };
  }
}
