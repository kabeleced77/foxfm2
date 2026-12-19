import { IMessagingMessageTypeDataModel } from "./IMessagingMessageTypeDataModel";

/**
 * Message of a content script of an OFM page to the background script: "open the side panel".
 * It is sent with runtime.sendMessage() as a reaction to a user interaction, because the
 * browsers allow opening the side panel only then.
 */
export class MessagingMessageTypeSidePanelOpen implements IMessagingMessageTypeDataModel {
  constructor(public name: string = "/sidePanel/open") { }
}
