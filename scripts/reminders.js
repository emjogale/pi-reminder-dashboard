export function isOverdue(reminder) {
  if (!reminder.dueDate) return false;
  const today = new Date();
  const dueDate = new Date(reminder.dueDate);

  return dueDate.toDateString() < today.toDateString();
}
