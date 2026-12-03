export interface ITeamTableSettingJson {
  extendStrengthColumn: boolean;
  addAwpDiffColumn: boolean;
  addNextStrengthColumn: boolean;
}

export interface ITeamTableSetting {
  extendStrengthColumnActivated(): boolean;
  addAwpDiffColumnActivated(): boolean;
  addNextStrengthColumnActivated(): boolean;
  fromJson(json: ITeamTableSettingJson): ITeamTableSetting;
  toJson(): ITeamTableSettingJson;
}

export class TeamTableSetting implements ITeamTableSetting {
  constructor(
    private readonly extendStrengthColumn: boolean,
    private readonly addAwpDiffColumn: boolean,
    private readonly addNextStrengthColumn: boolean
  ) {}

  public extendStrengthColumnActivated(): boolean {
    return this.extendStrengthColumn;
  }
  public addAwpDiffColumnActivated(): boolean {
    return this.addAwpDiffColumn;
  }
  public addNextStrengthColumnActivated(): boolean {
    return this.addNextStrengthColumn;
  }
  public fromJson(json: ITeamTableSettingJson): ITeamTableSetting {
    return new TeamTableSetting(
      json.extendStrengthColumn,
      json.addAwpDiffColumn,
      json.addNextStrengthColumn
    );
  }
  public toJson(): ITeamTableSettingJson {
    return {
      extendStrengthColumn: this.extendStrengthColumn,
      addAwpDiffColumn: this.addAwpDiffColumn,
      addNextStrengthColumn: this.addNextStrengthColumn,
    };
  }
}
