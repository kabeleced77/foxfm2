import { IMessagingMessageDataModelOfmFeatureXPaths } from "./IMessagingMessageDataModelOfmFeatureXPaths";

export class MessagingMessageDataModelOfmFeatureXPaths implements IMessagingMessageDataModelOfmFeatureXPaths {
  constructor(
    public featureName: string,
    public defaults: { [name: string]: string },
  ) { }
}
