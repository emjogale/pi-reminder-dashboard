import { describe, expect, it } from "vitest";
import { getTrafficLightStatus } from "../trafficLight";

describe("getTrafficLightStatus", () => {
  it("returns green when there are no reminders", () => {
    expect(getTrafficLightStatus([])).toBe("green");
  });
});
