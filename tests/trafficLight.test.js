import { describe, expect, it } from "vitest";
import { getTrafficLightStatus } from "../scripts/trafficLight";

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

  it("returns green if no reminders or events", () => {
    const reminders = [];
    const events = [];

    expect(getTrafficLightStatus(reminders, events)).toBe("green");
  });

  it("handles reminders with missing priority safely", () => {
    const reminders = [{}];
    const events = [];

    expect(getTrafficLightStatus(reminders, events)).toBe("green");
  });

  it("returns amber if an event is coming up soon", () => {
    const events = [{ time: "19:00" }, { time: "21:00" }];
    const reminders = [];
    const now = "13:00";
    expect(getTrafficLightStatus(reminders, events, now)).toBe("amber");
  });
});
