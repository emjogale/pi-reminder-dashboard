export function getTrafficLightStatus(reminders) {
  const priorities = reminders.map((reminder) =>
    reminder.priority.toLowerCase(),
  );
  console.log("priorities are", priorities);
  if (priorities.includes("high")) {
    return "red";
  } else if (priorities.includes("medium")) {
    return "amber";
  }
  return "green";
}
