import { EasyLogger } from '../Common/Logger/EasyLogger';
import { Logger } from '../Common/Logger/Logger';
import { ILogLevel, LogLevelError } from '../Common/Logger/LogLevel';
import { IRegisteredLoggingModule, RegisteredLoggingModule } from '../Common/Logger/RegisteredLoggingModule';
import { IRegisteredLoggingModules, RegisteredLoggingModules } from '../Common/Logger/RegisteredLoggingModules';
import { MessagingContentScript } from '../Common/Messaging/MessagingContentScript';
import { MessagingPortIndexedDb } from '../Common/Messaging/MessagingPortIndexedDb';
import { SettingNameApplicationLogLevel } from '../Common/Settings/SettingNameApplicationLogLevel';
import { SettingNameLoggingModules } from '../Common/Settings/SettingNameLoggingModules';
import { SettingNameTeamTable } from '../Common/Settings/SettingNameTeamTable';
import { SettingNameTransferMarketAmateurTable } from '../Common/Settings/SettingNameTransferMarketAmateurTable';
import { SettingNameTransferMarketSellingDuration } from '../Common/Settings/SettingNameTransferMarketDuration';
import {
  SettingNameTransferMarketProfessionalsSearchResultTable,
} from '../Common/Settings/SettingNameTransferMarketProfessionalsSearchResultTable';
import { SettingNameTransferTablePossibleOffers } from '../Common/Settings/SettingNameTransferTablePossibleOffers';
import { StrengthLimitsSetting } from '../Common/Settings/StrengthLimitsSetting';
import { ITeamTableSetting, TeamTableSetting } from '../Common/Settings/TeamTableSetting';
import {
  ITransferMarketAmateurPlayerTableSettings,
  TransferMarketAmateurPlayerTableSettings,
} from '../Common/Settings/TransferMarketAmateurPlayerTableSettings';
import {
  ITransferMarketSearchResultTableSettings,
  TransferMarketSearchResultTableSettings,
} from '../Common/Settings/TransferMarketSearchResultTableSettings';
import { ITransferMarketSellingDurationSettings } from '../Common/Settings/TransferMarketSellingDurationSettings';
import { ITransferOfferTableSettings, TransferOfferTableSettings } from '../Common/Settings/TransferOfferTableSettings';
import {
  TransferMarketSellingDurationSettingsDefaultValue,
} from '../Common/SettingsDefaultValues/TransferMarketSellingDurationSettingsDefaultValue';
import { StrengthLevels } from '../Common/StrengthLevels';
import { StrengthValues } from '../Common/StrengthValues';
import { AwpPoints, AwpPointsByEpTp, AwpPointsBySplittedString } from '../Common/Toolkit/AwpPoints';
import { Dom } from '../Common/Toolkit/Dom';
import { IExtendWebElement } from '../Common/Toolkit/IExtendWebElement';
import { ExtendWebPage } from '../Common/Toolkit/ExtendWebPage';
import { FirstElementInXPathNodeOrParents } from '../Common/Toolkit/FirstElementInXPathNodeOrParents';
import { HtmlSelect } from '../Common/Toolkit/HtmlSelect';
import { HtmlSelectById } from '../Common/Toolkit/HtmlSelectById';
import { HtmlTable } from '../Common/Toolkit/HtmlTable';
import { HtmlTableByXPath } from '../Common/Toolkit/HtmlTableByXPath';
import { HtmlTableColumnByXpath } from '../Common/Toolkit/HtmlTableColumnByXpath';
import { HtmlTableColumnNumberValues } from '../Common/Toolkit/HtmlTableColumnNumberValues';
import { HtmlTableColumnStringValues } from '../Common/Toolkit/HtmlTableColumnStringValues';
import { Mutex } from '../Common/Toolkit/Mutex';
import { NumberFromString } from '../Common/Toolkit/NumberFromString';
import { SplitStringsToNumbers } from '../Common/Toolkit/SplitStrings';
import { StorageLocal } from '../Common/Toolkit/StorageLocal';
import { StorageLocalSync } from '../Common/Toolkit/StorageLocalSync';
import { Url } from '../Common/Toolkit/Url';
import { XPathAllResults } from '../Common/Toolkit/XPathAllResults';
import { XPathHtmlTableCell } from '../Common/Toolkit/XPathHtmlTableCell';
import { XPathSingleResult } from '../Common/Toolkit/XPathSingleResult';
import { XPathString } from '../Common/Toolkit/XPathString';
import { HeaderWebPageUrl } from '../Common/Urls/HeaderWebPageUrl';
import { PlayerTransferMarketPlayerWebPageUrl } from '../Common/Urls/PlayerTransferMarketPlayerWebPageUrl';
import { StadiumWebPageUrl } from '../Common/Urls/StadiumWebPageUrl';
import { TeamWebPageUrl } from '../Common/Urls/TeamWebPageUrl';
import { TransferMarketAmateurWebPageUrl } from '../Common/Urls/TransferMarketAmateurWebPageUrl';
import { TransferMarketProfessionalsUiUrl } from '../Common/Urls/TransferMarketProfessionalsUiUrl';
import { TransferOfferWebPageUrl } from '../Common/Urls/TransferOfferWebPageUrl';
import { FoxfmContentScript } from './FoxfmContentScript';
import { PlayerTransferMarketDurationSelect } from './Player/PlayerTransferMarketDurationSelect';
import { ElementPicker } from './ElementPicker';
import { StadiumSidePanelBridge } from './Stadium/StadiumSidePanelBridge';
import { ExtendWebElementOnDomChange } from './ExtendWebElementOnDomChange';
import { OpenSidePanelOnUserInteraction } from './OpenSidePanelOnUserInteraction';
import { OfmFeatureXPathsMessaging } from './OfmFeatureXPathsMessaging';
import { TransferMarketProfessionalSidePanelBridge } from './TransferMarket/TransferMarketProfessionalSidePanelBridge';
import {
  TransferMarketProfessionalXPathEntries,
  TransferMarketProfessionalXPaths,
  transferMarketProfessionalFeatureName,
} from '../Common/TransferMarketProfessionalXPaths';
import { DistinctValues } from '../Common/Toolkit/DistinctValues';
import { MaxOfValues } from '../Common/Toolkit/MaxOfValues';
import { MinOfValues } from '../Common/Toolkit/MinOfValues';
import { TeamPlayerTable } from './Team/TeamPlayerTable';
import { TransferMarketAmateurPlayerTable } from './TransferMarket/TransferMarketAmateurPlayerTable';
import { TransferMarketOfferDurationSelect } from './TransferMarket/TransferMarketOfferDurationSelect';
import { TransferMarketOfferPlayerTable } from './TransferMarket/TransferMarketOfferPlayerTable';
import { TransferMarketProfessionalPlayerTable } from './TransferMarket/TransferMarketProfessionalPlayerTable';
import { PlayerCategories } from '../Common/PlayerCategories';
import { Players } from '../Common/Players';
import { PlayerTransfersMessaging } from './TransferMarket/PlayerTransfersMessaging';
import { LabelsOfCheckedCheckboxes } from "../Common/Toolkit/LabelsOfCheckedCheckboxes";
import { HtmlSelectValue } from '../Common/Toolkit/HtmlSelectValue';
import { XPathFirstResult } from '../Common/Toolkit/XPathFirstResult';
import { Imports } from '../Common/Toolkit/Imports';
import { MessagingImportTransfers } from './TransferMarket/MessagingImportTransfers';
import { MatchdayConst } from '../Common/MatchdayConst';
import { HtmlNodeTextContent } from '../Common/Toolkit/HtmlElementTextContent';
import { GameServerConst } from '../Common/GameServerConst';
import { SettingNameImportTransfers } from '../Common/Settings/SettingNameImports';
import { SettingImportTransfers } from '../Common/Settings/SettingImportTransfers';
import { ISettingImportTransfers } from '../Common/Settings/ISettingImportTransfers';
import { Sum } from '../Common/Toolkit/Sum';
import { ImportedTransfersOfMatchdaysMessaging } from '../Common/ImportedTransfersOfMatchdaysMessaging';

var doc = window.document;
var currentUrl = doc.location.href;
var currentHost = doc.location.host;

/*********************************************************************
 * Create logger used withing content script
*/
var logger = new Logger(
  new StorageLocal<ILogLevel>(
    new SettingNameApplicationLogLevel(),
    new LogLevelError()),
  new StorageLocalSync<IRegisteredLoggingModules>(
    new Mutex<IRegisteredLoggingModules>(),
    new StorageLocal<IRegisteredLoggingModules>(
      new SettingNameLoggingModules(),
      new RegisteredLoggingModules(
        new Array<IRegisteredLoggingModule>()))));

/*********************************************************************
 * Create messaging for content script side
*/
var messagingContentScript = new MessagingContentScript(
  new MessagingPortIndexedDb(),
  new EasyLogger(
    logger,
    new RegisteredLoggingModule(
      "MessagingContentScript",
      new LogLevelError()
    )));

/*********************************************************************
 * Content script application which
 * - extends web pages
 */
(async () => {
  // XPaths of the transfer market of the professionals; they are configured in the side panel
  const tmProXPaths = new TransferMarketProfessionalXPaths(
    await new OfmFeatureXPathsMessaging(
      messagingContentScript,
      transferMarketProfessionalFeatureName,
      new TransferMarketProfessionalXPathEntries().defaults(),
      new EasyLogger(
        logger,
        new RegisteredLoggingModule(
          "OfmFeatureXPathsMessaging",
          new LogLevelError()))).xPaths());
  new FoxfmContentScript(
    new EasyLogger(
      logger,
      new RegisteredLoggingModule(
        "foxfmApp",
        new LogLevelError())),
    // * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * *
    // * * *           E X T E N D I N G                           * * *
    // * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * *
    new ExtendWebPage(
      new Url(currentUrl),
      new Array<IExtendWebElement>(
        // Extend player transfer market player - selling duration
        new PlayerTransferMarketDurationSelect(
          new PlayerTransferMarketPlayerWebPageUrl(),
          new HtmlSelect(
            new HtmlSelectById(
              new Dom(doc),
              "startwoche")),
          new StorageLocal<ITransferMarketSellingDurationSettings>(
            new SettingNameTransferMarketSellingDuration(),
            new TransferMarketSellingDurationSettingsDefaultValue()),
          new EasyLogger(
            logger,
            new RegisteredLoggingModule(
              "PlayerTransferMarketPlayerDurationSelect",
              new LogLevelError()))),
        // Extend transfer market - search result table
        // (the results are shown after the search: the table is extended every time it is shown)
        new ExtendWebElementOnDomChange(
          new TransferMarketProfessionalPlayerTable(
            new TransferMarketProfessionalsUiUrl(),
            new HtmlTable(
              new HtmlTableByXPath<HTMLTableCellElement>(
                new FirstElementInXPathNodeOrParents<HTMLTableCellElement, HTMLTableElement>(
                  new XPathSingleResult<HTMLTableCellElement>(
                    new XPathAllResults(
                      window.document,
                      new XPathString(tmProXPaths.resultPosition()))),
                  "table"))),
            new HtmlTableColumnByXpath(
              new XPathHtmlTableCell(
                new XPathSingleResult<HTMLTableCellElement>(
                  new XPathAllResults(
                    window.document,
                    new XPathString(tmProXPaths.resultStrength()))))),
            new StrengthLevels(
              new StrengthLimitsSetting(),
              new StrengthValues(
                new HtmlTableColumnByXpath(
                  new XPathHtmlTableCell(
                    new XPathSingleResult<HTMLTableCellElement>(
                      new XPathAllResults(
                        window.document,
                        new XPathString(tmProXPaths.resultStrength())))))),
              new AwpPointsBySplittedString(
                new SplitStringsToNumbers(
                  new HtmlTableColumnStringValues(
                    new HtmlTableColumnByXpath(
                      new XPathHtmlTableCell(
                        new XPathSingleResult<HTMLTableCellElement>(
                          new XPathAllResults(
                            window.document,
                            new XPathString(tmProXPaths.resultAwp())))))),
                  "/",
                  ","))),
            // all players presented in the table 'Professional Transfer Market'
            new Players(
              // all categories
              new PlayerCategories(
                // player position values
                new HtmlTableColumnStringValues(
                  new HtmlTableColumnByXpath(
                    new XPathHtmlTableCell(
                      new XPathSingleResult<HTMLTableCellElement>(
                        new XPathAllResults(
                          window.document,
                          new XPathString(tmProXPaths.resultPosition())))))),
                // player age values
                new HtmlTableColumnNumberValues(
                  new HtmlTableColumnByXpath(
                    new XPathHtmlTableCell(
                      new XPathSingleResult<HTMLTableCellElement>(
                        new XPathAllResults(
                          window.document,
                          new XPathString(tmProXPaths.resultAge())))))),
                // player strength values
                new StrengthValues(
                  new HtmlTableColumnByXpath(
                    new XPathHtmlTableCell(
                      new XPathSingleResult<HTMLTableCellElement>(
                        new XPathAllResults(
                          window.document,
                          new XPathString(tmProXPaths.resultStrength()))))))),
              // all AWP values
              new StrengthLevels(
                new StrengthLimitsSetting(),
                new StrengthValues(
                  new HtmlTableColumnByXpath(
                    new XPathHtmlTableCell(
                      new XPathSingleResult<HTMLTableCellElement>(
                        new XPathAllResults(
                          window.document,
                          new XPathString(tmProXPaths.resultStrength())))))),
                new AwpPointsBySplittedString(
                  new SplitStringsToNumbers(
                    new HtmlTableColumnStringValues(
                      new HtmlTableColumnByXpath(
                        new XPathHtmlTableCell(
                          new XPathSingleResult<HTMLTableCellElement>(
                            new XPathAllResults(
                              window.document,
                              new XPathString(tmProXPaths.resultAwp())))))),
                    "/",
                    ",")))),
            // all transfer prices: of the categories of the players of the result table (and of their next age and strength)
            new PlayerTransfersMessaging(
              messagingContentScript,
              currentHost,
              new DistinctValues(
                new HtmlTableColumnStringValues(
                  new HtmlTableColumnByXpath(
                    new XPathHtmlTableCell(
                      new XPathSingleResult<HTMLTableCellElement>(
                        new XPathAllResults(
                          window.document,
                          new XPathString(tmProXPaths.resultPosition()))))))),
              new MinOfValues(
                new HtmlTableColumnNumberValues(
                  new HtmlTableColumnByXpath(
                    new XPathHtmlTableCell(
                      new XPathSingleResult<HTMLTableCellElement>(
                        new XPathAllResults(
                          window.document,
                          new XPathString(tmProXPaths.resultAge()))))))),
              new Sum(
                new MaxOfValues(
                  new HtmlTableColumnNumberValues(
                    new HtmlTableColumnByXpath(
                      new XPathHtmlTableCell(
                        new XPathSingleResult<HTMLTableCellElement>(
                          new XPathAllResults(
                            window.document,
                            new XPathString(tmProXPaths.resultAge()))))))),
                1),
              new MinOfValues(
                new StrengthValues(
                  new HtmlTableColumnByXpath(
                    new XPathHtmlTableCell(
                      new XPathSingleResult<HTMLTableCellElement>(
                        new XPathAllResults(
                          window.document,
                          new XPathString(tmProXPaths.resultStrength()))))))),
              new Sum(
                new MaxOfValues(
                  new StrengthValues(
                    new HtmlTableColumnByXpath(
                      new XPathHtmlTableCell(
                        new XPathSingleResult<HTMLTableCellElement>(
                          new XPathAllResults(
                            window.document,
                            new XPathString(tmProXPaths.resultStrength()))))))),
                1)),
            // settings
            new StorageLocal<ITransferMarketSearchResultTableSettings>(
              new SettingNameTransferMarketProfessionalsSearchResultTable(),
              new TransferMarketSearchResultTableSettings(
                false,
                false,
                false,
                false,
                false,
                false,
                false,
                false,
              )),
            // logger
            new EasyLogger(
              logger,
              new RegisteredLoggingModule(
                "TransferMarketProfessionalPlayerTable",
                new LogLevelError(),
              ))),
          new XPathString(tmProXPaths.resultStrength()),
          doc,
          new EasyLogger(
            logger,
            new RegisteredLoggingModule(
              "ExtendWebElementOnDomChange",
              new LogLevelError()))),
        // Extend transfer market - connection to the side panel
        new TransferMarketProfessionalSidePanelBridge(
          new TransferMarketProfessionalsUiUrl(),
          new ElementPicker(doc),
          doc,
          new EasyLogger(
            logger,
            new RegisteredLoggingModule(
              "TransferMarketProfessionalSidePanelBridge",
              new LogLevelError()))),
        // Extend transfer market - possible offer table
        new TransferMarketOfferPlayerTable(
          new TransferOfferWebPageUrl(),
          new HtmlTable(
            new HtmlTableByXPath<HTMLTableCellElement>(
              new FirstElementInXPathNodeOrParents<HTMLTableCellElement, HTMLTableElement>(
                new XPathSingleResult<HTMLTableCellElement>(
                  new XPathAllResults(
                    window.document,
                    new XPathString('//*[@id="players_to_market"]'))),
                "table"))),
          new HtmlTableColumnByXpath(
            new XPathHtmlTableCell(
              new XPathSingleResult<HTMLTableCellElement>(
                new XPathAllResults(
                  window.document,
                  new XPathString('//*[@id="staerke"]'))))),
          new StrengthLevels(
            new StrengthLimitsSetting(),
            new StrengthValues(
              new HtmlTableColumnByXpath(
                new XPathHtmlTableCell(
                  new XPathSingleResult<HTMLTableCellElement>(
                    new XPathAllResults(
                      window.document,
                      new XPathString('//*[@id="staerke"]')))))),
            new AwpPoints(
              new HtmlTableColumnNumberValues(
                new HtmlTableColumnByXpath(
                  new XPathHtmlTableCell(
                    new XPathSingleResult<HTMLTableCellElement>(
                      new XPathAllResults(
                        window.document,
                        new XPathString('//*[@id="punkte"]')))))))),
          new StorageLocal<ITransferOfferTableSettings>(
            new SettingNameTransferTablePossibleOffers(),
            new TransferOfferTableSettings(
              true,
              true,
              true))),
        // Extend transfer market - set default duration
        new TransferMarketOfferDurationSelect(
          new TransferOfferWebPageUrl(),
          new HtmlSelect(
            new HtmlSelectById(
              new Dom(doc),
              "trading_day")),
          new StorageLocal<ITransferMarketSellingDurationSettings>(
            new SettingNameTransferMarketSellingDuration(),
            new TransferMarketSellingDurationSettingsDefaultValue()),
          new EasyLogger(
            logger,
            new RegisteredLoggingModule(
              "TransferMarketOfferDurationSelect",
              new LogLevelError()))),
        // Extend team table
        new TeamPlayerTable(
          new TeamWebPageUrl(),
          new HtmlTable(
            new HtmlTableByXPath<HTMLTableCellElement>(
              new FirstElementInXPathNodeOrParents<HTMLTableCellElement, HTMLTableElement>(
                new XPathSingleResult<HTMLTableCellElement>(
                  new XPathAllResults(
                    window.document,
                    new XPathString('//*[@id="playerTable"]'))),
                "table"))),
          new HtmlTableColumnByXpath(
            new XPathHtmlTableCell(
              new XPathSingleResult<HTMLTableCellElement>(
                new XPathAllResults(
                  window.document,
                  new XPathString('//*[@id="playerTable"]/thead/tr/th[10]'))))),
          new StrengthLevels(
            new StrengthLimitsSetting(),
            new StrengthValues(
              new HtmlTableColumnByXpath(
                new XPathHtmlTableCell(
                  new XPathSingleResult<HTMLTableCellElement>(
                    new XPathAllResults(
                      window.document,
                      new XPathString('//*[@id="playerTable"]/thead/tr/th[10]')))))),
            new AwpPointsByEpTp(
              new HtmlTableColumnNumberValues(
                new HtmlTableColumnByXpath(
                  new XPathHtmlTableCell(
                    new XPathSingleResult<HTMLTableCellElement>(
                      new XPathAllResults(
                        window.document,
                        new XPathString('//*[@id="playerTable"]/thead/tr/th[13]')))))),
              new HtmlTableColumnNumberValues(
                new HtmlTableColumnByXpath(
                  new XPathHtmlTableCell(
                    new XPathSingleResult<HTMLTableCellElement>(
                      new XPathAllResults(
                        window.document,
                        new XPathString('//*[@id="playerTable"]/thead/tr/th[14]')))))))),
          new StorageLocal<ITeamTableSetting>(
            new SettingNameTeamTable(),
            new TeamTableSetting(
              false,
              false,
              false)),
          new EasyLogger(
            logger,
            new RegisteredLoggingModule(
              "TeamUi",
              new LogLevelError()))),
        // Extend amateur transfer market
        new TransferMarketAmateurPlayerTable(
          new TransferMarketAmateurWebPageUrl(),
          new HtmlTable(
            new HtmlTableByXPath<HTMLTableCellElement>(
              new FirstElementInXPathNodeOrParents<HTMLTableCellElement, HTMLTableElement>(
                new XPathSingleResult<HTMLTableCellElement>(
                  new XPathAllResults(
                    window.document,
                    new XPathString('//*[@id="amateurmarkt"]/table/tbody/tr/td[1]/div/table[1]/tbody/tr/td/table[2]/tbody/tr/td/table/thead/tr/td[7]')
                  )
                ),
                "table"
              )
            )),
          new HtmlTableColumnByXpath(
            new XPathHtmlTableCell(
              new XPathSingleResult<HTMLTableCellElement>(
                new XPathAllResults(
                  window.document,
                  new XPathString('//*[@id="amateurmarkt"]/table/tbody/tr/td[1]/div/table[1]/tbody/tr/td/table[2]/tbody/tr/td/table/thead/tr/td[5]'))))),
          new StrengthLevels(
            new StrengthLimitsSetting(),
            new StrengthValues(
              new HtmlTableColumnByXpath(
                new XPathHtmlTableCell(
                  new XPathSingleResult<HTMLTableCellElement>(
                    new XPathAllResults(
                      window.document,
                      new XPathString('//*[@id="amateurmarkt"]/table/tbody/tr/td[1]/div/table[1]/tbody/tr/td/table[2]/tbody/tr/td/table/thead/tr/td[5]')))))),
            new AwpPointsByEpTp(
              new HtmlTableColumnNumberValues(
                new HtmlTableColumnByXpath(
                  new XPathHtmlTableCell(
                    new XPathSingleResult<HTMLTableCellElement>(
                      new XPathAllResults(
                        window.document,
                        new XPathString('//*[@id="amateurmarkt"]/table/tbody/tr/td[1]/div/table[1]/tbody/tr/td/table[2]/tbody/tr/td/table/thead/tr/td[6]')))))),
              new HtmlTableColumnNumberValues(
                new HtmlTableColumnByXpath(
                  new XPathHtmlTableCell(
                    new XPathSingleResult<HTMLTableCellElement>(
                      new XPathAllResults(
                        window.document,
                        new XPathString('//*[@id="amateurmarkt"]/table/tbody/tr/td[1]/div/table[1]/tbody/tr/td/table[2]/tbody/tr/td/table/thead/tr/td[7]')))))))),
          new StorageLocal<ITransferMarketAmateurPlayerTableSettings>(
            new SettingNameTransferMarketAmateurTable(),
            new TransferMarketAmateurPlayerTableSettings(
              false,
              false,
              false,
              false))),
        // Open the side panel with the first user interaction: transfer market of the professionals
        new OpenSidePanelOnUserInteraction(
          new TransferMarketProfessionalsUiUrl(),
          doc,
          new EasyLogger(
            logger,
            new RegisteredLoggingModule(
              "OpenSidePanelOnUserInteractionTmPro",
              new LogLevelError()))),
        // Open the side panel with the first user interaction: stadium
        new OpenSidePanelOnUserInteraction(
          new StadiumWebPageUrl(),
          doc,
          new EasyLogger(
            logger,
            new RegisteredLoggingModule(
              "OpenSidePanelOnUserInteractionStadium",
              new LogLevelError()))),
        // Extend stadium: connection to the side panel
        new StadiumSidePanelBridge(
          new StadiumWebPageUrl(),
          new ElementPicker(doc),
          doc,
          new EasyLogger(
            logger,
            new RegisteredLoggingModule(
              "StadiumSidePanelBridge",
              new LogLevelError()))))),
    // * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * *
    // * * *           I M P O R T I N G                           * * *
    // * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * *
    new Imports(
      new Url(currentUrl),
      new Array(
        // import player transfers only when OFM header is loaded where matchday data can be scraped
        new MessagingImportTransfers(
          new HeaderWebPageUrl(),
          new StorageLocal<ISettingImportTransfers>(
            new SettingNameImportTransfers(),
            new SettingImportTransfers(
              false,
            )),
          messagingContentScript,
          new MatchdayConst(
            new GameServerConst(
              window.location.hostname,
            ),
            // matchday number
            new NumberFromString(
              new HtmlNodeTextContent(
                new XPathFirstResult(
                  window.document,
                  '/html/body/div/div/div/div[1]/div[3]/div[2]/div[1]/span[2]/span[2]'
                )
              )
            ),
            // season 
            new NumberFromString(
              new HtmlNodeTextContent(
                new XPathFirstResult(
                  window.document,
                  '/html/body/div/div/div/div[1]/div[3]/div[2]/div[1]/span[1]/span[2]'
                )
              )
            ),
            new Date(),
          ),
          new ImportedTransfersOfMatchdaysMessaging(
            messagingContentScript,
          ),
          new EasyLogger(
            logger,
            new RegisteredLoggingModule(
              "MessagingImportTransfers",
              new LogLevelError(),
            )
          )
        )
      ),
    ),
  ).main().catch(e => logger.error("Content script", `error: ${e}`));
})();
