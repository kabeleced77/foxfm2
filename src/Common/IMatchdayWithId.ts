import { IMatchday } from "./IMatchday";

export interface IMatchdayWithId extends IMatchday {
  id(): number;
  gameServerId(): Promise<number>;
}
