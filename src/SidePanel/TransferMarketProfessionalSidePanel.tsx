import React from "react";
import { IOfmFeatureXPaths } from "../Common/IOfmFeatureXPaths";
import { RessourceSidePanelTransferMarketProfessionalTitle } from "../Common/Ressource";
import { ITransferMarketProfessionalXPathEntries } from "../Common/TransferMarketProfessionalXPaths";
import { PageStatus } from "./PageStatus";
import TransferMarketProfessionalXPathsTab from "./TransferMarketProfessionalXPathsTab";

export interface ITransferMarketProfessionalSidePanelProps {
  page: PageStatus;
  xPathEntries: ITransferMarketProfessionalXPathEntries;
  xPaths: IOfmFeatureXPaths;
}

export default function TransferMarketProfessionalSidePanel(
  props: ITransferMarketProfessionalSidePanelProps,
) {
  return (
    <div className="w3-container">
      <h3 className="w3-text-red">
        <b>{new RessourceSidePanelTransferMarketProfessionalTitle().value().toString()}</b>
      </h3>
      <TransferMarketProfessionalXPathsTab
        page={props.page}
        xPathEntries={props.xPathEntries}
        xPaths={props.xPaths}
      />
    </div>
  );
}
