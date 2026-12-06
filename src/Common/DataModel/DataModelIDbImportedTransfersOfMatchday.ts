/**
 * Data model description for
 * imported player transfers of a certain matchday.
 *
 * If such an entry exists, transfers of the matchday have already been imported.
 *
 */
export interface IDataModelIDbImportedTransfersOfMatchday {
  id?: number;

  /**
   * @public property @param matchdayId id of the matchday object the transfers have been imported at
   */
  matchdayId: number;
  /**
   * @public property @param dateTime date and time the transfers have been imported at
   */
  dateTime: Date;
}

export class DataModelIDbImportedTransfersOfMatchday implements IDataModelIDbImportedTransfersOfMatchday {
  public id?: number;

  constructor(
    public matchdayId: number,
    public dateTime: Date,
  ) {}
}
