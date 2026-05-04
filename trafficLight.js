export function getTrafficLightStatus(reminders) {
  const priorities = reminders.map((reminder) =>
    reminder.priority.trim().toLowerCase(),
  );
  console.log("priorities are", priorities);
  if (priorities.includes("high")) {
    return "red";
  } else if (priorities.includes("med")) {
    return "amber";
  }
  return "green";
}
