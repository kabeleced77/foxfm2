import React from "react";
import { usePageStatus } from "./PageStatus";
import StadiumSidePanel, { IStadiumSidePanelProps } from "./StadiumSidePanel";
import TransferMarketProfessionalSidePanel, {
  ITransferMarketProfessionalSidePanelProps,
} from "./TransferMarketProfessionalSidePanel";
import DefaultSidePanel from "./DefaultSidePanel";

interface ISidePanelProps {
  stadium: Omit<IStadiumSidePanelProps, "page">;
  transferMarketProfessional: Omit<ITransferMarketProfessionalSidePanelProps, "page">;
}

/** shows the panel of the OFM page of the active tab; the default panel if there is none */
export default function OfmSidePanel(props: ISidePanelProps) {
  const page = usePageStatus();

  // not checked yet: show nothing, so the default panel does not flash up before the page panel
  if (page.kind === "unknown") return null;
  if (page.kind === "stadium") {
    return <StadiumSidePanel page={page} {...props.stadium} />;
  }
  if (page.kind === "transferMarketProfessional") {
    return <TransferMarketProfessionalSidePanel page={page} {...props.transferMarketProfessional} />;
  }
  return <DefaultSidePanel />;
}
