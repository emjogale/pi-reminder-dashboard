import { describe, expect, it } from "vitest";
import { isOverdue, sortReminders } from "../scripts/reminders";

describe("isOverdue", () => {
  it("returns false when there is no dueDate", () => {
    const reminder = { dueDate: "" };
    expect(isOverdue(reminder)).toBe(false);
  });

  it("returns true when the dueDate is yesterday", () => {
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const reminder = { dueDate: yesterday };

    expect(isOverdue(reminder)).toBe(true);
  });

  it("returns false when the dueDate is today", () => {
    const today = new Date();
    const reminder = { dueDate: today };

    expect(isOverdue(reminder)).toBe(false);
  });

  it("returns false when the dueDate is tomorrow", () => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const reminder = { dueDate: tomorrow };

    expect(isOverdue(reminder)).toBe(false);
  });
});

describe("sortReminders", () => {
  it("sorts overdue reminders before non-overdue reminders", () => {
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const reminders = [
      { text: "Today", dueDate: new Date() },
      { text: "Yesterday", dueDate: yesterday },
    ];
    const sorted = sortReminders(reminders);

    expect(sorted[0].text).toBe("Yesterday");
  });
});

