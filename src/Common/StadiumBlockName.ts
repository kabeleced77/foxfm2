export interface IStadiumBlockNameJson {
  blockName: String;
}

export interface IStadiumBlockName {
  name(): String;
  fromJson(json: IStadiumBlockNameJson): IStadiumBlockName;
  toJson(): IStadiumBlockNameJson;
}

export class StadiumBlockName1 implements IStadiumBlockName {
  private blockName: String;
  constructor() { this.blockName = "1"; }
  public name(): String { return this.blockName; }
  public fromJson(json: IStadiumBlockNameJson): IStadiumBlockName { return new StadiumBlockName1(); }
  public toJson(): IStadiumBlockNameJson { return { blockName: this.blockName }; }
}

export class StadiumBlockName2 implements IStadiumBlockName {
  private blockName: String = "2";
  public name(): String { return this.blockName; }
  public fromJson(json: IStadiumBlockNameJson): IStadiumBlockName { return new StadiumBlockName2(); }
  public toJson(): IStadiumBlockNameJson { return { blockName: this.blockName }; }
}

export class StadiumBlockName3 implements IStadiumBlockName {
  private blockName: String = "3";
  public name(): String { return this.blockName; }
  public fromJson(json: IStadiumBlockNameJson): IStadiumBlockName { return new StadiumBlockName3(); }
  public toJson(): IStadiumBlockNameJson { return { blockName: this.blockName }; }
}

export class StadiumBlockName4 implements IStadiumBlockName {
  private blockName: String = "4";
  public name(): String { return this.blockName; }
  public fromJson(json: IStadiumBlockNameJson): IStadiumBlockName { return new StadiumBlockName4(); }
  public toJson(): IStadiumBlockNameJson { return { blockName: this.blockName }; }
}
