import { IXPathString } from './XPathString';

export interface IXPathAllResults {
  xPath(): IXPathString;
  xPathFirstResult(): Node;
  xPathAllResults(): XPathResult;
  xPathNumberOfResults(): number;
  allNodes(): Node[];
}

export class XPathAllResults implements IXPathAllResults {
  private doc: Document;
  private xPathString: IXPathString;

  constructor(doc: Document, xPath: IXPathString) {
    this.doc = doc;
    this.xPathString = xPath;
  }

  public xPath(): IXPathString {
    return this.xPathString;
  }
  public xPathAllResults(): XPathResult {
    // not cached: the web page might change, e.g. the table of the search results is replaced
    return this.doc.evaluate(this.xPath().xPathString().toString(), this.doc.documentElement, null, XPathResult.ORDERED_NODE_SNAPSHOT_TYPE, null);
  }
  public xPathFirstResult(): Node {
    var result = this.xPathAllResults();
    const numberOfResults = result.snapshotLength;
    if (numberOfResults > 0) {
      return result.snapshotItem(0)!;
    } else {
      throw new Error(`No results for XPath '${this.xPath().xPathString()}': ${numberOfResults}`);
    }
  }
  public allNodes(): Node[] {
    const cXPathResults = this.xPathAllResults();
    const iXPathResultsLength = cXPathResults.snapshotLength;
    const cNodes = new Array<Node>(iXPathResultsLength);
    for (let cIndex = 0; cIndex < iXPathResultsLength; cIndex++) {
      const node = cXPathResults.snapshotItem(cIndex);
      if (node) {
        cNodes.push(node)
      }
    }
    return cNodes;
  }
  public xPathNumberOfResults(): number {
    return this.xPathAllResults().snapshotLength;
  }
}
