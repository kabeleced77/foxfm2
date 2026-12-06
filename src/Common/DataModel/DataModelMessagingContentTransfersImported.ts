export interface IDataModelMessagingContentTransfersImported {
  gameServerUrl: string,
  day: number,
  season: number,
  date: Date,
}

export class DataModelMessagingContentTransfersImported implements IDataModelMessagingContentTransfersImported {
  constructor(
    public gameServerUrl: string,
    public day: number,
    public season: number,
    public date: Date,
  ) { }
}
