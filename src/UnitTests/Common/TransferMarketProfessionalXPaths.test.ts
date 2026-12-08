import {
  TransferMarketProfessionalXPathEntries,
  TransferMarketProfessionalXPaths,
  transferMarketProfessionalXPathNames,
} from "../../Common/TransferMarketProfessionalXPaths";

describe("TransferMarketProfessionalXPathEntries", () => {
  const entries = new TransferMarketProfessionalXPathEntries();

  it("has exactly one default XPath for every name", () => {
    const names = Object.values(transferMarketProfessionalXPathNames).sort();
    expect(Object.keys(entries.defaults()).sort()).toEqual(names);
    expect(entries.all().map((entry) => entry.name).sort()).toEqual(names);
  });

  it("assigns every entry to one of its groups", () => {
    const grouped = entries.groups().flatMap((group) => entries.ofGroup(group));
    expect(grouped.length).toBe(entries.all().length);
  });

  it("finds the header cells of the result table by their column", () => {
    document.body.innerHTML =
      '<div id="tmResults"><table class="ofm-table"><thead><tr>' +
      '<th data-col="pos">Pos</th><th data-col="player">Spieler</th><th data-col="age">Alt</th>' +
      '<th data-col="st">Stärke</th><th data-col="eptp">EP/TP</th></tr></thead></table></div>';
    const x = new TransferMarketProfessionalXPaths(entries.defaults());
    const find = (xPath: string) =>
      document.evaluate(xPath, document.documentElement, null, XPathResult.FIRST_ORDERED_NODE_TYPE, null)
        .singleNodeValue as HTMLTableCellElement;

    expect(find(x.resultPosition()).cellIndex).toBe(0);
    expect(find(x.resultAge()).cellIndex).toBe(2);
    expect(find(x.resultStrength()).cellIndex).toBe(3);
    expect(find(x.resultAwp()).cellIndex).toBe(4);
  });
});
