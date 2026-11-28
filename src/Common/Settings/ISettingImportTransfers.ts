export interface ISettingImportTransfersJson {
  mbActivated: boolean;
}

export interface ISettingImportTransfers {
  activated(): boolean;
  fromJson(json: unknown): ISettingImportTransfers;
  toJson(): ISettingImportTransfersJson;
}
