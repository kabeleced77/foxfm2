export interface IDataModelIDbOfmFeature {
  id?: number;
  name: string;
}

export class DataModelIDbOfmFeature implements IDataModelIDbOfmFeature {
  constructor(
    public name: string,
  ) { }
}
