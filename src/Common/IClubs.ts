import { IClub } from './IClub';

export interface IClubs {
  clubs(): Promise<IClub[]>;
  add(gameServerName: string, clubName: string, externalClubId: number): Promise<IClub>;
}
