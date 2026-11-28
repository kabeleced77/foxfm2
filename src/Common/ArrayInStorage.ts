import { ITypeInStorage } from "./TypeInStorage";

export interface IArrayInStorageJson {
  arrayValue: unknown[];
}

export interface IArrayInStorage<T> {
  array(): Array<T>;
  fromJson(json: unknown): IArrayInStorage<T>;
  toJson(): IArrayInStorageJson;
}

export class ArrayInStorage<T extends ITypeInStorage<T>> implements IArrayInStorage<T> {
  private readonly arrayValue: Array<T>;

  constructor(array: Array<T>) {
    this.arrayValue = array;
  }

  public array(): T[] {
    return this.arrayValue;
  }

  public fromJson(json: unknown): IArrayInStorage<T> {
    const j = json as IArrayInStorageJson;
    if (this.arrayValue.length === 0) {
      return new ArrayInStorage([]);
    }
    return new ArrayInStorage(
      j.arrayValue.map((value: unknown) => this.arrayValue[0].fromJson(value)),
    );
  }

  public toJson(): IArrayInStorageJson {
    return {
      arrayValue: this.arrayValue.map((value: T) => value.toJson()),
    };
  }
}
