import { IGameServer } from './IGameServer';
import { IMatchday } from './IMatchday';
import { IValue } from './Toolkit/IValue';

export class MatchdayConst implements IMatchday {
  constructor(
    private readonly moGameServer: IGameServer,
    private readonly miDay: IValue<number>,
    private readonly miSeason: IValue<number>,
    private readonly moDate: Date,
  ) {}

  public async gameServer(): Promise<IGameServer> {
    return this.moGameServer;
  }
  public async day(): Promise<number> {
    return this.miDay.value();
  }
  public async season(): Promise<number> {
    return this.miSeason.value();
  }
  public async date(): Promise<Date> {
    return this.moDate;
  }
  public async toString(): Promise<string> {
    return `Matchday['${await this.moGameServer.uri()}':${this.miSeason.value()}-${this.miDay.value()}]`;
  }
}
