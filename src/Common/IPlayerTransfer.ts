import { IGameServerWithId } from "./IGameServerWithId";
import { IMatchdayWithId } from "./IMatchdayWithId";

export interface IPlayerTransfer {
  id(): number;
  gameServerId(): Promise<number>;
  gameServer(): Promise<IGameServerWithId>;
  externalTransferId(): Promise<number>;
  matchdayId(): Promise<number>;
  matchday(): Promise<IMatchdayWithId>;
  position(): Promise<string>;
  age(): Promise<number>;
  strength(): Promise<number>;
  price(): Promise<number>;
}
