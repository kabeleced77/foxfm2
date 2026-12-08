import React, { useEffect, useState } from "react";
import browser from "webextension-polyfill";
import { IOfmFeatureXPaths } from "../Common/IOfmFeatureXPaths";
import { MessagingMessage } from "../Common/Messaging/MessagingMessage";
import {
  IStadiumPageStartPickingContent,
  IStadiumPageStartPickingResponse,
  MessagingMessageTypeStadiumPageCancelPicking,
  MessagingMessageTypeStadiumPageStartPicking,
} from "../Common/Messaging/StadiumPageMessages";
import {
  RessourceSidePanelStadiumXPathsPicking,
  RessourceSidePanelStadiumXPathsResetAll,
  RessourceSidePanelTransferMarketProfessionalXPathsIntro,
} from "../Common/Ressource";
import {
  ITransferMarketProfessionalXPathEntries,
  ITransferMarketProfessionalXPathEntry,
} from "../Common/TransferMarketProfessionalXPaths";
import { PageStatus } from "./PageStatus";
import { TransferMarketProfessionalXPathLabels } from "./TransferMarketProfessionalXPathLabels";
import XPathInput from "./XPathInput";

const labels = new TransferMarketProfessionalXPathLabels();

interface ITransferMarketProfessionalXPathsTabProps {
  page: PageStatus;
  xPathEntries: ITransferMarketProfessionalXPathEntries;
  xPaths: IOfmFeatureXPaths;
}

export default function TransferMarketProfessionalXPathsTab(
  props: ITransferMarketProfessionalXPathsTabProps,
) {
  const { page, xPathEntries, xPaths } = props;
  const [configured, setConfigured] = useState<{ [name: string]: string }>({});
  const [loaded, setLoaded] = useState(false);
  const [picking, setPicking] = useState<string | null>(null);
  const [warning, setWarning] = useState<string | null>(null);

  useEffect(() => {
    xPaths.xPaths().then((values) => {
      setConfigured(values);
      setLoaded(true);
    });
  }, [xPaths]);

  const save = async (name: string, xPath: string) => {
    await xPaths.change(name, xPath);
    setConfigured(await xPaths.xPaths());
  };

  const pick = async (entry: ITransferMarketProfessionalXPathEntry) => {
    if (page.kind !== "transferMarketProfessional") return;
    setPicking(entry.name);
    setWarning(null);
    try {
      // answered when the user has clicked an element on the page or the picking has been cancelled
      const response = (await browser.tabs.sendMessage(
        page.tabId,
        new MessagingMessage<IStadiumPageStartPickingContent>(
          new MessagingMessageTypeStadiumPageStartPicking(),
          { name: entry.name },
        ),
      )) as IStadiumPageStartPickingResponse | undefined;
      if (response?.xPath) {
        // a picked element is saved right away
        await save(entry.name, response.xPath + entry.pickSuffix);
      }
    } catch (e) {
      setWarning(`${e}`);
    } finally {
      setPicking((current) => (current === entry.name ? null : current));
    }
  };

  const cancelPicking = async () => {
    if (page.kind !== "transferMarketProfessional") return;
    try {
      await browser.tabs.sendMessage(
        page.tabId,
        new MessagingMessage<Object>(new MessagingMessageTypeStadiumPageCancelPicking(), {}),
      );
    } catch {
      // the page is gone, nothing to cancel
    }
  };

  const resetAll = async () => {
    await xPaths.resetAll();
    setConfigured(await xPaths.xPaths());
    setWarning(null);
  };

  if (!loaded) return null;

  return (
    <div>
      <p className="w3-small">
        {new RessourceSidePanelTransferMarketProfessionalXPathsIntro().value().toString()}
      </p>

      {picking && (
        <div className="w3-panel w3-pale-yellow w3-padding-small w3-small">
          {new RessourceSidePanelStadiumXPathsPicking().value().toString()}
        </div>
      )}
      {warning && <p className="w3-small w3-text-red">{warning}</p>}

      {xPathEntries.groups().map((group) => (
        <div key={group}>
          <h5 style={{ margin: "8px 0 4px" }}>
            <b>{labels.group(group)}</b>
          </h5>
          {xPathEntries.ofGroup(group).map((entry) => (
            <XPathInput
              key={entry.name}
              id={`tm-pro-xpath-${entry.name}`}
              label={labels.entry(entry.name)}
              savedValue={configured[entry.name] ?? ""}
              picking={picking === entry.name}
              canPick={page.kind === "transferMarketProfessional"}
              onPick={() => pick(entry)}
              onCancelPick={cancelPicking}
              onConfirm={(xPath) => save(entry.name, xPath)}
            />
          ))}
        </div>
      ))}

      <button type="button" className="w3-button w3-border w3-small w3-margin-top" onClick={resetAll}>
        {new RessourceSidePanelStadiumXPathsResetAll().value().toString()}
      </button>
    </div>
  );
}
