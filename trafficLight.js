export function getTrafficLightStatus(reminders) {
  const hasHighPriorityReminder = reminders.some(
    (reminder) => reminder.priority === "high",
  );
  if (hasHighPriorityReminder) {
    return "red";
  }
  return "green";
}
