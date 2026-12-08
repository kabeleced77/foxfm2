/**
 * Interface describing the data model of a messaging message used to
 * get the XPaths of an OFM feature.
 *
 * - name of the OFM feature
 * - default XPaths of the feature (name -> XPath); they also define the known names
 */
export interface IMessagingMessageDataModelOfmFeatureXPaths {
  featureName: string;
  defaults: { [name: string]: string };
}
