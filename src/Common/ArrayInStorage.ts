import { ITypeInStorage } from "./TypeInStorage";

export interface IArrayInStorageJson<TJson> {
  arrayValue: TJson[];
}

export interface IArrayInStorage<T, TJson> {
  array(): Array<T>;
  fromJson(json: IArrayInStorageJson<TJson>): IArrayInStorage<T, TJson>;
  toJson(): IArrayInStorageJson<TJson>;
}

export class ArrayInStorage<T extends ITypeInStorage<T, TJson>, TJson> implements IArrayInStorage<T, TJson> {
  private readonly arrayValue: Array<T>;

  constructor(array: Array<T>) {
    this.arrayValue = array;
  }

  public array(): T[] {
    return this.arrayValue;
  }

  public fromJson(json: IArrayInStorageJson<TJson>): IArrayInStorage<T, TJson> {
    if (this.arrayValue.length === 0) {
      return new ArrayInStorage<T, TJson>([]);
    }
    return new ArrayInStorage<T, TJson>(
      json.arrayValue.map((value: TJson) => this.arrayValue[0].fromJson(value)),
    );
  }

  public toJson(): IArrayInStorageJson<TJson> {
    return {
      arrayValue: this.arrayValue.map((value: T) => value.toJson()),
    };
  }
}
