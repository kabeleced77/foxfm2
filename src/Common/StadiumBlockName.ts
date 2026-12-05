export interface IStadiumBlockNameJson {
  blockName: string;
}

export interface IStadiumBlockName {
  name(): string;
  fromJson(json: IStadiumBlockNameJson): IStadiumBlockName;
  toJson(): IStadiumBlockNameJson;
}

export class StadiumBlockName1 implements IStadiumBlockName {
  private blockName: string;
  constructor() { this.blockName = '1'; }
  public name(): string { return this.blockName; }
  public fromJson(json: IStadiumBlockNameJson): IStadiumBlockName { return new StadiumBlockName1(); }
  public toJson(): IStadiumBlockNameJson { return { blockName: this.blockName }; }
}

export class StadiumBlockName2 implements IStadiumBlockName {
  private blockName: string = '2';
  public name(): string { return this.blockName; }
  public fromJson(json: IStadiumBlockNameJson): IStadiumBlockName { return new StadiumBlockName2(); }
  public toJson(): IStadiumBlockNameJson { return { blockName: this.blockName }; }
}

export class StadiumBlockName3 implements IStadiumBlockName {
  private blockName: string = '3';
  public name(): string { return this.blockName; }
  public fromJson(json: IStadiumBlockNameJson): IStadiumBlockName { return new StadiumBlockName3(); }
  public toJson(): IStadiumBlockNameJson { return { blockName: this.blockName }; }
}

export class StadiumBlockName4 implements IStadiumBlockName {
  private blockName: string = '4';
  public name(): string { return this.blockName; }
  public fromJson(json: IStadiumBlockNameJson): IStadiumBlockName { return new StadiumBlockName4(); }
  public toJson(): IStadiumBlockNameJson { return { blockName: this.blockName }; }
}
