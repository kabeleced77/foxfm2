import {
  IRessource,
  RessourceSidePanelTransferMarketProfessionalGroupResultTable,
  RessourceSidePanelTransferMarketProfessionalResultAge,
  RessourceSidePanelTransferMarketProfessionalResultAwp,
  RessourceSidePanelTransferMarketProfessionalResultPosition,
  RessourceSidePanelTransferMarketProfessionalResultStrength,
} from "../Common/Ressource";
import { transferMarketProfessionalXPathNames as names } from "../Common/TransferMarketProfessionalXPaths";

export interface ITransferMarketProfessionalXPathLabels {
  /** localised name of a group of XPaths */
  group(group: string): string;
  /** localised name of an XPath */
  entry(name: string): string;
}

export class TransferMarketProfessionalXPathLabels implements ITransferMarketProfessionalXPathLabels {
  private readonly groupLabels: { [group: string]: IRessource } = {
    resultTable: new RessourceSidePanelTransferMarketProfessionalGroupResultTable(),
  };
  private readonly entryLabels: { [name: string]: IRessource } = {
    [names.resultPosition]: new RessourceSidePanelTransferMarketProfessionalResultPosition(),
    [names.resultAge]: new RessourceSidePanelTransferMarketProfessionalResultAge(),
    [names.resultStrength]: new RessourceSidePanelTransferMarketProfessionalResultStrength(),
    [names.resultAwp]: new RessourceSidePanelTransferMarketProfessionalResultAwp(),
  };

  public group(group: string): string {
    const label = this.groupLabels[group];
    return label ? label.value().toString() : group;
  }
  public entry(name: string): string {
    const label = this.entryLabels[name];
    return label ? label.value().toString() : name;
  }
}
