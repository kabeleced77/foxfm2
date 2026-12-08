import { DistinctValues } from "../../../Common/Toolkit/DistinctValues";
import { MaxOfValues } from "../../../Common/Toolkit/MaxOfValues";
import { MinOfValues } from "../../../Common/Toolkit/MinOfValues";
import { Values } from "../../../Common/Toolkit/Values";

test("DistinctValues removes duplicates and keeps the order", () => {
  expect(new DistinctValues(new Values(["TW", "ST", "TW", "LV", "ST"])).values()).toEqual(["TW", "ST", "LV"]);
});

test("MinOfValues and MaxOfValues", () => {
  const values = new Values([17, 19, 18]);
  expect(new MinOfValues(values).value()).toBe(17);
  expect(new MaxOfValues(values).value()).toBe(19);
});

test("MinOfValues and MaxOfValues are 0 without values", () => {
  expect(new MinOfValues(new Values<number>([])).value()).toBe(0);
  expect(new MaxOfValues(new Values<number>([])).value()).toBe(0);
});
