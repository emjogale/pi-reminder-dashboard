export function isOverdue(reminder) {
  if (!reminder.dueDate) return false;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const dueDate = new Date(reminder.dueDate);
  dueDate.setHours(0, 0, 0, 0);
  return dueDate < today;
}
