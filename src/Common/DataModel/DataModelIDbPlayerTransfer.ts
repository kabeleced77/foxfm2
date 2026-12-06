export interface IDataModelIDbPlayerTransfer {
  id?: number;
  gameServerId: number;
  matchdayId: number;
  externalTransferId: number;
  position: string;
  age: number;
  strength: number;
  price: number;
}

export class DataModelIDbPlayerTransfer implements IDataModelIDbPlayerTransfer {
  public id?: number;

  constructor(
    public gameServerId: number,
    public matchdayId: number,
    public externalTransferId: number,
    public position: string,
    public age: number,
    public strength: number,
    public price: number,
  ) {}
}
