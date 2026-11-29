export interface IHtmlIdJson {
  idString: String;
}

export interface IHtmlId {
  id(): String;
  fromJson(json: IHtmlIdJson): IHtmlId;
  toJson(): IHtmlIdJson;
}

export class HtmlId implements IHtmlId {
  private idString: String;

  constructor(id: String) { this.idString = id; }
  public id(): String { return this.idString; }

  public fromJson(json: IHtmlIdJson): IHtmlId {
    return new HtmlId(json.idString);
  }

  public toJson(): IHtmlIdJson { return { idString: this.idString }; }
}
