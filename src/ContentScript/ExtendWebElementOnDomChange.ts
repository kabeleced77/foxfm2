import { IEasyLogger } from "../Common/Logger/EasyLogger";
import { IExtendWebElement } from "../Common/Toolkit/IExtendWebElement";
import { IUrl } from "../Common/Toolkit/Url";
import { IXPathString } from "../Common/Toolkit/XPathString";

/**
 * Extends a web element every time it is shown on the page.
 *
 * Some elements are not part of the page when it is loaded but added later (e.g. the
 * search results) or are replaced by a new one (next search). So the page is watched and
 * every new element identified by the given XPath (the anchor) is extended once.
 */
export class ExtendWebElementOnDomChange implements IExtendWebElement {
  private readonly extendedAnchors = new WeakSet<Node>();
  private timer: ReturnType<typeof setTimeout> | undefined;

  constructor(
    private readonly element: IExtendWebElement,
    private readonly anchor: IXPathString,
    private readonly doc: Document,
    private readonly log: IEasyLogger,
    private readonly debounceMs: number = 100,
  ) { }

  public targetUrl(): IUrl {
    return this.element.targetUrl();
  }

  public extend(): void {
    new MutationObserver(() => {
      if (this.timer !== undefined) clearTimeout(this.timer);
      this.timer = setTimeout(() => this.extendIfNewAnchor(), this.debounceMs);
    }).observe(this.doc.documentElement, { childList: true, subtree: true });
    this.extendIfNewAnchor();
  }

  private extendIfNewAnchor(): void {
    try {
      const anchor = this.doc.evaluate(
        this.anchor.xPathString(),
        this.doc.documentElement,
        null,
        XPathResult.FIRST_ORDERED_NODE_TYPE,
        null,
      ).singleNodeValue;
      if (!anchor || this.extendedAnchors.has(anchor)) return;
      // remember it first: the extension changes the page, which is watched
      this.extendedAnchors.add(anchor);
      this.log.info(`found '${this.anchor.xPathString()}': will extend the element`);
      this.element.extend();
    } catch (e) {
      this.log.error(`could not extend the element: ${e}`);
    }
  }
}
