export function isOverdue(reminder) {
  if (!reminder.dueDate) return false;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const dueDate = new Date(reminder.dueDate);
  dueDate.setHours(0, 0, 0, 0);
  return dueDate < today;
}

export function sortReminders(reminders) {
  let sortedReminders = [...reminders].sort((x, y) => {
    return isOverdue(x) === isOverdue(y) ? 0 : isOverdue(x) ? -1 : 1;
  });
  return sortedReminders;
}

export function filterReminders(reminders, categoryToShow, priorityToShow) {
  let remindersToShow = reminders;
  if (categoryToShow !== "All") {
    remindersToShow = remindersToShow.filter(
      (reminder) => reminder.category === categoryToShow,
    );
  }
  if (priorityToShow !== "All") {
    remindersToShow = remindersToShow.filter(
      (reminder) => reminder.priority === priorityToShow,
    );
  }
  return remindersToShow;
}
