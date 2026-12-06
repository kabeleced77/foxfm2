import { IDataModelIDbGameServer } from '../DataModel/DataModelIDbGameServer';
import { FoxfmIndexedDb } from './FoxfmIndexedDb';
import { IGameServerWithId } from "../IGameServerWithId";

export class GameServerIDb implements IGameServerWithId {
  private source: FoxfmIndexedDb;
  private idValue: number;

  constructor(db: FoxfmIndexedDb, id: number) {
    this.source = db;
    this.idValue = id;
  }

  public id(): number {
    return this.idValue;
  }
  public uri(): Promise<string> {
    return this.source
      .gameServers
      .get(this.idValue)
      .then((result: IDataModelIDbGameServer | undefined) => result!.uri);
  }
}
