import React from "react";
import { RessourceCommonAppName, RessourceSidePanelDefaultHint } from "../Common/Ressource";

/**
 * Panel for every page which foxfm does not extend with a panel of its own,
 * e.g. the login page of the OFM or any other web site.
 */
export default function DefaultSidePanel() {
  return (
    <div className="w3-container">
      <h3 className="w3-text-red">
        <b>{new RessourceCommonAppName().value().toString()}</b>
      </h3>
      <p className="w3-small">{new RessourceSidePanelDefaultHint().value().toString()}</p>
    </div>
  );
}
