export interface ITypeInStorage<T, TJson = unknown> {
  fromJson(json: TJson): T;
  toJson(): TJson;
}
