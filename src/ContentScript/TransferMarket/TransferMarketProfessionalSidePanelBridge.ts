import browser from "webextension-polyfill";
import {
  IStadiumPagePingResponse,
  IStadiumPageStartPickingContent,
  IStadiumPageStartPickingResponse,
  MessagingMessageTypeStadiumPageCancelPicking,
  MessagingMessageTypeStadiumPagePing,
  MessagingMessageTypeStadiumPageStartPicking,
} from "../../Common/Messaging/StadiumPageMessages";
import { IMessagingMessage } from "../../Common/Messaging/IMessagingMessage";
import { IEasyLogger } from "../../Common/Logger/EasyLogger";
import { transferMarketProfessionalFeatureName } from "../../Common/TransferMarketProfessionalXPaths";
import { IExtendWebElement } from "../../Common/Toolkit/IExtendWebElement";
import { IUrl } from "../../Common/Toolkit/Url";
import { XPathOfElement } from "../../Common/Toolkit/XPathOfElement";
import { IElementPicker } from "../ElementPicker";

/**
 * Connects the OFM transfer market page of the professionals with the foxfm side panel:
 *  - ping: tells the side panel which page this is
 *  - start/cancel picking: lets the user pick an element and answers its XPath
 *
 * The messages are the ones of the stadium page (see StadiumPageMessages); renaming
 * them to something page independent is a separate refactoring.
 */
export class TransferMarketProfessionalSidePanelBridge implements IExtendWebElement {
  constructor(
    private readonly url: IUrl,
    private readonly picker: IElementPicker,
    private readonly doc: Document,
    private readonly log: IEasyLogger,
  ) { }

  public targetUrl(): IUrl {
    return this.url;
  }

  public extend(): void {
    this.log.info("will listen to the commands of the side panel");
    browser.runtime.onMessage.addListener((message: any) => this.handle(message));
  }

  private handle(message: IMessagingMessage<any> | undefined): Promise<unknown> | undefined {
    switch (message?.type?.name) {
      case new MessagingMessageTypeStadiumPagePing().name:
        return Promise.resolve(<IStadiumPagePingResponse>{
          ready: true,
          feature: transferMarketProfessionalFeatureName,
        });
      case new MessagingMessageTypeStadiumPageStartPicking().name:
        return this.startPicking(message.content);
      case new MessagingMessageTypeStadiumPageCancelPicking().name:
        this.picker.cancel();
        return Promise.resolve({});
      default:
        // not a message for this bridge
        return undefined;
    }
  }

  private async startPicking(
    content: IStadiumPageStartPickingContent,
  ): Promise<IStadiumPageStartPickingResponse> {
    const element = await this.picker.pick();
    if (!element) return { name: content.name, xPath: null, tagName: null };
    const xPath = new XPathOfElement(this.doc, element).value();
    this.log.info(`picked element for '${content.name}': ${xPath}`);
    return { name: content.name, xPath, tagName: element.localName };
  }
}
