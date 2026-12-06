import { IPlayerTransfer } from "./IPlayerTransfer";

export interface IPlayerTransfers {
  all(): Promise<IPlayerTransfer[]>;
  add(
    gameServerId: number,
    matchdayId: number,
    externalTransferId: number,
    position: string,
    age: number,
    strength: number,
    price: number,
  ): Promise<void | IPlayerTransfer>;
  average(
    gameServerUri: string,
    position: string,
    age: number,
    strength: number,
  ): Promise<number>;
  averages(
    gameServerUri: string,
    positions: string[],
    minAge: number,
    maxAge: number,
    minStrength: number,
    maxStrength: number,
  ): Promise<{}>;
}
