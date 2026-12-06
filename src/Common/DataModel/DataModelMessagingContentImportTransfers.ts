export interface IDataModelMessagingContentImportTransfers {
  gameServerUrl: string;
  day: number;
  season: number;
  date: Date;
}

export class DataModelMessagingContentImportTransfers implements IDataModelMessagingContentImportTransfers {
  constructor(
    public gameServerUrl: string,
    public day: number,
    public season: number,
    public date: Date,
  ) {}
}
