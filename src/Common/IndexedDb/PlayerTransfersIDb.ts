import { DataModelIDbPlayerTransfer, IDataModelIDbPlayerTransfer } from '../DataModel/DataModelIDbPlayerTransfer';
import { IPlayerTransfers } from '../IPlayerTransfers';
import { PlayerTransferIDb } from './PlayerTransferIDb';
import { IPlayerTransfer } from "../IPlayerTransfer";
import { FoxfmIndexedDb } from './FoxfmIndexedDb';
import { PlayerCategory } from '../PlayerCategory';

export class PlayerTransfersIDb implements IPlayerTransfers {
  constructor(
    private dataBase: FoxfmIndexedDb,
  ) { }

  public all(): Promise<IPlayerTransfer[]> {
    let vals: IPlayerTransfer[] = [];
    return this.dataBase
      .playerTransfers
      .toCollection()
      .eachPrimaryKey((pk: number) => vals.push(new PlayerTransferIDb(this.dataBase, pk)))
      .then(() => vals);
  }

  public add(
    gameServerId: number,
    matchdayId: number,
    externalTransferId: number,
    position: string,
    age: number,
    strength: number,
    price: number,
  ): Promise<void | IPlayerTransfer> {
    return this.dataBase
      .playerTransfers
      .add(JSON.parse(JSON.stringify(new DataModelIDbPlayerTransfer(
        gameServerId,
        matchdayId,
        externalTransferId,
        position,
        age,
        strength,
        price,
      ))))
      .then(id => {
        return new PlayerTransferIDb(this.dataBase, id);
      })
      .catch('ConstraintError', e => { })
      .catch(e => { throw `Could not add new player transfer: ${e}`; });
  }

  async average(
    gameServerUri: string,
    position: string,
    age: number,
    strength: number,
  ): Promise<number> {

    let sumOfAllTransfers = 0;
    let countOfAllTransfers = 0;

    let gameServers = this.dataBase.gameServers.where('uri').equals(gameServerUri.toString());
    if (await gameServers.count() == 1) {
      let gameServerId = (await gameServers.first())!.id!;
      await this.dataBase
        .playerTransfers
        .where(`[gameServerId+position+age+strength]`)
        .equals([gameServerId, position, age, strength])
        .each(transfer => {
          countOfAllTransfers++;
          sumOfAllTransfers += transfer.price;
        });
    } else {
      console.warn(`Could not calculate average transfer price: invalid game server uri: ${gameServerUri}`);
    }

    return Math.round(countOfAllTransfers == 0 ? 0 : sumOfAllTransfers / countOfAllTransfers);
  }

  public async averages(
    gameServerUri: string,
    positions: string[],
    minAge: number,
    maxAge: number,
    minStrength: number,
    maxStrength: number,
  ): Promise<Record<string, number>> {
    let cAverages: Record<string, number> = {};
    await Promise.all(positions
      .map(async position => {
        for (let age = minAge; age <= maxAge; age++) {
          for (let strength = minStrength; strength <= maxStrength; strength++) {
            const average = await this.average(
              gameServerUri,
              position,
              age,
              strength,
            );
            const category = new PlayerCategory(
              position,
              age,
              strength,
            );
            if (average > 0) {
              cAverages[JSON.stringify(category)] = average;
            }
          }
        }
      }));
    return cAverages;
  }
}
