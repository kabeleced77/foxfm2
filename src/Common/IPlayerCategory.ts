/**
 * A player category is used to group / categorise player by their
 * - position
 * - age
 * - strength
 */
export interface IPlayerCategory {
  position(): string;
  age(): number;
  strength(): number;
}
