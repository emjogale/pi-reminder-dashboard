const { timeInMinutes } = require("./helpers/timeInMinutes");

function getTrafficLightStatus(reminders, events, now) {
  const minutes = now ? timeInMinutes(now) : null;
  const remindersWithPriorities = reminders.filter(
    (reminder) => reminder.priority && reminder.priority.trim() !== "",
  );

  const priorities = remindersWithPriorities.map((reminder) =>
    reminder.priority.trim().toLowerCase(),
  );

  const eventsWithTime = events ? events.filter((event) => event.time) : [];

  const timeDifferences = minutes
    ? eventsWithTime.map((event) => timeInMinutes(event.time) - minutes)
    : [];

  if (
    priorities.includes("high") ||
    timeDifferences.some((diff) => diff >= 0 && diff <= 60)
  ) {
    return "red";
  } else if (
    priorities.includes("med") ||
    timeDifferences.some((diff) => diff >= 0 && diff <= 480)
  ) {
    return "amber";
  }
  return "green";
}

module.exports = { getTrafficLightStatus };
