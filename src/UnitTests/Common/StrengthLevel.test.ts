import { StrengthLevel } from "../../Common/StrengthLevel";
import { StrengthLimits } from "../../Common/StrengthLimits";
import { StrengthsLimits } from "../../Common/StrengthsLimits";
import { IAwp } from "../../Common/Toolkit/Awp";

const limits = new StrengthsLimits([
  new StrengthLimits(1, 10, 0),
  new StrengthLimits(2, 20, 96),
  new StrengthLimits(3, 30, 293),
]);
const awp = (points: number) => ({ awpPoints: () => points }) as unknown as IAwp;

describe("StrengthLevel", () => {
  it("calculates actual and next strength and the missing awps", () => {
    const level = new StrengthLevel(limits, 1, awp(100));
    expect(level.actualStrengthValue()).toBe(2);
    expect(level.nextStrengthValue()).toBe(3);
    expect(level.missingAwpsToNextStrengthValue()).toBe(-193);
  });

  it("handles the highest strength without special cases", () => {
    const level = new StrengthLevel(limits, 3, awp(500));
    expect(level.actualStrengthValue()).toBe(3);
    expect(level.nextStrengthValue()).toBe(-1);
    expect(level.missingAwpsToNextStrengthValue()).toBe(0);
  });

  it("handles awps exactly on the limit of the highest strength", () => {
    const level = new StrengthLevel(limits, 3, awp(293));
    expect(level.actualStrengthValue()).toBe(3);
    expect(level.missingAwpsToNextStrengthValue()).toBe(0);
  });
});
