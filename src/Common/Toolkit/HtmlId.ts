export interface IHtmlIdJson {
  idString: string;
}

export interface IHtmlId {
  id(): string;
  fromJson(json: IHtmlIdJson): IHtmlId;
  toJson(): IHtmlIdJson;
}

export class HtmlId implements IHtmlId {
  private idString: string;

  constructor(id: string) { this.idString = id; }
  public id(): string { return this.idString; }

  public fromJson(json: IHtmlIdJson): IHtmlId {
    return new HtmlId(json.idString);
  }

  public toJson(): IHtmlIdJson { return { idString: this.idString }; }
}
