import { IDataModelIDbPlayerTransfer } from '../DataModel/DataModelIDbPlayerTransfer';
import { GameServerIDb } from './GameServerIDb';
import { IGameServerWithId } from "../IGameServerWithId";
import { IMatchdayWithId } from "../IMatchdayWithId";
import { FoxfmIndexedDb } from './FoxfmIndexedDb';
import { MatchdayIDb } from './MatchdayIDb';
import { IPlayerTransfer } from '../IPlayerTransfer';

export class PlayerTransferIDb implements IPlayerTransfer {
  private source: FoxfmIndexedDb;
  private idValue: number;

  constructor(db: FoxfmIndexedDb, id: number) {
    this.source = db;
    this.idValue = id;
  }

  public id(): number {
    return this.idValue;
  }
  public gameServerId(): Promise<number> {
    return this.source
      .playerTransfers
      .get(this.idValue)
      .then((result: IDataModelIDbPlayerTransfer | undefined) => result!.gameServerId);
  }

  public gameServer(): Promise<IGameServerWithId> {
    return this.source.transaction("r", this.source.playerTransfers, this.source.gameServers, async () => {
      let transferInIdb = await this.source.playerTransfers.get(this.id());
      let gameServersInDb = this.source.gameServers.filter(gs => gs.id === transferInIdb!.gameServerId);
      if (await gameServersInDb.count() === 1) {
        return new GameServerIDb(
          this.source,
          (await gameServersInDb.first())!.id!
        );
      } else {
        throw `Transfer with matchday-id '${transferInIdb!.matchdayId}' and external transfer id '${transferInIdb!.externalTransferId}: game server id: ${transferInIdb!.gameServerId}: no game server found`;
      }
    });
  }

  public externalTransferId(): Promise<number> {
    return this.source
      .playerTransfers
      .get(this.idValue)
      .then((result: IDataModelIDbPlayerTransfer | undefined) => result!.externalTransferId);
  }

  public matchdayId(): Promise<number> {
    return this.source
      .playerTransfers
      .get(this.idValue)
      .then((result: IDataModelIDbPlayerTransfer | undefined) => result!.matchdayId);
  }

  public matchday(): Promise<IMatchdayWithId> {
    return this.source.transaction("r", this.source.playerTransfers, this.source.matchdays, async () => {
      let transferInIdb = await this.source.playerTransfers.get(this.id());
      let matchdaysInDb = this.source.matchdays.filter(m => m.id === transferInIdb!.matchdayId);
      if (await matchdaysInDb.count() === 1) {
        return new MatchdayIDb(
          this.source,
          (await matchdaysInDb.first())!.id!
        );
      } else {
        throw `Transfer with matchday-id '${transferInIdb!.matchdayId}' and external transfer id '${transferInIdb!.externalTransferId}: matchday id: ${transferInIdb!.gameServerId}: no matchday found`;
      }
    });
  }

  public position(): Promise<string> {
    return this.source
      .playerTransfers
      .get(this.idValue)
      .then((result: IDataModelIDbPlayerTransfer | undefined) => result!.position);
  }
  public age(): Promise<number> {
    return this.source
      .playerTransfers
      .get(this.idValue)
      .then((result: IDataModelIDbPlayerTransfer | undefined) => result!.age);
  }
  public strength(): Promise<number> {
    return this.source
      .playerTransfers
      .get(this.idValue)
      .then((result: IDataModelIDbPlayerTransfer | undefined) => result!.strength);
  }
  public price(): Promise<number> {
    return this.source
      .playerTransfers
      .get(this.idValue)
      .then((result: IDataModelIDbPlayerTransfer | undefined) => result!.price);
  }
}
