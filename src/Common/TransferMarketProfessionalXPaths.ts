/** name of the OFM feature 'transfer market of the professionals' (table 'ofmFeatures') */
export const transferMarketProfessionalFeatureName = 'transferMarketProfessional';

/** names of the XPaths within the feature 'transfer market of the professionals' */
export const transferMarketProfessionalXPathNames = {
  resultPosition: 'result.position',
  resultAge: 'result.age',
  resultStrength: 'result.strength',
  resultAwp: 'result.awp',
} as const;

const names = transferMarketProfessionalXPathNames;
const groupResultTable = 'resultTable';
const resultHeaderRow = '//*[@id="tmResults"]//table[contains(@class,"ofm-table")]/thead/tr[1]';

export interface ITransferMarketProfessionalXPathEntry {
  /** name of the XPath within the feature, e.g. "result.strength" */
  name: string;
  group: string;
  /** appended to the XPath of a picked element, e.g. to find all checkboxes within a picked table */
  pickSuffix: string;
}

/**
 * The XPaths of the header cells of the result table of the transfer market page of the
 * professionals. They define the columns foxfm reads the values of the players from.
 */
export interface ITransferMarketProfessionalXPathEntries {
  groups(): string[];
  all(): ITransferMarketProfessionalXPathEntry[];
  ofGroup(group: string): ITransferMarketProfessionalXPathEntry[];
  /** name -> default XPath */
  defaults(): { [name: string]: string };
}

export class TransferMarketProfessionalXPathEntries implements ITransferMarketProfessionalXPathEntries {
  private readonly entries: ITransferMarketProfessionalXPathEntry[] = [
    { name: names.resultPosition, group: groupResultTable, pickSuffix: '' },
    { name: names.resultAge, group: groupResultTable, pickSuffix: '' },
    { name: names.resultStrength, group: groupResultTable, pickSuffix: '' },
    { name: names.resultAwp, group: groupResultTable, pickSuffix: '' },
  ];

  private readonly defaultXPaths: { [name: string]: string } = {
    [names.resultPosition]: `${resultHeaderRow}/th[@data-col="pos"]`,
    [names.resultAge]: `${resultHeaderRow}/th[@data-col="age"]`,
    [names.resultStrength]: `${resultHeaderRow}/th[@data-col="st"]`,
    [names.resultAwp]: `${resultHeaderRow}/th[@data-col="eptp"]`,
  };

  public groups(): string[] {
    return [groupResultTable];
  }
  public all(): ITransferMarketProfessionalXPathEntry[] {
    return this.entries.slice();
  }
  public ofGroup(group: string): ITransferMarketProfessionalXPathEntry[] {
    return this.entries.filter((entry) => entry.group === group);
  }
  public defaults(): { [name: string]: string } {
    return { ...this.defaultXPaths };
  }
}

/** typed access to the configured XPaths (name -> XPath, as returned by IOfmFeatureXPaths) */
export interface ITransferMarketProfessionalXPaths {
  resultPosition(): string;
  resultAge(): string;
  resultStrength(): string;
  resultAwp(): string;
}

export class TransferMarketProfessionalXPaths implements ITransferMarketProfessionalXPaths {
  constructor(private readonly xPaths: { [name: string]: string }) {}

  public resultPosition(): string {
    return this.xPaths[names.resultPosition];
  }
  public resultAge(): string {
    return this.xPaths[names.resultAge];
  }
  public resultStrength(): string {
    return this.xPaths[names.resultStrength];
  }
  public resultAwp(): string {
    return this.xPaths[names.resultAwp];
  }
}
