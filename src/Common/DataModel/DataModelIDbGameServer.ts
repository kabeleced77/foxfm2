export interface IDataModelIDbGameServer {
  id?: number;
  uri: string;
}

export class DataModelIDbGameServer implements IDataModelIDbGameServer {
  public id?: number;
  constructor(public uri: string) {}
}
