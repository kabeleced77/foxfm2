import {
  IRessource,
  RessourceCommonTableExtensionsHeaderAwp,
  RessourceCommonTableExtensionsHeaderAwpDiff,
  RessourceCommonTableExtensionsHeaderNextStrength,
  RessourceCommonTableExtensionsHeaderTransferPriceCurrentStrength,
  RessourceCommonTableExtensionsHeaderTransferPriceNextStrength,
  RessourceCommonTableExtensionsHeaderTransferPriceNextAgeCurrentStrength,
  RessourceCommonTableExtensionsHeaderTransferPriceNextAgeNextStrength,
} from '../../Common/Ressource';
import { ITransferMarketSearchResultTableSettings } from '../../Common/Settings/TransferMarketSearchResultTableSettings';
import { IStrengthLevel } from '../../Common/StrengthLevel';
import { IStrengthLevels } from '../../Common/StrengthLevels';
import { IExtendWebElement } from '../../Common/Toolkit/IExtendWebElement';
import { HtmlAttribute, IHtmlAttribute } from '../../Common/Toolkit/HtmlAttribute';
import { HtmlElement, IHtmlElement } from '../../Common/Toolkit/HtmlElement';
import { IHtmlTable } from '../../Common/Toolkit/HtmlTable';
import { HtmlTableColumn } from '../../Common/Toolkit/HtmlTableColumn';
import { IHtmlTableColumnByXpath } from '../../Common/Toolkit/HtmlTableColumnByXpath';
import { ISetting } from '../../Common/Toolkit/Setting';
import { IUrl } from '../../Common/Toolkit/Url';
import { IPlayer } from '../../Common/IPlayer';
import { IPlayerCategory } from '../../Common/IPlayerCategory';
import { IPlayers } from '../../Common/IPlayers';
import { IEasyLogger } from '../../Common/Logger/EasyLogger';
import { PlayerCategory } from '../../Common/PlayerCategory';
import { IPlayerTransfersMessaging } from '../../Common/Messaging/IPlayerTransfersMessaging';

/**
 * Extend the table showing the professional player transfers by (the header is in the table head,
 * the players are the rows of the first table body)
 *   - a new column showing the current AWP
 *   - a new column showing the difference AWP to the next level
 *   - a new column showing the next level
 *   - extend existing columng "Strength" by the actual strength based on current AWP
 *   - a new column showing transfer price of current level
 *   - a new column showing transfer price of next level
 * 
 * All extensions can be confiured, i.e. turned on or off.
 */
export class TransferMarketProfessionalPlayerTable implements IExtendWebElement {
  private readonly ressourceTableHeaderAwp: IRessource;
  private readonly ressourceTableHeaderAwpDiff: IRessource;
  private readonly ressourceTableHeaderNextStrength: IRessource;
  private readonly ressourceTableHeaderTransferPriceCurrentStrength: IRessource;
  private readonly ressourceTableHeaderTransferPriceNextStrength: IRessource;
  private readonly ressourceTableHeaderTransferPriceNextAgeCurrentStrength: IRessource;
  private readonly ressourceTableHeaderTransferPriceNextAgeNextStrength: IRessource;

  constructor(
    private readonly url: IUrl,
    private readonly table: IHtmlTable,
    private readonly strengthColumn: IHtmlTableColumnByXpath,
    private readonly strengthLevels: IStrengthLevels,
    private readonly players: IPlayers,
    private readonly playerTransfers: IPlayerTransfersMessaging,
    private readonly settings: ISetting<ITransferMarketSearchResultTableSettings>,
    private readonly log: IEasyLogger
  ) {
    this.ressourceTableHeaderAwp = new RessourceCommonTableExtensionsHeaderAwp();
    this.ressourceTableHeaderAwpDiff = new RessourceCommonTableExtensionsHeaderAwpDiff();
    this.ressourceTableHeaderNextStrength = new RessourceCommonTableExtensionsHeaderNextStrength();
    this.ressourceTableHeaderTransferPriceCurrentStrength = new RessourceCommonTableExtensionsHeaderTransferPriceCurrentStrength();
    this.ressourceTableHeaderTransferPriceNextStrength = new RessourceCommonTableExtensionsHeaderTransferPriceNextStrength();
    this.ressourceTableHeaderTransferPriceNextAgeCurrentStrength = new RessourceCommonTableExtensionsHeaderTransferPriceNextAgeCurrentStrength();
    this.ressourceTableHeaderTransferPriceNextAgeNextStrength = new RessourceCommonTableExtensionsHeaderTransferPriceNextAgeNextStrength();
  }

  public targetUrl(): IUrl {
    return this.url;
  }
  public extend(): void {
    this.settings
      .value()
      .then(async setting => {
        this.log.debug(`Based on configuration settings this page will be extended: URI: ${this.url.url()}; Settings: ${JSON.stringify(setting)}`);
        let addAwp = setting.addAwpColumnActivated();
        let addAwpDiff = setting.addAwpDiffColumnActivated();
        let addNextStrength = setting.addNextStrengthColumnActivated();
        let extendStrength = setting.extendStrengthColumnActivated();
        let addTransferPriceOfCurrentLevel = setting.addTransferPriceStrengthColumnActivated();
        let addTransferPriceOfNextLevel = setting.addTransferPriceNextStrengthColumnActivated();
        let addTransferPriceOfNextAgeCurrentLevel = setting.addTransferPriceNextAgeStrengthColumnActivated();
        let addTransferPriceOfNextAgeNextLevel = setting.addTransferPriceNextAgeNextStrengthColumnActivated();

        if (false
          || addAwp
          || addAwpDiff
          || addNextStrength
          || extendStrength
          || addTransferPriceOfCurrentLevel
          || addTransferPriceOfNextLevel
          || addTransferPriceOfNextAgeCurrentLevel
          || addTransferPriceOfNextAgeNextLevel
        ) {
          // read all values before the table is changed: the columns are found by their position
          const strengthLevels = await this.strengthLevels.strengthLevels();
          const players = await this.players.all();

          // new columns: header and one cell for each player
          const columns: HtmlTableColumn[] = [];
          // initial column number where to start inserting the new columns: behind the column EP/TP
          var columnNumber = 5;
          const addColumn = (header: IRessource, cells: string[]) => columns.push(
            new HtmlTableColumn(
              this.header(header.value()),
              cells.map((cell, i) => this.element(cell, i)),
              columnNumber++));

          // - add AWPs
          if (addAwp) {
            addColumn(
              this.ressourceTableHeaderAwp,
              strengthLevels.map(sl => sl.awp().awpPoints().toLocaleString()));
          }
          // - add AWP diff to next strength
          if (addAwpDiff) {
            addColumn(
              this.ressourceTableHeaderAwpDiff,
              strengthLevels.map(sl => sl.missingAwpsToNextStrengthValue().toLocaleString()));
          }
          // - add next strength
          if (addNextStrength) {
            addColumn(
              this.ressourceTableHeaderNextStrength,
              strengthLevels.map(sl => `${sl.nextStrengthValue()}`));
          }
          // - add transfer prices
          if (addTransferPriceOfCurrentLevel
            || addTransferPriceOfNextLevel
            || addTransferPriceOfNextAgeCurrentLevel
            || addTransferPriceOfNextAgeNextLevel) {
            try {
              // TODO: bad but currently no other idea: call here to fill cache - requires implementation knowledge of used class
              await this.playerTransfers.averages();

              // transfer price of actual strength
              if (addTransferPriceOfCurrentLevel) {
                addColumn(
                  this.ressourceTableHeaderTransferPriceCurrentStrength,
                  await this.transferPrices(players, c => c));
              }
              // transfer price of next strength
              if (addTransferPriceOfNextLevel) {
                addColumn(
                  this.ressourceTableHeaderTransferPriceNextStrength,
                  await this.transferPrices(players, c => new PlayerCategory(c.position(), c.age(), c.strength() + 1)));
              }
              // transfer price of next age and current strength
              if (addTransferPriceOfNextAgeCurrentLevel) {
                addColumn(
                  this.ressourceTableHeaderTransferPriceNextAgeCurrentStrength,
                  await this.transferPrices(players, c => new PlayerCategory(c.position(), c.age() + 1, c.strength())));
              }
              // transfer price of next age and next strength
              if (addTransferPriceOfNextAgeNextLevel) {
                addColumn(
                  this.ressourceTableHeaderTransferPriceNextAgeNextStrength,
                  await this.transferPrices(players, c => new PlayerCategory(c.position(), c.age() + 1, c.strength() + 1)));
              }
            } catch (e) {
              // the other extensions are still added
              this.log.error(`Could not add the columns showing the transfer prices: ${e}`);
            }
          }

          //  - extend strength column
          if (extendStrength) this.extendStrengthColumn(strengthLevels);
          columns.forEach(column => this.table.addColumn(column));
        }
      })
      .catch(e => this.log.error(`Could not extend the transfer market table: ${e}`));
  }

  private transferPrices(
    players: IPlayer[],
    category: (playerCategory: IPlayerCategory) => IPlayerCategory,
  ): Promise<string[]> {
    return Promise.all(
      players.map(async player => (await this.playerTransfers.average(category(player.category()))).toLocaleString()));
  }

  private header(headerText: string): IHtmlElement<HTMLTableHeaderCellElement> {
    return new HtmlElement(
      "th",
      new Array<IHtmlAttribute>(
        new HtmlAttribute("style", "text-align: center;")),
      "",
      new Array(
        new HtmlElement(
          "span",
          new Array<IHtmlAttribute>(
            new HtmlAttribute("style", "font-weight: bold;")),
          headerText,
          new Array(0))));
  }
  private element(content: string, i: number): IHtmlElement<HTMLTableCellElement> {
    return new HtmlElement(
      "td",
      new Array<IHtmlAttribute>(
        new HtmlAttribute("style", "text-align: center;")),
      content,
      new Array(0));
  }
  private extendStrengthColumn(strengthLevels: IStrengthLevel[]) {
    this.table.extendColumn(
      this.strengthColumn,
      strengthLevels
        .map(sl =>
          sl.actualStrengthValue() !== sl.currentStrengthValue()
            ? ` (${sl.actualStrengthValue()})` : ""));
  }
}
