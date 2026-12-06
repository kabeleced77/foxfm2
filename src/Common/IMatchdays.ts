import { IMatchdayWithId } from "./IMatchdayWithId";
import { IGameServerWithId } from "./IGameServerWithId";

export interface IMatchdays {
  matchdays(
    season?: number,
  ): Promise<IMatchdayWithId[]>;
  matchdaysByServerSeasonDay(
    gameServer: IGameServerWithId,
    season: number,
    day: number,
  ): Promise<IMatchdayWithId[]>;
  add(
    gameServerName: string,
    gameSeason: number,
    gameDay: number,
    date: Date,
  ): Promise<IMatchdayWithId>;
}
