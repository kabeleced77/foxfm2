/**
 * Read access to the XPaths of one OFM feature (name -> XPath).
 * Not configured XPaths have their default value.
 */
export interface IOfmFeatureXPathValues {
  xPaths(): Promise<{ [name: string]: string }>;
}
