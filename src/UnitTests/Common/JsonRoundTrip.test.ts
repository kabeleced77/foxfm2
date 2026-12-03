import { ArrayInStorage } from "../../Common/ArrayInStorage";
import { StrengthsLimits } from "../../Common/StrengthsLimits";
import { StadiumPrices } from "../../Common/StadiumPrices";
import { StadiumEntryPrice } from "../../Common/StadiumEntryPrice";
import { StadiumEntryPrices } from "../../Common/StadiumEntryPrices";
import { StadiumOverallEntryPrices } from "../../Common/StadiumOverallEntryPrices";
import { GameKindLeague } from "../../Common/GameKind";
import { StadiumBlockName1 } from "../../Common/StadiumBlockName";
import { TeamTableSetting } from "../../Common/Settings/TeamTableSetting";
import { TransferMarketSellingDurationSettings } from "../../Common/Settings/TransferMarketSellingDurationSettings";
import { LogLevelInfo } from "../../Common/Logger/LogLevel";
import { RegisteredLoggingModule } from "../../Common/Logger/RegisteredLoggingModule";
import { RegisteredLoggingModules } from "../../Common/Logger/RegisteredLoggingModules";
import { HtmlId } from "../../Common/Toolkit/HtmlId";
import { Url } from "../../Common/Toolkit/Url";
import { XPathString } from "../../Common/Toolkit/XPathString";
import { IStrengthLimit, IStrengthLimitJson, StrengthLimit } from "../../Common/StrengthLimit";
import { IStrengthLimits, IStrengthLimitsJson, StrengthLimits } from "../../Common/StrengthLimits";

function expectJsonRoundTrip<TJson>(value: { toJson(): TJson; fromJson(json: TJson): { toJson(): TJson } }): void {
  const json = value.toJson();
  expect(value.fromJson(json).toJson()).toEqual(json);
}

test("Strength JSON round trips and keeps private-field keys", () => {
  const strength = new StrengthLimit(10, 20, 30);
  expect(strength.toJson()).toEqual({ valueOfStrength: 10, wageOfStrength: 20, awpsOfStrength: 30 });
  expectJsonRoundTrip(strength);

  const strengths = new StrengthLimits([strength]);
  expect(strengths.toJson()).toEqual({ strengthLimitsArray: [strength.toJson()] });
  expectJsonRoundTrip(strengths);
});

test("ArrayInStorage JSON round trips", () => {
  const value = new ArrayInStorage<IStrengthLimit, IStrengthLimitJson>([new StrengthLimit(1, 2, 3)]);
  expect(value.toJson()).toEqual({ arrayValue: [value.array()[0].toJson()] });
  expectJsonRoundTrip(value);
});

test("Stadium JSON round trips and keeps private-field keys", () => {
  const prices = new StadiumPrices({ League: 12 }, { "1": { League: 2 } }, {
    min: () => 1,
    max: () => 69,
    offsetMin: () => 0,
    offsetMax: () => 68,
  });
  expect(prices.toJson()).toEqual({ base: { League: 12 }, offsets: { "1": { League: 2 } } });
  expectJsonRoundTrip(prices);

  const league = new GameKindLeague();
  const entry = new StadiumEntryPrice(league, 15);
  expect(entry.toJson()).toEqual({ kind: { kindName: "League" }, entryPrice: 15 });
  expectJsonRoundTrip(entry);

  const entries = new StadiumEntryPrices(entry, entry, entry);
  expect(entries.toJson()).toEqual({
    priceLeague: entry.toJson(),
    priceFriendly: entry.toJson(),
    priceCup: entry.toJson(),
  });
  expectJsonRoundTrip(entries);

  const overall = new StadiumOverallEntryPrices(true, entries);
  expect(overall.toJson()).toEqual({ overallPricesActivated: true, overallPrices: entries.toJson() });
  expectJsonRoundTrip(overall);
});

test("GameKind and StadiumBlockName JSON keys stay fixed", () => {
  expect(new GameKindLeague().toJson()).toEqual({ kindName: "League" });
  expect(new StadiumBlockName1().toJson()).toEqual({ blockName: "1" });
});

test("Settings JSON round trips and keeps private-field keys", () => {
  const team = new TeamTableSetting(true, false, true);
  expect(team.toJson()).toEqual({ extendStrengthColumn: true, addAwpDiffColumn: false, addNextStrengthColumn: true });
  expectJsonRoundTrip(team);

  const duration = new TransferMarketSellingDurationSettings(true, 24);
  expect(duration.toJson()).toEqual({ changeDefaultSellingDurationActivated: true, defaultSellingDurationValue: 24 });
  expectJsonRoundTrip(duration);
});

test("Logger and toolkit JSON round trips", () => {
  const level = new LogLevelInfo();
  expect(level.toJson()).toEqual({ levelName: "Info", levelNumber: 2 });
  expectJsonRoundTrip(level);

  const module = new RegisteredLoggingModule("test", level);
  expect(module.toJson()).toEqual({ moduleName: "test", moduleLogLevel: level.toJson() });
  expectJsonRoundTrip(module);

  const modules = new RegisteredLoggingModules([module]);
  expect(modules.toJson()).toEqual({ loggingModules: [module.toJson()] });
  expectJsonRoundTrip(modules);

  expect(new HtmlId("id" as unknown as String).toJson()).toEqual({ idString: "id" });
  expect(new Url("https://example.test").toJson()).toEqual({ urlField: "https://example.test" });
  expect(new XPathString("//div" as unknown as String).toJson()).toEqual({ xPathStringValue: "//div" });
});

test("Url JSON uses urlField and accepts legacy urlString", () => {
  const url = new Url("https://example.test");

  expect(url.toJson()).toEqual({ urlField: "https://example.test" });
  expect(url.fromJson({ urlField: "https://canonical.test" }).url()).toBe("https://canonical.test");
  expect(url.fromJson({ urlString: "https://legacy.test" }).url()).toBe("https://legacy.test");
  expect(url.fromJson({
    urlField: "https://canonical.test",
    urlString: "https://legacy.test",
  }).url()).toBe("https://canonical.test");
});
