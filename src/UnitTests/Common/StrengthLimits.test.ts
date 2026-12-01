import { StrengthLimits } from "../../Common/StrengthLimits";
import { StrengthLimitsNotFound } from "../../Common/StrengthLimitsNotFound";

describe("StrengthLimits", () => {
  it("keeps a positive wage", () => {
    expect(new StrengthLimits(5, 1234, 905).wage()).toBe(1234);
  });

  it.each([0, -1, NaN])("replaces wage %p by the default wage (strength * 10)", (wage) => {
    expect(new StrengthLimits(5, wage, 905).wage()).toBe(50);
  });

  it("normalizes a stored wage of -1 when created from json", () => {
    const limits = new StrengthLimitsNotFound().fromJson({
      valueOfStrength: 28,
      wageOfStrength: -1,
      awpsOfStrength: 22000,
    });
    expect(limits.wage()).toBe(280);
  });

  it("calculates the difference between awps and its own limit", () => {
    expect(new StrengthLimits(3, 30, 293).awpDifference(100)).toBe(-193);
  });

  it("round-trips through json", () => {
    const limits = new StrengthLimits(3, 30, 293);
    expect(limits.fromJson(limits.toJson()).toJson()).toEqual(limits.toJson());
  });
});

describe("StrengthLimitsNotFound", () => {
  const notFound = new StrengthLimitsNotFound();

  it("has -1 values", () => {
    expect([notFound.value(), notFound.wage(), notFound.awpPoints()]).toEqual([-1, -1, -1]);
  });

  it("has no awp difference", () => {
    expect(notFound.awpDifference(12345)).toBe(0);
  });
});
