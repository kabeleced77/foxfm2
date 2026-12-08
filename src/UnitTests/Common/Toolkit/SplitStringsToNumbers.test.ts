import { SplitStringsToNumbers } from "../../../Common/Toolkit/SplitStrings";
import { IValues } from "../../../Common/Toolkit/Values";

test("Values are split again on every access, i.e. changed strings are used", () => {
  let strings = ["296 / 423", "286 / 440"];
  const mockStrings: IValues<string> = { values: () => strings };
  const sut = new SplitStringsToNumbers(mockStrings, "/", ",");

  expect(sut.firstValues().values()).toEqual([296, 286]);
  expect(sut.secondValues().values()).toEqual([423, 440]);

  // new search result with the same number of rows
  strings = ["100 / 200", "300 / 400"];
  expect(sut.firstValues().values()).toEqual([100, 300]);
  expect(sut.secondValues().values()).toEqual([200, 400]);

  // new search result with less rows
  strings = ["5 / 6"];
  expect(sut.firstValues().values()).toEqual([5]);
  expect(sut.secondValues().values()).toEqual([6]);
});
