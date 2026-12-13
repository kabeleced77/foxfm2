import React, { useState } from "react";
import { IOfmFeatureXPaths } from "../Common/IOfmFeatureXPaths";
import {
  RessourceSidePanelTransferMarketProfessionalTabSettings,
  RessourceSidePanelTransferMarketProfessionalTabXPaths,
  RessourceSidePanelTransferMarketProfessionalTitle,
} from "../Common/Ressource";
import { ITransferMarketSearchResultTableSettings } from "../Common/Settings/TransferMarketSearchResultTableSettings";
import { ITransferMarketProfessionalXPathEntries } from "../Common/TransferMarketProfessionalXPaths";
import { ISetting } from "../Common/Toolkit/Setting";
import { PageStatus } from "./PageStatus";
import TransferMarketProfessionalSettingsTab from "./TransferMarketProfessionalSettingsTab";
import TransferMarketProfessionalXPathsTab from "./TransferMarketProfessionalXPathsTab";

type Tab = "settings" | "xpaths";

export interface ITransferMarketProfessionalSidePanelProps {
  page: PageStatus;
  xPathEntries: ITransferMarketProfessionalXPathEntries;
  xPaths: IOfmFeatureXPaths;
  settings: ISetting<ITransferMarketSearchResultTableSettings>;
}

export default function TransferMarketProfessionalSidePanel(
  props: ITransferMarketProfessionalSidePanelProps,
) {
  const [tab, setTab] = useState<Tab>("settings");

  const tabClass = (name: Tab) => `w3-bar-item w3-button ${tab === name ? "w3-red" : ""}`;

  return (
    <div className="w3-container">
      <h3 className="w3-text-red">
        <b>{new RessourceSidePanelTransferMarketProfessionalTitle().value().toString()}</b>
      </h3>

      <div className="w3-bar w3-border-bottom">
        <button type="button" className={tabClass("settings")} onClick={() => setTab("settings")}>
          {new RessourceSidePanelTransferMarketProfessionalTabSettings().value()}
        </button>
        <button type="button" className={tabClass("xpaths")} onClick={() => setTab("xpaths")}>
          {new RessourceSidePanelTransferMarketProfessionalTabXPaths().value()}
        </button>
      </div>

      {/* both tabs stay mounted, so unsaved entries are not lost when switching */}
      <div style={{ display: tab === "settings" ? "block" : "none" }}>
        <TransferMarketProfessionalSettingsTab settings={props.settings} />
      </div>
      <div style={{ display: tab === "xpaths" ? "block" : "none" }}>
        <TransferMarketProfessionalXPathsTab
          page={props.page}
          xPathEntries={props.xPathEntries}
          xPaths={props.xPaths}
        />
      </div>
    </div>
  );
}
