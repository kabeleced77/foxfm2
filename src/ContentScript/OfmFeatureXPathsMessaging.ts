import { IMessaging } from "../Common/Messaging/IMessaging";
import { MessagingMessage } from "../Common/Messaging/MessagingMessage";
import { MessagingMessageTypeIndexedDbOfmFeatureXPaths } from "../Common/Messaging/MessagingMessageTypeIndexedDbOfmFeatureXPaths";
import {
  IMessagingMessageDataModelOfmFeatureXPaths,
  } from "../Common/DataModel/IMessagingMessageDataModelOfmFeatureXPaths";
import { MessagingMessageDataModelOfmFeatureXPaths } from "../Common/DataModel/MessagingMessageDataModelOfmFeatureXPaths";
import { IOfmFeatureXPathValues } from "../Common/IOfmFeatureXPathValues";
import { IEasyLogger } from "../Common/Logger/EasyLogger";

/**
 * XPaths of an OFM feature, asked from the background script (the only context using IndexedDB).
 *
 * If the background script does not answer in time or fails, the default XPaths are used,
 * so a problem with the database never blocks the extension of the OFM page.
 */
export class OfmFeatureXPathsMessaging implements IOfmFeatureXPathValues {
  constructor(
    private readonly dataSource: IMessaging<Object, Object>,
    private readonly featureName: string,
    private readonly defaults: { [name: string]: string },
    private readonly log: IEasyLogger,
    private readonly timeoutMs: number = 2000,
  ) { }

  public async xPaths(): Promise<{ [name: string]: string }> {
    try {
      const answer = await Promise.race([this.request(), this.timeout()]);
      return { ...this.defaults, ...answer };
    } catch (e) {
      this.log.error(`could not get XPaths of feature '${this.featureName}', will use the default XPaths: ${e}`);
      return { ...this.defaults };
    }
  }

  private request(): Promise<{ [name: string]: string }> {
    return <Promise<{ [name: string]: string }>>this.dataSource.send(
      new MessagingMessage<IMessagingMessageDataModelOfmFeatureXPaths>(
        new MessagingMessageTypeIndexedDbOfmFeatureXPaths(),
        new MessagingMessageDataModelOfmFeatureXPaths(this.featureName, this.defaults),
      ),
    );
  }

  private timeout(): Promise<never> {
    return new Promise((_, reject) =>
      setTimeout(() => reject(new Error(`no answer within ${this.timeoutMs} ms`)), this.timeoutMs),
    );
  }
}
