import { IOfmFeature } from "./IOfmFeature";

export interface IOfmFeatures {
  getOrAdd(name: string): Promise<IOfmFeature>;
}
