import React, { useEffect, useState } from "react";
import {
  IRessource,
  RessourceCommonSettingsAddColumnAwp,
  RessourceCommonSettingsAddColumnAwpDiff,
  RessourceCommonSettingsAddColumnNextStrength,
  RessourceCommonSettingsAddColumnsTransferPricesIntroduction,
  RessourceCommonSettingsAddColumnTransferPriceCurrentStrength,
  RessourceCommonSettingsAddColumnTransferPriceNextAgeCurrentStrength,
  RessourceCommonSettingsAddColumnTransferPriceNextAgeNextStrength,
  RessourceCommonSettingsAddColumnTransferPriceNextStrength,
  RessourceCommonSettingsExtendColumnStrength,
  RessourceSidePanelTransferMarketProfessionalSettingsIntro,
} from "../Common/Ressource";
import {
  ITransferMarketSearchResultTableSettings,
  ITransferMarketSearchResultTableSettingsJson,
} from "../Common/Settings/TransferMarketSearchResultTableSettings";
import { ISetting } from "../Common/Toolkit/Setting";
import InputCheckbox from "../SettingsPage/Components/InputCheckbox";

interface ISettingEntry {
  /** key of the setting in the JSON of the settings */
  key: keyof ITransferMarketSearchResultTableSettingsJson;
  id: string;
  label: IRessource;
}

const columnEntries: ISettingEntry[] = [
  { key: "extendStrengthColumn", id: "tmp-sp-extend-column-strength", label: new RessourceCommonSettingsExtendColumnStrength() },
  { key: "addAwpColumn", id: "tmp-sp-add-column-awp", label: new RessourceCommonSettingsAddColumnAwp() },
  { key: "addAwpDiffColumn", id: "tmp-sp-add-column-awp-diff", label: new RessourceCommonSettingsAddColumnAwpDiff() },
  { key: "addNextStrengthColumn", id: "tmp-sp-add-column-next-strength", label: new RessourceCommonSettingsAddColumnNextStrength() },
];

const transferPriceEntries: ISettingEntry[] = [
  { key: "addColumnTransferPriceCurrentStrength", id: "tmp-sp-add-column-transfer-price-current-strength", label: new RessourceCommonSettingsAddColumnTransferPriceCurrentStrength() },
  { key: "addColumnTransferPriceNextStrength", id: "tmp-sp-add-column-transfer-price-next-strength", label: new RessourceCommonSettingsAddColumnTransferPriceNextStrength() },
  { key: "addColumnTransferPriceNextAgeCurrentStrength", id: "tmp-sp-add-column-transfer-price-next-age-current-strength", label: new RessourceCommonSettingsAddColumnTransferPriceNextAgeCurrentStrength() },
  { key: "addColumnTransferPriceNextAgeNextStrength", id: "tmp-sp-add-column-transfer-price-next-age-next-strength", label: new RessourceCommonSettingsAddColumnTransferPriceNextAgeNextStrength() },
];

interface ITransferMarketProfessionalSettingsTabProps {
  settings: ISetting<ITransferMarketSearchResultTableSettings>;
}

/**
 * The settings of the table of the transfer market of the professionals, the same ones as on the
 * settings page. Every change is saved right away; the OFM page uses it from the next search on.
 */
export default function TransferMarketProfessionalSettingsTab(
  props: ITransferMarketProfessionalSettingsTabProps,
) {
  const { settings } = props;
  const [current, setCurrent] = useState<ITransferMarketSearchResultTableSettings | null>(null);

  useEffect(() => {
    settings.value().then(setCurrent);
  }, [settings]);

  const change = async (
    key: keyof ITransferMarketSearchResultTableSettingsJson,
    checked: boolean,
  ) => {
    if (!current) return;
    const updated = current.fromJson({ ...current.toJson(), [key]: checked });
    setCurrent(updated);
    await settings.save(updated);
  };

  if (!current) return null;

  const json = current.toJson();
  const checkbox = (entry: ISettingEntry) => (
    <InputCheckbox
      key={entry.id}
      id={entry.id}
      label={entry.label.value()}
      checked={json[entry.key]}
      onChange={(e) => change(entry.key, e.target.checked)}
    />
  );

  return (
    <div>
      <p className="w3-small">
        {new RessourceSidePanelTransferMarketProfessionalSettingsIntro().value()}
      </p>
      {columnEntries.map(checkbox)}
      <p className="w3-small w3-margin-top">
        {new RessourceCommonSettingsAddColumnsTransferPricesIntroduction().value()}
      </p>
      {transferPriceEntries.map(checkbox)}
    </div>
  );
}
