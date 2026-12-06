import { IGameServer } from "./IGameServer";

export class GameServerConst implements IGameServer {
  constructor(
    private readonly msUri: string,
  ) { }

  public async uri(): Promise<string> {
    return this.msUri;
  }
}
