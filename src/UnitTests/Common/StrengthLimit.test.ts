import { StrengthLimit } from "../../Common/StrengthLimit";
import { StrengthLimitNotFound } from "../../Common/StrengthLimitNotFound";

describe("StrengthLimit", () => {
  it("keeps a positive wage", () => {
    expect(new StrengthLimit(5, 1234, 905).wage()).toBe(1234);
  });

  it.each([0, -1, NaN])("replaces wage %p by the default wage (strength * 10)", (wage) => {
    expect(new StrengthLimit(5, wage, 905).wage()).toBe(50);
  });

  it("normalizes a stored wage of -1 when created from json", () => {
    const limits = new StrengthLimitNotFound().fromJson({
      valueOfStrength: 28,
      wageOfStrength: -1,
      awpsOfStrength: 22000,
    });
    expect(limits.wage()).toBe(280);
  });

  it("calculates the difference between awps and its own limit", () => {
    expect(new StrengthLimit(3, 30, 293).awpDifference(100)).toBe(-193);
  });

  it("round-trips through json", () => {
    const limits = new StrengthLimit(3, 30, 293);
    expect(limits.fromJson(limits.toJson()).toJson()).toEqual(limits.toJson());
  });
});

describe("StrengthLimitNotFound", () => {
  const notFound = new StrengthLimitNotFound();

  it("has -1 values", () => {
    expect([notFound.value(), notFound.wage(), notFound.awpPoints()]).toEqual([-1, -1, -1]);
  });

  it("has no awp difference", () => {
    expect(notFound.awpDifference(12345)).toBe(0);
  });
});
