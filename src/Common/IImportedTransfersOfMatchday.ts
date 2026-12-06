import { IMatchdayWithId } from "./IMatchdayWithId";

export interface IImportedTransfersOfMatchday {
  id(): number;
  matchday(): Promise<IMatchdayWithId>;
  dateTime(): Promise<Date>;
}
