import browser from "webextension-polyfill";
import { IEasyLogger } from "../Common/Logger/EasyLogger";
import { MessagingMessage } from "../Common/Messaging/MessagingMessage";
import { MessagingMessageTypeSidePanelOpen } from "../Common/Messaging/SidePanelMessages";
import { IExtendWebElement } from "../Common/Toolkit/IExtendWebElement";
import { IUrl } from "../Common/Toolkit/Url";

/** browsers open a side panel only as a reaction to a user action, a page load alone is not enough */
const interactionEvents = ["pointerdown", "keydown"];

/**
 * Opens the foxfm side panel as soon as the user interacts with the OFM page given by
 * targetUrl() for the first time (click or key press). Once per page load: if the user closes
 * the side panel afterwards, it stays closed until the page is loaded again.
 */
export class OpenSidePanelOnUserInteraction implements IExtendWebElement {
  private requested = false;

  constructor(
    private readonly url: IUrl,
    private readonly doc: Document,
    private readonly log: IEasyLogger,
  ) { }

  public targetUrl(): IUrl {
    return this.url;
  }

  public extend(): void {
    this.log.info("will open the side panel with the first user interaction");
    interactionEvents.forEach((type) => this.doc.addEventListener(type, this.onInteraction, true));
  }

  private readonly onInteraction = (): void => {
    if (this.requested) return;
    this.requested = true;
    interactionEvents.forEach((type) => this.doc.removeEventListener(type, this.onInteraction, true));
    this.log.info("user interaction: will ask the background script to open the side panel");
    browser.runtime
      .sendMessage(new MessagingMessage<Object>(new MessagingMessageTypeSidePanelOpen(), {}))
      .catch((e) => this.log.error(`could not ask for opening the side panel: ${e}`));
  };
}
