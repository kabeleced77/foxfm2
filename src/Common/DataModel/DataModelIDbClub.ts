export interface IDataModelIDbClub {
  id?: number;
  gameServerId: number;
  name: string;
  externalId: number;
}

export class DataModelIDbClub implements IDataModelIDbClub {
  public id?: number;

  constructor(
    public gameServerId: number,
    public name: string,
    public externalId: number,
  ) {}
}
