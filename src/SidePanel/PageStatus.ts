import { useEffect, useState } from "react";
import browser from "webextension-polyfill";
import { MessagingMessage } from "../Common/Messaging/MessagingMessage";
import {
  IStadiumPagePingResponse,
  MessagingMessageTypeStadiumPagePing,
} from "../Common/Messaging/StadiumPageMessages";
import { transferMarketProfessionalFeatureName } from "../Common/TransferMarketProfessionalXPaths";

/**
 * - unknown: not checked yet
 * - unavailable: the active tab does not show the OFM stadium page
 * - stadium: the active tab shows the OFM stadium page
 * - transferMarketProfessional: the active tab shows the OFM transfer market of the professionals
 */
export type PageStatus =
  | { kind: "unknown" }
  | { kind: "unavailable" }
  | { kind: "stadium"; tabId: number }
  | { kind: "transferMarketProfessional"; tabId: number };

async function queryPageStatus(): Promise<PageStatus> {
  const tabs = await browser.tabs.query({ active: true, currentWindow: true });
  const tabId = tabs[0]?.id;
  if (tabId === undefined) return { kind: "unavailable" };
  try {
    // only the content script of the stadium page answers
    const response = (await browser.tabs.sendMessage(
      tabId,
      new MessagingMessage<Object>(new MessagingMessageTypeStadiumPagePing(), {}),
    )) as IStadiumPagePingResponse | undefined;
    if (!response?.ready) return { kind: "unavailable" };
    return response.feature === transferMarketProfessionalFeatureName
      ? { kind: "transferMarketProfessional", tabId }
      : { kind: "stadium", tabId };
  } catch {
    // no receiver: the stadium page is not shown in this tab
    return { kind: "unavailable" };
  }
}

/** navigations inside of frames and fast page changes do not always trigger an event, so the page is asked regularly, too */
const pollIntervalMs = 1000;

function samePage(a: PageStatus, b: PageStatus): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

/** status of the active tab of the window the side panel belongs to */
export function usePageStatus(): PageStatus {
  const [status, setStatus] = useState<PageStatus>({ kind: "unknown" });

  useEffect(() => {
    let disposed = false;
    let retry: number | undefined;
    let latest = 0;

    const refresh = async (allowRetry: boolean) => {
      const request = ++latest;
      const current = await queryPageStatus();
      // the answer to an older question must not replace the answer to a newer one
      if (disposed || request !== latest) return;
      setStatus((previous) => (samePage(previous, current) ? previous : current));
      // the content script might not be ready yet right after the page has been loaded
      if (current.kind === "unavailable" && allowRetry) {
        retry = window.setTimeout(() => refresh(false), 800);
      }
    };
    const onTabChanged = () => {
      window.clearTimeout(retry);
      refresh(true);
    };
    const onTabUpdated = (
      _tabId: number,
      changeInfo: browser.Tabs.OnUpdatedChangeInfoType,
    ) => {
      if (changeInfo.status === "complete") onTabChanged();
    };

    browser.tabs.onActivated.addListener(onTabChanged);
    browser.tabs.onUpdated.addListener(onTabUpdated);
    const poll = window.setInterval(() => {
      if (!document.hidden) refresh(false);
    }, pollIntervalMs);
    onTabChanged();

    return () => {
      disposed = true;
      window.clearTimeout(retry);
      window.clearInterval(poll);
      browser.tabs.onActivated.removeListener(onTabChanged);
      browser.tabs.onUpdated.removeListener(onTabUpdated);
    };
  }, []);

  return status;
}
