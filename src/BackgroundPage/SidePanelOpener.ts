import browser from "webextension-polyfill";
import { IEasyLogger } from "../Common/Logger/EasyLogger";
import { MessagingMessageTypeSidePanelOpen } from "../Common/Messaging/SidePanelMessages";

export interface ISidePanelOpener {
  listen(): void;
}

/**
 * Opens the side panel when a content script asks for it.
 *  - Firefox: sidebar (sidebarAction)
 *  - Chrome: side panel of the tab which sent the message (sidePanel)
 *
 * open() is called before the first await, i.e. still inside of the message handler:
 * only then the browser regards it as a reaction to the user action the message results from.
 */
export class SidePanelOpener implements ISidePanelOpener {
  constructor(private readonly log: IEasyLogger) { }

  public listen(): void {
    browser.runtime.onMessage.addListener((message: any, sender: browser.Runtime.MessageSender) => {
      if (message?.type?.name !== new MessagingMessageTypeSidePanelOpen().name) {
        // not a message for this listener
        return undefined;
      }
      return this.open(sender.tab?.id);
    });
  }

  private async open(tabId: number | undefined): Promise<{ opened: boolean }> {
    try {
      if (browser.sidebarAction) {
        await browser.sidebarAction.open();
      } else if (tabId !== undefined) {
        await chrome.sidePanel.open({ tabId });
      } else {
        throw new Error("sender of the message is no tab");
      }
      return { opened: true };
    } catch (e) {
      // e.g. the browser did not regard the message as a reaction to a user action
      this.log.error(`could not open the side panel: ${e}`);
      return { opened: false };
    }
  }
}
