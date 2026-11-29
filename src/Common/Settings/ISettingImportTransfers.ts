export interface ISettingImportTransfersJson {
  mbActivated: boolean;
}

export interface ISettingImportTransfers {
  activated(): boolean;
  fromJson(json: ISettingImportTransfersJson): ISettingImportTransfers;
  toJson(): ISettingImportTransfersJson;
}
