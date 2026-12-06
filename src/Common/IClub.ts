export interface IClub {
  id(): number;
  name(): Promise<string>;
  externalId(): Promise<number>;
}
