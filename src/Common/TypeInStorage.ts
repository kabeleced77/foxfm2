export interface ITypeInStorage<T> {
  fromJson(json: unknown): T;
  toJson(): unknown;
}
