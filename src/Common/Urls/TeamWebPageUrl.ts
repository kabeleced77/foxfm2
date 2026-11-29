import { IUrl, IUrlJson } from "../Toolkit/Url"

export class TeamWebPageUrl implements IUrl {
  private urlField: string;

  constructor() { this.urlField = "team/players.php"; }
  public url(): string { return this.urlField; }
  public fromJson(json: IUrlJson): IUrl { return new TeamWebPageUrl(); }
  public toJson(): IUrlJson { return { urlField: this.urlField }; }
}
