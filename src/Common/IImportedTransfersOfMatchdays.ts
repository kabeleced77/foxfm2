import { IImportedTransfersOfMatchday } from './IImportedTransfersOfMatchday';
import { IMatchdayWithId } from './IMatchdayWithId';
import { IMatchday } from './IMatchday';

export interface IImportedTransfersOfMatchdays {
  imported(matchday: IMatchdayWithId): Promise<boolean>;
  importedOfMatchday(matchday: IMatchday): Promise<boolean>;
  add(matchday: IMatchdayWithId, dateTime: Date): Promise<IImportedTransfersOfMatchday>;
}
