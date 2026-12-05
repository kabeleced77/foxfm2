export interface IGameKindJson {
  kindName: string;
}

export interface IGameKind {
  name(): string;
  fromJson(json: IGameKindJson): IGameKind;
  toJson(): IGameKindJson;
}

export class GameKind implements IGameKind {
  private kindName: string;
  constructor(name: string) { this.kindName = name; }
  public name(): string { return this.kindName; }
  public fromJson(json: IGameKindJson): IGameKind {
    return new GameKind(json.kindName);
  }
  public toJson(): IGameKindJson { return { kindName: this.kindName }; }
}

export class GameKindLeague implements IGameKind {
  private kindName: string;
  constructor() { this.kindName = 'League'; }
  public name(): string { return this.kindName; }
  public fromJson(json: IGameKindJson): IGameKind { return new GameKindLeague(); }
  public toJson(): IGameKindJson { return { kindName: this.kindName }; }
}

export class GameKindFriendly implements IGameKind {
  private kindName: string;
  constructor() { this.kindName = 'Friendly'; }
  public name(): string { return this.kindName; }
  public fromJson(json: IGameKindJson): IGameKind { return new GameKindFriendly(); }
  public toJson(): IGameKindJson { return { kindName: this.kindName }; }
}

export class GameKindCup implements IGameKind {
  private kindName: string;
  constructor() { this.kindName = 'Cup'; }
  public name(): string { return this.kindName; }
  public fromJson(json: IGameKindJson): IGameKind { return new GameKindCup(); }
  public toJson(): IGameKindJson { return { kindName: this.kindName }; }
}
