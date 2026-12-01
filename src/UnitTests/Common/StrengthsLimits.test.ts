import { StrengthLimits } from "../../Common/StrengthLimits";
import { StrengthsLimits } from "../../Common/StrengthsLimits";

const limits = () =>
  new StrengthsLimits([
    new StrengthLimits(1, 10, 0),
    new StrengthLimits(2, 20, 96),
    new StrengthLimits(3, 30, 293),
  ]);

describe("StrengthsLimits", () => {
  describe("strengthLimits", () => {
    it("returns the limits belonging to the strength", () => {
      const found = limits().strengthLimits(2);
      expect([found.value(), found.wage(), found.awpPoints()]).toEqual([2, 20, 96]);
    });

    it("returns NotFound for an unknown strength", () => {
      expect(limits().strengthLimits(4).value()).toBe(-1);
    });
  });

  describe("strengthLimitsByAwp", () => {
    it("includes the lower border", () => {
      expect(limits().strengthLimitsByAwp(96).value()).toBe(2);
      expect(limits().strengthLimitsByAwp(95).value()).toBe(1);
    });

    it("returns the highest strength when the awps reach its limit", () => {
      expect(limits().strengthLimitsByAwp(293).value()).toBe(3);
    });

    it("returns the highest strength for awps far above its limit", () => {
      expect(limits().strengthLimitsByAwp(999999).value()).toBe(3);
    });

    it("has no fixed maximum: a new strength becomes the highest", () => {
      const l = limits();
      l.update(new StrengthLimits(4, 0, 542));
      expect(l.strengthLimitsByAwp(999999).value()).toBe(4);
    });

    it("returns the lowest strength below the lowest limit", () => {
      const l = new StrengthsLimits([new StrengthLimits(1, 10, 50), new StrengthLimits(2, 20, 96)]);
      expect(l.strengthLimitsByAwp(10).value()).toBe(1);
    });

    it("returns NotFound if there are no limits at all", () => {
      expect(new StrengthsLimits([]).strengthLimitsByAwp(100).value()).toBe(-1);
    });
  });

  describe("nextStrengthLimits", () => {
    it("returns the next higher strength", () => {
      expect(limits().nextStrengthLimits(1).value()).toBe(2);
    });

    it("returns NotFound for the highest strength", () => {
      expect(limits().nextStrengthLimits(3).value()).toBe(-1);
    });

    it("skips gaps", () => {
      const l = new StrengthsLimits([new StrengthLimits(1, 10, 0), new StrengthLimits(5, 50, 500)]);
      expect(l.nextStrengthLimits(1).value()).toBe(5);
    });
  });

  describe("update / updateAll", () => {
    it("replaces limits of an existing strength", () => {
      const l = limits();
      l.update(new StrengthLimits(2, 25, 100));
      expect(l.strengthLimits(2).awpPoints()).toBe(100);
      expect(l.strengthsLimits().length).toBe(3);
    });

    it("sorts by strength regardless of insertion order", () => {
      const l = limits();
      l.updateAll([new StrengthLimits(5, 0, 900), new StrengthLimits(4, 0, 500)]);
      expect(l.strengthsLimits().map((s) => s.value())).toEqual([1, 2, 3, 4, 5]);
    });

    it("validates the result as a whole, not each limit on its own", () => {
      const l = limits();
      // strength 2 moves above the current limit of strength 3, strength 3 follows in the same call
      l.updateAll([new StrengthLimits(2, 20, 400), new StrengthLimits(3, 30, 500)]);
      expect(l.strengthLimits(3).awpPoints()).toBe(500);
    });

    it("rejects awps that do not rise with the strength and changes nothing", () => {
      const l = limits();
      expect(() => l.updateAll([new StrengthLimits(2, 20, 400)])).toThrow(/must be greater/);
      expect(l.strengthLimits(2).awpPoints()).toBe(96);
    });

    it.each([0, -3, 1.5])("rejects the invalid strength %p", (strength) => {
      const l = limits();
      expect(() => l.update(new StrengthLimits(strength, 10, 9999))).toThrow(/Invalid strength/);
    });

    it("rejects negative awps", () => {
      expect(() => limits().update(new StrengthLimits(1, 10, -5))).toThrow(/Invalid AWPs/);
    });
  });

  describe("json", () => {
    it("writes sorted by strength and round-trips", () => {
      const l = limits();
      l.updateAll([new StrengthLimits(5, 50, 900), new StrengthLimits(4, 40, 500)]);
      const json = l.toJson();
      expect(json.strengthLimitsArray.map((s) => s.valueOfStrength)).toEqual([1, 2, 3, 4, 5]);
      expect(new StrengthsLimits([]).fromJson(json).toJson()).toEqual(json);
    });

    it("can be created from json even if the instance is empty", () => {
      const restored = new StrengthsLimits([]).fromJson(limits().toJson());
      expect(restored.strengthsLimits().length).toBe(3);
    });

    it("does not throw on stored data that is out of order or has legacy wages", () => {
      const restored = new StrengthsLimits([]).fromJson({
        strengthLimitsArray: [
          { valueOfStrength: 3, wageOfStrength: -1, awpsOfStrength: 293 },
          { valueOfStrength: 1, wageOfStrength: 111, awpsOfStrength: 0 },
        ],
      });
      expect(restored.strengthsLimits().map((s) => s.value())).toEqual([1, 3]);
      expect(restored.strengthLimits(3).wage()).toBe(30);
    });
  });

  describe("order invariant", () => {
    it("keeps ascending order when a strength is inserted between existing ones", () => {
      const l = new StrengthsLimits([new StrengthLimits(1, 10, 0), new StrengthLimits(5, 50, 500)]);
      l.update(new StrengthLimits(3, 30, 200));
      expect(l.strengthsLimits().map((s) => s.value())).toEqual([1, 3, 5]);
      expect(l.strengthLimitsByAwp(250).value()).toBe(3);
      expect(l.nextStrengthLimits(3).value()).toBe(5);
    });

    it("evaluates unsorted stored data correctly", () => {
      const restored = new StrengthsLimits([]).fromJson({
        strengthLimitsArray: [
          { valueOfStrength: 3, wageOfStrength: 30, awpsOfStrength: 293 },
          { valueOfStrength: 1, wageOfStrength: 10, awpsOfStrength: 0 },
          { valueOfStrength: 2, wageOfStrength: 20, awpsOfStrength: 96 },
        ],
      });
      expect(restored.strengthLimitsByAwp(100).value()).toBe(2);
      expect(restored.strengthLimitsByAwp(999999).value()).toBe(3);
      expect(restored.nextStrengthLimits(1).value()).toBe(2);
    });

    it("does not change the order if an update is rejected", () => {
      const l = limits();
      expect(() => l.update(new StrengthLimits(0, 0, 1))).toThrow();
      expect(l.strengthsLimits().map((s) => s.value())).toEqual([1, 2, 3]);
    });
  });
});
