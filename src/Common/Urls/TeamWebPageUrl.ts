import { IUrl, IUrlFieldJson } from "../Toolkit/Url"

export class TeamWebPageUrl implements IUrl {
  private urlField: string;

  constructor() { this.urlField = "team/players.php"; }
  public url(): string { return this.urlField; }
  public fromJson(json: unknown): IUrl { return new TeamWebPageUrl(); }
  public toJson(): IUrlFieldJson { return { urlField: this.urlField }; }
}
