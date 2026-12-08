import React from "react";
import { usePageStatus } from "./PageStatus";
import StadiumSidePanel, { IStadiumSidePanelProps } from "./StadiumSidePanel";
import TransferMarketProfessionalSidePanel, {
  ITransferMarketProfessionalSidePanelProps,
} from "./TransferMarketProfessionalSidePanel";

interface ISidePanelProps {
  stadium: Omit<IStadiumSidePanelProps, "page">;
  transferMarketProfessional: Omit<ITransferMarketProfessionalSidePanelProps, "page">;
}

/** shows the panel of the OFM page of the active tab; the stadium panel is the fallback */
export default function OfmSidePanel(props: ISidePanelProps) {
  const page = usePageStatus();

  if (page.kind === "transferMarketProfessional") {
    return <TransferMarketProfessionalSidePanel page={page} {...props.transferMarketProfessional} />;
  }
  return <StadiumSidePanel page={page} {...props.stadium} />;
}
