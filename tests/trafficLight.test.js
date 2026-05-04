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
  it("returns amber if there is a high priority reminder", () => {
    const reminders = [{ priority: "med" }];

    expect(getTrafficLightStatus(reminders)).toBe("amber");
  });
  it("returns red if there are high, med and low priority reminders", () => {
    const reminders = [
      { priority: "high" },
      { priority: "med" },
      { priority: "low" },
    ];

    expect(getTrafficLightStatus(reminders)).toBe("red");
  });
  it("handles priority values with capital letters", () => {
    const reminders = [{ priority: "High" }];

    expect(getTrafficLightStatus(reminders)).toBe("red");
  });
});
