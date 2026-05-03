import { describe, expect, it } from "vitest";
import { getTrafficLightStatus } from "../trafficLight";

describe("getTrafficLightStatus", () => {
  it("returns green when there are no reminders", () => {
    expect(getTrafficLightStatus([])).toBe("green");
  });
  it("returns red if there is a high priority reminder", () => {
    const reminders = [{ priority: "high" }];

    expect(getTrafficLightStatus(reminders)).toBe("red");
  });
});
