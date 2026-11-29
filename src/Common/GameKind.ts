export interface IGameKindJson {
  kindName: String;
}

export interface IGameKind {
  name(): String;
  fromJson(json: IGameKindJson): IGameKind;
  toJson(): IGameKindJson;
}

export class GameKind implements IGameKind {
  private kindName: String;
  constructor(name: String) { this.kindName = name; }
  public name(): String { return this.kindName; }
  public fromJson(json: IGameKindJson): IGameKind {
    return new GameKind(json.kindName);
  }
  public toJson(): IGameKindJson { return { kindName: this.kindName }; }
}

export class GameKindLeague implements IGameKind {
  private kindName: String;
  constructor() { this.kindName = "League"; }
  public name(): String { return this.kindName; }
  public fromJson(json: IGameKindJson): IGameKind { return new GameKindLeague(); }
  public toJson(): IGameKindJson { return { kindName: this.kindName }; }
}

export class GameKindFriendly implements IGameKind {
  private kindName: String;
  constructor() { this.kindName = "Friendly"; }
  public name(): String { return this.kindName; }
  public fromJson(json: IGameKindJson): IGameKind { return new GameKindFriendly(); }
  public toJson(): IGameKindJson { return { kindName: this.kindName }; }
}

export class GameKindCup implements IGameKind {
  private kindName: String;
  constructor() { this.kindName = "Cup"; }
  public name(): String { return this.kindName; }
  public fromJson(json: IGameKindJson): IGameKind { return new GameKindCup(); }
  public toJson(): IGameKindJson { return { kindName: this.kindName }; }
}
