export interface IDataModelIDbXPath {
  id?: number;
  ofmFeatureId: number;
  name: string;
  xPath: string;
}

export class DataModelIDbXPath implements IDataModelIDbXPath {
  constructor(
    public ofmFeatureId: number,
    public name: string,
    public xPath: string,
  ) { }
}
