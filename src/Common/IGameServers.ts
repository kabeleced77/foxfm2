import { IGameServerWithId } from "./IGameServerWithId";

export interface IGameServers {
  gameServersByUri(uri: string): Promise<IGameServerWithId[]>;
  gameServers(): Promise<IGameServerWithId[]>;
  add(uri: string): Promise<void | IGameServerWithId>;
}
