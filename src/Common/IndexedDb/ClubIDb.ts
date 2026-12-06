import { IClub } from '../IClub';
import { FoxfmIndexedDb } from './FoxfmIndexedDb';

export class ClubIDb implements IClub {
  private source: FoxfmIndexedDb;
  private idValue: number;

  constructor(db: FoxfmIndexedDb, id: number) {
    this.source = db;
    this.idValue = id;
  }

  public id(): number {
    return this.idValue;
  }
  public async name(): Promise<string> {
    return (await this.source.clubs.get(this.idValue))?.name ?? 'Club not found';
  }
  public async externalId(): Promise<number> {
    return (await this.source.clubs.get(this.idValue))?.externalId ?? -1;
  }
}
