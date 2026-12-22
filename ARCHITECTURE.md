# foxfm2 – Architektur

WebExtension (Firefox/Chrome; Vite + `vite-plugin-web-extension`, TypeScript, React für Settings-Seite und Sidepanel) für den Online Fussball Manager (OFM). Sie ergänzt OFM-Tabellen um Spalten (AWP, AWP-Diff, nächste Stärke, Transferpreise), setzt Stadionpreise und die Standard-Verkaufsdauer und importiert die täglichen Spielertransfers.

## 1. Laufzeitkontexte

| Kontext | Einstieg | Aufgabe |
|---|---|---|
| Content Script | `src/ContentScript/foxfmContentScriptApp.ts` | Composition Root der Seitenerweiterungen, Sidepanel-Bridges und Imports; läuft in allen Frames |
| Background | `src/BackgroundPage/foxfmBackgroundScriptApp.ts` → `FoxfmBackground` | Kontextmenü, `SidePanelOpener`, `MessagingBackgroundScript`, IndexedDB, Transferimport |
| Sidepanel / Sidebar | `src/SidePanel/sidepanel.tsx` → `OfmSidePanel` | Stadionpreise, Einstellungen Transfermarkt Profis, XPath-Konfiguration |
| Settings-Seite | `src/SettingsPage/settings.tsx` | React-UI (W3.CSS), schreibt nach `browser.storage.local` |

Gemeinsamer Code liegt in `src/Common`.

**IndexedDB:** Background und Sidepanel (Extension-Seiten) greifen direkt zu. Das Content Script läuft im Origin der OFM-Seite und muss über Messaging fragen. Die Settings-Seite nutzt nur `storage.local`.

Kontextmenü: `foxfm-settings` öffnet die Settings-Seite; `foxfm-stadium-panel` ruft `browser.sidebarAction?.open()` auf (wirkt nur in Firefox).

## 2. Code-Stil

- Fast alles ist **Interface `IXxx` + Klasse `Xxx`**, Abhängigkeiten per Konstruktor-Injektion.
- Kleine Klassen, Zugriff über Methoden (`value()`, `name()`). Öffentliche Felder nur bei serialisierten Messaging-/DataModel-Klassen.
- **Keine `static`-Methoden** (schlecht mockbar).
- Neue Implementierungen verwenden `number`/`string`. Bestehende `Number`/`String` werden in einem eigenen Patch umgestellt.
- Refactorings nicht mit anderen Themen mischen: ein Patch pro Thema.
- Klassen, die im Storage landen, implementieren `ITypeInStorage<T, TJson = unknown>`: `fromJson(json: TJson): T` und `toJson(): TJson`.
  - Pro Klasse ein exportiertes `IXxxJson`, das die JSON-Schlüssel festlegt. Verschachtelte Objekte nutzen die `toJson()`/`fromJson()` und Typen der Kinder.
  - Bei `IUrl` ist `urlField` der kanonische Schlüssel; `urlString` wird nur noch gelesen.
- Einrückung 2 Spaces (`.editorconfig`), Prettier: `singleQuote`, `printWidth 100`, `trailingComma all`. Viele Dateien nutzen noch doppelte Anführungszeichen.

## 3. Settings (`browser.storage.local`)

1. `SettingNameXxx implements ISettingName`: Storage-Key, Präfix `foxfm2.`
2. `XxxSettings` + `IXxxSettings`: Wertobjekt mit `fromJson`/`toJson`
3. `new StorageLocal<IXxxSettings>(new SettingNameXxx(), default)` implementiert `ISetting<T>` (`value()`, `save()`, `update()`)

Wichtig:
- Ist nichts gespeichert, wird der Default zurückgegeben **und gespeichert**.
- Der Default wird **an jeder Verwendungsstelle** angegeben und muss identisch sein. Verwendungsstellen: Content Script, Settings-Seite, beim Transfermarkt Profis zusätzlich `sidepanel.tsx`.
- `StorageLocalSync` + `Mutex` werden für die Logger-Module verwendet.
- `StrengthLimitsSetting` kapselt Defaults und Änderungsmethoden selbst.
- `StadiumPrices` (`foxfm2.stadium.prices`) wird nur vom Sidepanel genutzt.

## 4. Seiten erweitern (Content Script)

- `IExtendWebElement { targetUrl(): IUrl; extend(): void }`
- `ExtendWebPage` ruft `extend()`, wenn `currentUrl.match(targetUrl)` zutrifft.
- `ExtendWebElementOnDomChange` (Dekorator): beobachtet die Seite per `MutationObserver` (Debounce 100 ms) und ruft `extend()` für jedes neue Anker-Element (XPath) einmal auf, z. B. bei nachgeladenen Suchergebnissen.
- `IImport` / `Imports`: Importe, ebenfalls URL-gesteuert.
- Vor der Verdrahtung holt das Content Script die TM-Profi-XPaths vom Background (`OfmFeatureXPathsMessaging`, Timeout 2 s, Fallback: Defaults).

| Klasse | OFM-URL | Zweck |
|---|---|---|
| `TransferMarketProfessionalPlayerTable` (+ `ExtendWebElementOnDomChange`) | `transfer/transfermarkt.php` | AWP, Diff, nächste Stärke, Transferpreise, Stärke erweitern |
| `TransferMarketProfessionalSidePanelBridge` | `transfer/transfermarkt.php` | Ping, Element-Auswahl |
| `TransferMarketAmateurPlayerTable` | `transfer/amas.php` | AWP, Diff, nächste Stärke, Stärke erweitern |
| `TransferMarketOfferPlayerTable` | `transfer/angebote.php` | Diff, nächste Stärke, Stärke erweitern |
| `TransferMarketOfferDurationSelect` | `transfer/angebote.php` | Standard-Verkaufsdauer |
| `PlayerTransferMarketDurationSelect` | `player/spieler_anbieten_small.php?spielerid=…` | Standard-Verkaufsdauer |
| `TeamPlayerTable` | `team/players.php` | Diff, nächste Stärke, Stärke erweitern |
| `StadiumSidePanelBridge` | `stadium/stadium.php` | Ping, Preise setzen, Element-Auswahl |
| `OpenSidePanelOnUserInteraction` | `transfermarkt.php`, `stadium.php` | Sidepanel beim ersten Klick/Tastendruck öffnen |
| `MessagingImportTransfers` (Import) | `/game/` | Import der Transfers anstoßen |

### DOM-Zugriff

`XPathString` → `XPathAllResults` (ohne Cache) → `XPathSingleResult` (genau 1 Treffer) → `XPathHtmlTableCell` → `HtmlTableColumnByXpath` → `HtmlTableColumnNumberValues` / `HtmlTableColumnStringValues` / `StrengthValues`.

Tabellen: `HtmlTable` (`addColumn`, `extendColumn`, `addNewCellToBodyRow`) über `HtmlTableByXPath` + `FirstElementInXPathNodeOrParents`. Neue Elemente: `HtmlElement` + `HtmlAttribute`.

### XPaths

| Seite | Herkunft |
|---|---|
| Transfermarkt Profis | konfigurierbar (`TransferMarketProfessionalXPaths`: Position, Alter, Stärke, AWP); Änderung wirkt nach Neuladen |
| Stadion | konfigurierbar (`OfmStadiumXPathEntries`: 4 Blöcke × Liga/Friendly/Pokal) |
| Amateure, Angebote, Mannschaft, Spieltag/Saison im Header | hart kodiert in `foxfmContentScriptApp.ts` |

Auch die **Einfüge-Spaltenindizes** neuer Spalten sind hart kodiert (Profis 5, Angebote 5, Amateure 7, Mannschaft 15).

Konfigurierte XPaths liegen in den Tabellen `ofmFeatures`/`xPaths` (`IOfmFeatureXPaths` → `OfmFeatureXPathsIDb`). Nicht konfigurierte Namen erhalten den Default.

## 5. Sidepanel

- `usePageStatus` fragt den aktiven Tab per Ping (bei Tab-Wechsel, Ladeende und jede Sekunde).
- `OfmSidePanel` zeigt `StadiumSidePanel`, `TransferMarketProfessionalSidePanel` oder `DefaultSidePanel`.
- **Stadion:** Basispreis + Aufpreis je Block. Jede Änderung wird gespeichert und sofort in die Seite eingetragen; „Übertragen“ setzt alle erneut. Speichern auf OFM macht der Nutzer selbst.
- **Transfermarkt Profis:** dieselben Einstellungen wie auf der Settings-Seite, sofort gespeichert.
- **XPaths:** Eingabe per Hand oder Auswahl auf der Seite (`ElementPicker` → `XPathOfElement`).
- **Automatisches Öffnen:** Content Script sendet `/sidePanel/open`, `SidePanelOpener` öffnet Sidebar (Firefox) bzw. Side Panel (Chrome). Browser erlauben das nur als Folge einer Nutzeraktion.

Die Typen `/stadiumPage/*` werden auch für den Transfermarkt genutzt; die Ping-Antwort unterscheidet über `feature`.

## 6. Domäne: Stärke / AWP

- `StrengthLimit(value, wage, awps)`: AWP-Untergrenze **einer** Stärke. Lohn ≤ 0 wird durch `StrengthDefaultWage` (Stärke × 10) ersetzt.
- `StrengthLimits`: Sammlung, aufsteigend nach Stärke sortiert. `strengthLimit`, `nextStrengthLimit`, `strengthLimitByAwp`. `update`/`updateAll` validieren das Gesamtergebnis (AWPs müssen mit der Stärke steigen) und ändern bei Fehlern nichts.
- `StrengthLimitNotFound`: Nullobjekt (-1, AWP-Differenz 0).
- `StrengthLimitsSetting`: Defaults für Stärke 1–27; Storage-Key bleibt `foxfm2.strengthsLimits`.
- `IAwp`: `Awp`, `AwpByEpTp` (`round(2·ep·tp/(ep+tp))`). `IAwpPoints`: `AwpPoints`, `AwpPointsByEpTp`, `AwpPointsBySplittedString` (Zelle `"ep/tp"`).
- `StrengthLevel(limits, aktuelleStärke, awp)`; `missingAwpsToNextStrengthValue` ist negativ, solange AWPs fehlen. `StrengthLevels` verbindet Stärken und AWPs (gleiche Länge).
- `PlayerCategory(position, age, strength)` + `StrengthLevel` = `Player`; `PlayerCategories` und `Players` bilden Listen aus Tabellenspalten.

## 7. Messaging

| Weg | Typ (`name`) | Zweck |
|---|---|---|
| Content → Background, Port `indexedDb` (`chrome.runtime.connect`) | `/import/transfers` | Transfers importieren |
| | `/transfers/imported` | schon importiert? |
| | `/indexedDb/transferprices/averages` | Durchschnittspreise |
| | `/indexedDb/ofmFeatureXPaths` | XPaths eines Features |
| Content → Background, `runtime.sendMessage` | `/sidePanel/open` | Sidepanel öffnen |
| Sidepanel → Content, `tabs.sendMessage` | `/stadiumPage/ping`, `applyPrices`, `startPicking`, `cancelPicking` | Seite steuern |

Neue Port-Nachricht: Typ-Klasse in `Common/Messaging/`, Inhalt + Interface in `Common/DataModel/`, `case` in `MessagingBackgroundScript.connect()`, Client-Klasse im Content Script.

## 8. Transferimport und Preise

`MessagingImportTransfers` liest Saison/Spieltag aus dem OFM-Header, fragt per `MyNotification` den Nutzer und geht Spieltag für Spieltag rückwärts. Der Background lädt `transfer/spielerwechsel_export.php`, parst die zweite Tabelle und findet die Spalten über **lokalisierte Header-Texte**. Die Browsersprache muss daher zur OFM-Sprache passen.

`PlayerTransfersMessaging.averages()` leitet Positionen, Alter (max + 1) und Stärken (max + 1) aus der Ergebnistabelle ab und cached pro Anfrage. Schlüssel: `JSON.stringify(PlayerCategory)`.

## 9. IndexedDB (Dexie, DB „foxfm“, Schema v5)

Tabellen: `matchdays`, `gameServers`, `playerTransfers`, `importedTransfersOfMatchdays`, `ofmFeatures`, `xPaths`. Pro Entität `XxxIDb` (hält die id, liest lazy) und Sammlung `XxxsIDb`; Datenmodelle in `Common/DataModel/`.

Schemaänderung = neue `this.version(n)`. Die drei Gameserver werden nur beim **Neuanlegen** der DB eingetragen (`populate`); ein neuer Server braucht für Bestandsnutzer eine Migration.

## 10. Settings-Seite

`settings.tsx` baut `SettingsPageMenu` mit Sektionen (`id`/`label`/`content`): Stadion (nur Erklärung zum Sidepanel), Mannschaft, Transfermarkt Amateure/Profis/Angebote/Verkauf, Transferimport, AWPs, AWP-Import, Logging.

Muster: State je Checkbox, `StorageLocal` in `useState`, Laden in `useEffect`, Speichern in `handleSubmit`, Darstellung über `SettingsForm`.

## 11. Texte (i18n)

- `public/_locales/{de,en}/messages.json`, Keys nach Präfixblöcken, gleiche Reihenfolge in beiden Dateien.
- Zugriff über `Common/Ressource.ts` (`RessourceXxx extends Ressource("key")`); Platzhalter `value(substitution)` ↔ `$1`. Ausnahme: `FoxfmBackground` nutzt `new Ressource("key")` direkt.
- `UnitTests/Common/Locales.test.ts` prüft Keys, Verweise und Platzhalter und meldet ungenutzte Keys.

## 12. Logging

`Logger` (Applikations-Level + Level je Modul im Storage) und `EasyLogger(logger, RegisteredLoggingModule)`. Ein `EasyLogger` registriert sein Modul beim Erstellen. Reihenfolge: Off 0, Error 1, Info 2, Warn 3, Debug 4, All 99.

## 13. Build, Test, Release

- `npm run build-firefox` / `build-chrome`: Ausgabe in `dist/`, Paket als XPI/Zip. Firefox nutzt Manifest V2, Chrome V3.
- `npm test`: Jest + ts-jest (jsdom), `src/UnitTests/`. Vite führt keinen Typecheck aus.
- Release: Tag `v<version>` → `.github/workflows/release.yml` (Test, Upload zu AMO und Chrome Web Store). Details in `README.md`.

## 14. Checklisten

**Neue Einstellung:** Feld, Getter, `IXxxJson`, `fromJson`/`toJson` → Defaults an allen Verwendungsstellen → Checkbox (Settings-Seite, ggf. Sidepanel) → Ressource (de/en + Klasse) → Auswertung in der `…Table`-Klasse.

**Neue Spalte:** Einstellung → `table.addColumn(new HtmlTableColumn(header, zellen, index))` → Indizes der folgenden Spalten beachten.

**Neue OFM-Seite:** `IUrl`-Klasse in `Common/Urls` → `IExtendWebElement` → XPaths (möglichst konfigurierbar) → in `foxfmContentScriptApp.ts` eintragen. Mit Sidepanel zusätzlich: Bridge, `PageStatus`, Panel in `OfmSidePanel`, Verdrahtung in `sidepanel.tsx`.

## 15. Bekannte Altlasten und offene Punkte

Mögliche Fehler (aus dem Code abgeleitet, nicht im Browser getestet):
- `ImportedPlayerTransfers` nutzt im Background `DOMParser`. Den gibt es in Chromes Service Worker nicht, der Import dürfte dort scheitern.
- `ImportedPlayerTransfers.save()` wartet nicht auf die DB-Transaktion (kein `await`); „Import beendet“ kann zu früh erscheinen.
- `SettingsTransferMarketProfessionalImport` übergibt `<br />` als Text; React zeigt es wörtlich an.
- `MessagingContentScript` öffnet je Anfrage einen Port und schließt ihn nicht; bei Fehlern im Background bleibt das Promise offen.

Aufräumen:
- Toter Code: `DOMHelper`; ungenutzte Imports `LabelsOfCheckedCheckboxes`, `HtmlSelectValue`; Import-State in `SettingsTransferMarketProfessional`.
- `static`: `NumberHelper` (ersetzen durch `NumberFromString` u. a.), `DOMHelper`.
- Wrapper-Typen: u. a. `IMessagingPort`, `IMessagingMessageTypeDataModel`, `IPlayerTransfersMessaging`, `MessagingBackgroundScript`.
- `averages()` in `IPlayerTransfers`/`IPlayerTransfersMessaging` noch `Promise<{}>` statt `Record<string, number>`.
- `chrome.*` und `webextension-polyfill` (`browser.*`) gemischt.
- Messaging an mehreren Stellen (Port, `SidePanelOpener`, Bridges); Ziel: ein zentraler Einstieg.
- Manche Texte sind keine Ressourcen (z. B. `ofm.strengthlevel.importerror`).
