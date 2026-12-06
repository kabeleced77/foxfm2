export interface IDataModelIDbMatchday {
  id?: number;
  gameServerId: number;
  day: number;
  season: number;
  date: Date;
}

export class DataModelIDbMatchday implements IDataModelIDbMatchday {
  public id?: number;

  constructor(
    public gameServerId: number,
    public season: number,
    public day: number,
    public date: Date,
  ) {}
}
