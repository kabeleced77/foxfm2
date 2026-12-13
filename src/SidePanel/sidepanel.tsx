import React from "react";
import ReactDOM from "react-dom/client";
import "../SettingsPage/w3.css";
import "./sidepanel.css";
import { db } from "../Common/IndexedDb/FoxfmIndexedDb";
import { OfmFeaturesIDb } from "../Common/IndexedDb/OfmFeaturesIDb";
import { OfmFeatureXPathsIDb } from "../Common/IndexedDb/OfmFeatureXPathsIDb";
import { SettingNameStadiumPrices } from "../Common/Settings/SettingNameStadiumPrices";
import { SettingNameTransferMarketProfessionalsSearchResultTable } from "../Common/Settings/SettingNameTransferMarketProfessionalsSearchResultTable";
import {
  ITransferMarketSearchResultTableSettings,
  TransferMarketSearchResultTableSettings,
} from "../Common/Settings/TransferMarketSearchResultTableSettings";
import { IStadiumPrices, StadiumPriceLimits, StadiumPrices } from "../Common/StadiumPrices";
import { OfmStadiumXPathEntries, stadiumFeatureName } from "../Common/StadiumXPaths";
import {
  TransferMarketProfessionalXPathEntries,
  transferMarketProfessionalFeatureName,
} from "../Common/TransferMarketProfessionalXPaths";
import { StorageLocal } from "../Common/Toolkit/StorageLocal";
import OfmSidePanel from "./OfmSidePanel";
import { StadiumPricesOnPage } from "./StadiumPricesOnPage";

// composition root of the side panel
const priceLimits = new StadiumPriceLimits();
const stadiumXPathEntries = new OfmStadiumXPathEntries();
const stadiumXPaths = new OfmFeatureXPathsIDb(
  db,
  new OfmFeaturesIDb(db),
  stadiumFeatureName,
  stadiumXPathEntries.defaults(),
);
const transferMarketProfessionalXPathEntries = new TransferMarketProfessionalXPathEntries();
const transferMarketProfessionalXPaths = new OfmFeatureXPathsIDb(
  db,
  new OfmFeaturesIDb(db),
  transferMarketProfessionalFeatureName,
  transferMarketProfessionalXPathEntries.defaults(),
);

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <OfmSidePanel
      stadium={{
        priceLimits,
        xPathEntries: stadiumXPathEntries,
        xPaths: stadiumXPaths,
        pricesSetting: new StorageLocal<IStadiumPrices>(
          new SettingNameStadiumPrices(),
          new StadiumPrices({}, {}, priceLimits),
        ),
        pricesOnPage: new StadiumPricesOnPage(stadiumXPaths),
      }}
      transferMarketProfessional={{
        xPathEntries: transferMarketProfessionalXPathEntries,
        xPaths: transferMarketProfessionalXPaths,
        settings: new StorageLocal<ITransferMarketSearchResultTableSettings>(
          new SettingNameTransferMarketProfessionalsSearchResultTable(),
          // the default must be the same as in the content script and on the settings page
          new TransferMarketSearchResultTableSettings(
            false, false, false, false, false, false, false, false,
          ),
        ),
      }}
    />
  </React.StrictMode>,
);
