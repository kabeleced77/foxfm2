export interface IHtmlIdJson {
  idString: String;
}

export interface IHtmlId {
  id(): String;
  fromJson(json: unknown): IHtmlId;
  toJson(): IHtmlIdJson;
}

export class HtmlId implements IHtmlId {
  private idString: String;

  constructor(id: String) { this.idString = id; }
  public id(): String { return this.idString; }

  public fromJson(json: unknown): IHtmlId {
    const j = json as IHtmlIdJson;
    return new HtmlId(j.idString);
  }

  public toJson(): IHtmlIdJson { return { idString: this.idString }; }
}
