import browser from "webextension-polyfill";

export interface IRessource {
  key(): string;
  value(substituion?: string): string;
}

export class Ressource implements IRessource {
  private ressourceKey: string;

  constructor(key: string) {
    this.ressourceKey = key;
  }

  public key(): string {
    return this.ressourceKey;
  }
  public value(substitution?: string): string {
    return browser.i18n.getMessage(this.ressourceKey, substitution);
  }
}

export class RessourcePlayerTransferImportFieldNumber implements IRessource {
  private readonly ressource: IRessource;
  constructor() { this.ressource = new Ressource('playerTransfer_import_field_number'); }
  public key(): string { return this.ressource.key() };
  public value(): string { return this.ressource.value(); };
}
export class RessourcePlayerTransferImportFieldPosition implements IRessource {
  private readonly ressource: IRessource;
  constructor() { this.ressource = new Ressource('playerTransfer_import_field_position'); }
  public key(): string { return this.ressource.key() };
  public value(): string { return this.ressource.value(); };
}
export class RessourcePlayerTransferImportFieldAge implements IRessource {
  private readonly ressource: IRessource;
  constructor() { this.ressource = new Ressource('playerTransfer_import_field_age'); }
  public key(): string { return this.ressource.key() };
  public value(): string { return this.ressource.value(); };
}
export class RessourcePlayerTransferImportFieldStrength implements IRessource {
  private readonly ressource: IRessource;
  constructor() { this.ressource = new Ressource('playerTransfer_import_field_strength'); }
  public key(): string { return this.ressource.key() };
  public value(): string { return this.ressource.value(); };
}
export class RessourcePlayerTransferImportFieldPrice implements IRessource {
  private readonly ressource: IRessource;
  constructor() { this.ressource = new Ressource('playerTransfer_import_field_price'); }
  public key(): string { return this.ressource.key() };
  public value(): string { return this.ressource.value(); };
}

export class RessourceCommonAppName extends Ressource { constructor() { super("common_appName"); } }
export class RessourceCommonButtonApply extends Ressource { constructor() { super("common_buttonApply"); } }
export class RessourceCommonButtonImport extends Ressource { constructor() { super("common_buttonImport"); } }
export class RessourceCommonSelectElement extends Ressource { constructor() { super("common_selectElement"); } }
export class RessourceCommonMatchday extends Ressource { constructor() { super("common_matchday"); } }
export class RessourceCommonMatchdays extends Ressource { constructor() { super("common_matchdays"); } }

export class RessourceCommonTableExtensionsHeaderAwp extends Ressource { constructor() { super("commonTableExtensions_headerAwp"); } }
export class RessourceCommonTableExtensionsHeaderAwpDiff extends Ressource { constructor() { super("commonTableExtensions_headerAwpDiff"); } }
export class RessourceCommonTableExtensionsHeaderNextStrength extends Ressource { constructor() { super("commonTableExtensions_headerNextStrength"); } }
export class RessourceCommonTableExtensionsHeaderTransferPriceCurrentStrength extends Ressource { constructor() { super("commonTableExtensions_header_transferPrice_currentStrength"); } }
export class RessourceCommonTableExtensionsHeaderTransferPriceNextStrength extends Ressource { constructor() { super("commonTableExtensions_header_transferPrice_nextStrength"); } }
export class RessourceCommonTableExtensionsHeaderTransferPriceNextAgeCurrentStrength extends Ressource { constructor() { super("commonTableExtensions_header_transferPrice_nextAge_currentStrength"); } }
export class RessourceCommonTableExtensionsHeaderTransferPriceNextAgeNextStrength extends Ressource { constructor() { super("commonTableExtensions_header_transferPrice_nextAge_nextStrength"); } }

export class RessourceSettingsPageApplicationIntro extends Ressource { constructor() { super("settings_application_intro"); } }
export class RessourceSettingsPageApplicationSettings extends Ressource { constructor() { super("settings_application_settings"); } }
export class RessourceSettingsPageApplicationHome extends Ressource { constructor() { super("settings_application_home"); } }

export class RessourceSettingsPageLoggerMenu extends Ressource { constructor() { super("settingsLogger_menu"); } }
export class RessourceSettingsPageLoggerHeader extends Ressource { constructor() { super("settingsLogger_header"); } }
export class RessourceSettingsPageLoggerIntro extends Ressource { constructor() { super("settingsLogger_intro"); } }

export class RessourceSettingsPageStadiumMenu extends Ressource { constructor() { super("settingsStadium_menu"); } }
export class RessourceSettingsPageStadiumHeader extends Ressource { constructor() { super("settingsStadium_header"); } }
export class RessourceSettingsPageStadiumIntro extends Ressource { constructor() { super("settingsStadium_intro"); } }

export class RessourceSidePanelStadiumTitle extends Ressource { constructor() { super("sidePanelStadium_title"); } }
export class RessourceSidePanelStadiumHintNotStadiumPage extends Ressource { constructor() { super("sidePanelStadium_hintNotStadiumPage"); } }
export class RessourceSidePanelStadiumTabPrices extends Ressource { constructor() { super("sidePanelStadium_tabPrices"); } }
export class RessourceSidePanelStadiumTabXPaths extends Ressource { constructor() { super("sidePanelStadium_tabXPaths"); } }
export class RessourceSidePanelStadiumPricesIntro extends Ressource { constructor() { super("sidePanelStadium_pricesIntro"); } }
export class RessourceSidePanelStadiumBasePrices extends Ressource { constructor() { super("sidePanelStadium_basePrices"); } }
export class RessourceSidePanelStadiumBlock extends Ressource { constructor() { super("sidePanelStadium_block"); } }
export class RessourceSidePanelStadiumKindLeague extends Ressource { constructor() { super("sidePanelStadium_kindLeague"); } }
export class RessourceSidePanelStadiumKindFriendly extends Ressource { constructor() { super("sidePanelStadium_kindFriendly"); } }
export class RessourceSidePanelStadiumKindCup extends Ressource { constructor() { super("sidePanelStadium_kindCup"); } }
export class RessourceSidePanelStadiumApplyHint extends Ressource { constructor() { super("sidePanelStadium_applyHint"); } }
export class RessourceSidePanelStadiumApplyResult extends Ressource { constructor() { super("sidePanelStadium_applyResult"); } }
export class RessourceSidePanelStadiumApplyFailed extends Ressource { constructor() { super("sidePanelStadium_applyFailed"); } }
export class RessourceSidePanelStadiumXPathsIntro extends Ressource { constructor() { super("sidePanelStadium_xPathsIntro"); } }
export class RessourceSidePanelStadiumXPathsPicking extends Ressource { constructor() { super("sidePanelStadium_xPathsPicking"); } }
export class RessourceSidePanelStadiumXPathsPickNotSelect extends Ressource { constructor() { super("sidePanelStadium_xPathsPickNotSelect"); } }
export class RessourceSidePanelStadiumXPathsResetAll extends Ressource { constructor() { super("sidePanelStadium_xPathsResetAll"); } }
export class RessourceSidePanelStadiumTransfer extends Ressource { constructor() { super("sidePanelStadium_transfer"); } }
export class RessourceSidePanelStadiumTransferTooltip extends Ressource { constructor() { super("sidePanelStadium_transferTooltip"); } }

export class RessourceSidePanelXPathPickTooltip extends Ressource { constructor() { super("sidePanelXPath_pickTooltip"); } }
export class RessourceSidePanelXPathCancelPickTooltip extends Ressource { constructor() { super("sidePanelXPath_cancelPickTooltip"); } }
export class RessourceSidePanelXPathConfirmTooltip extends Ressource { constructor() { super("sidePanelXPath_confirmTooltip"); } }

export class RessourceSidePanelTransferMarketProfessionalTitle extends Ressource { constructor() { super("sidePanelTransferMarketProfessional_title"); } }
export class RessourceSidePanelTransferMarketProfessionalXPathsIntro extends Ressource { constructor() { super("sidePanelTransferMarketProfessional_xPathsIntro"); } }
export class RessourceSidePanelTransferMarketProfessionalGroupResultTable extends Ressource { constructor() { super("sidePanelTransferMarketProfessional_groupResultTable"); } }
export class RessourceSidePanelTransferMarketProfessionalResultPosition extends Ressource { constructor() { super("sidePanelTransferMarketProfessional_resultPosition"); } }
export class RessourceSidePanelTransferMarketProfessionalResultAge extends Ressource { constructor() { super("sidePanelTransferMarketProfessional_resultAge"); } }
export class RessourceSidePanelTransferMarketProfessionalResultStrength extends Ressource { constructor() { super("sidePanelTransferMarketProfessional_resultStrength"); } }
export class RessourceSidePanelTransferMarketProfessionalResultAwp extends Ressource { constructor() { super("sidePanelTransferMarketProfessional_resultAwp"); } }

export class RessourceSettingsPageTeamTableMenu extends Ressource { constructor() { super("settingsTeamTable_menu"); } }
export class RessourceSettingsPageTeamTableHeader extends Ressource { constructor() { super("settingsTeamTable_header"); } }
export class RessourceSettingsPageTeamTableIntro extends Ressource { constructor() { super("settingsTeamTable_intro"); } }

export class RessourceSettingsPageTransfersAmateurMenu extends Ressource { constructor() { super("transferMarketAmateurTableSettings_menu"); } }
export class RessourceSettingsPageTransfersAmateurHeader extends Ressource { constructor() { super("transferMarketAmateurTableSettings_header"); } }
export class RessourceSettingsPageTransfersAmateurIntro extends Ressource { constructor() { super("transferMarketAmateurTableSettings_intro"); } }

export class RessourceSettingsPageTransfersProfessionalsMenu extends Ressource { constructor() { super("transferMarketProfessionalsTableSettings_menu"); } }
export class RessourceSettingsPageTransfersProfessionalsHeader extends Ressource { constructor() { super("transferMarketProfessionalsTableSettings_header"); } }
export class RessourceSettingsPageTransfersProfessionalsIntro extends Ressource { constructor() { super("transferMarketProfessionalsTableSettings_intro"); } }
export class RessourceSettingsPageTransfersProfessionalsWarningSlidersAreNotSupported extends Ressource { constructor() { super("setting_page_transfer_market_professionals_warning_slidersAreNotSupported"); } }

export class RessourceSettingsPageTransfersProfessionalsImportMenu extends Ressource { constructor() { super("settings_page_transfer_market_professionals_import_menu"); } }
export class RessourceSettingsPageTransfersProfessionalsImportHeader extends Ressource { constructor() { super("settings_page_transfer_market_professionals_import_header"); } }
export class RessourceSettingsPageTransfersProfessionalsImportIntro extends Ressource { constructor() { super("settings_page_transfer_market_professionals_import_intro"); } }

export class RessourceSettingsPageTransferMarketSellingMenu extends Ressource { constructor() { super("settings_page_transfer_market_selling_menu"); } }
export class RessourceSettingsPageTransferMarketSellingHeader extends Ressource { constructor() { super("settings_page_transfer_market_selling_header"); } }
export class RessourceSettingsPageTransferMarketSellingIntro extends Ressource { constructor() { super("settings_page_transfer_market_selling_intro"); } }
export class RessourceSettingsPageTransferMarketSellingChangeDuration extends Ressource { constructor() { super("settings_page_transfer_market_selling_changeDuration"); } }

export class RessourceSettingsPageTransferMarketOfferTableMenu extends Ressource { constructor() { super("settings_page_transfer_market_offer_table_menu"); } }
export class RessourceSettingsPageTransferMarketOfferTableHeader extends Ressource { constructor() { super("settings_page_transfer_market_offer_table_header"); } }
export class RessourceSettingsPageTransferMarketOfferTableIntro extends Ressource { constructor() { super("settings_page_transfer_market_offer_table_intro"); } }

export class RessourceSettingsPageStrengthAwpLimitsMenu extends Ressource { constructor() { super("settings_page_strength_awps_menu"); } }
export class RessourceSettingsPageStrengthAwpLimitsHeader extends Ressource { constructor() { super("settings_page_strength_awps_header"); } }
export class RessourceSettingsPageStrengthAwpLimitsIntro extends Ressource { constructor() { super("settings_page_strength_awps_intro"); } }
export class RessourceSettingsPageStrengthAwpLimitsSuccess extends Ressource { constructor() { super("settings_page_strength_awps_success"); } }
export class RessourceSettingsPageStrengthAwpLimitsTableHeaderStrength extends Ressource { constructor() { super("settings_page_strength_awps_table_header_strength"); } }
export class RessourceSettingsPageStrengthAwpLimitsTableHeaderAwps extends Ressource { constructor() { super("settings_page_strength_awps_table_header_awps"); } }

export class RessourceSettingsPageStrengthAwpLimitsImportMenu extends Ressource { constructor() { super("strengthAwpLimitsSettings_menu"); } }
export class RessourceSettingsPageStrengthAwpLimitsImportHeader extends Ressource { constructor() { super("strengthAwpLimitsSettings_header"); } }
export class RessourceSettingsPageStrengthAwpLimitsImportIntro extends Ressource { constructor() { super("strengthAwpLimitsSettings_intro"); } }
export class RessourceSettingsPageStrengthAwpLimitsImportLabel extends Ressource { constructor() { super("strengthAwpLimitsSettings_importLabel"); } }
export class RessourceSettingsPageStrengthAwpLimitsImportSuccess extends Ressource { constructor() { super("strengthAwpLimitsSettings_importSuccess"); } }

export class RessourceStadium extends Ressource { constructor() { super("stadium"); } }
export class RessourceStadiumLeague extends Ressource { constructor() { super("league"); } }
export class RessourceStadiumFriendly extends Ressource { constructor() { super("friendly"); } }
export class RessourceStadiumCup extends Ressource { constructor() { super("cup"); } }
export class RessourceStadiumCurrencySign extends Ressource { constructor() { super("currencySign"); } }
export class RessourceStadiumOverallPriceLeague extends Ressource { constructor() { super("generalPriceLeague"); } }
export class RessourceStadiumOverallPriceFriendly extends Ressource { constructor() { super("generalPriceFriendly"); } }
export class RessourceStadiumOverallPriceCup extends Ressource { constructor() { super("generalPriceCup"); } }
export class RessourceStadiumOffset extends Ressource { constructor() { super("offset"); } }
export class RessourceStadiumOffsetPriceLeague extends Ressource { constructor() { super("offsetPriceLeague"); } }
export class RessourceStadiumOffsetPriceFriendly extends Ressource { constructor() { super("offsetPriceFriendly"); } }
export class RessourceStadiumOffsetPriceCup extends Ressource { constructor() { super("offsetPriceCup"); } }

export class RessourceCommonSettingsAddColumnAwp extends Ressource { constructor() { super("commonSettings_addColumnAwp"); } }
export class RessourceCommonSettingsAddColumnAwpDiff extends Ressource { constructor() { super("commonSettings_addColumnAwpDiff"); } }
export class RessourceCommonSettingsAddColumnsTransferPricesIntroduction extends Ressource { constructor() { super("commonSettings_addColumns_transferPrices_introduction") } }
export class RessourceCommonSettingsAddColumnNextStrength extends Ressource { constructor() { super("commonSettings_addColumnNextStrength"); } }
export class RessourceCommonSettingsExtendColumnStrength extends Ressource { constructor() { super("commonSettings_extendColumnStrength"); } }
export class RessourceCommonSettingsAddColumnTransferPriceCurrentStrength extends Ressource { constructor() { super("commonSettings_extendColumn_transferPrice_currentStrength"); } }
export class RessourceCommonSettingsAddColumnTransferPriceNextStrength extends Ressource { constructor() { super("commonSettings_extendColumn_transferPrice_nextStrength"); } }
export class RessourceCommonSettingsAddColumnTransferPriceNextAgeCurrentStrength extends Ressource { constructor() { super("commonSettings_extendColumn_transferPrice_nextAge_currentStrength"); } }
export class RessourceCommonSettingsAddColumnTransferPriceNextAgeNextStrength extends Ressource { constructor() { super("commonSettings_extendColumn_transferPrice_nextAge_nextStrength"); } }

export class RessourceSettingsPageTransferMarketProfessionalsImportTransfersHeader extends Ressource { constructor() { super("setting_page_transfer_market_professionals_importTransfers_header"); } }
export class RessourceSettingsPageTransferMarketProfessionalsImportTransfersDescription extends Ressource { constructor() { super("setting_page_transfer_market_professionals_importTransfers_description"); } }
export class RessourceSettingsPageTransferMarketProfessionalsImportTransfers extends Ressource { constructor() { super("setting_page_transfer_market_professionals_importTransfers"); } }
export class RessourceSettingsPageTransferMarketProfessionalsImportTransfersWarningBrowserLanguageMustMatch extends Ressource { constructor() { super("setting_page_transfer_market_professionals_importTransfers_warning_browserLanguageMustMatch"); } }

export class RessourcePlayerInformationWebPageElementExtendContract extends Ressource { constructor() { super("playerInformationWebPage_elementExtendContract"); } }

export class RessourcePlayerTransferMarketPageElementCloseWindow extends Ressource { constructor() { super("playerTransferMarketPage_elementCloseWindow"); } }
export class RessourcePlayerTransferMarketPageElementBack extends Ressource { constructor() { super("playerTransferMarketPage_elementBack"); } }

export class RessourcePlayerTransferMarketPlayerPageElementCloseWindow extends Ressource { constructor() { super("playerTransferMarketPlayerPage_elementCloseWindow"); } }
export class RessourcePlayerTransferMarketPlayerPageElementBack extends Ressource { constructor() { super("playerTransferMarketPlayerPage_elementBack"); } }

export class RessourceUserInteractionImportPlayerTransfersQuestionStartImport extends Ressource { constructor() { super("userInteractionImportPlayerTransfers_questionStartImport"); } }
export class RessourceUserInteractionImportPlayerTransfersImportingStarted extends Ressource { constructor() { super("userInteractionImportPlayerTransfers_importingStarted"); } }
export class RessourceUserInteractionImportPlayerTransfersImportingFinished extends Ressource { constructor() { super("userInteractionImportPlayerTransfers_importingFinished"); } }
