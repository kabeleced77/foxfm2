import { IGameServer } from "./IGameServer";

export interface IMatchday {
  gameServer(): Promise<IGameServer>;
  day(): Promise<number>;
  season(): Promise<number>;
  date(): Promise<Date>;
  toString(): Promise<string>;
}
