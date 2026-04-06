/*  document.getElementById('time').textContent = 'HELLO FROM JS LAND';
	console.log('script is running'); */

function updateTime() {
  const now = new Date();

  document.getElementById("date").textContent = now.toLocaleDateString(
    "en-GB",
    {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    },
  );
  document.getElementById("time").textContent = now.toLocaleString("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
}

async function loadReminders() {
  const response = await fetch("/reminders.json");
  const reminders = await response.json();

  const list = document.getElementById("reminders-list");
  list.innerHTML = "";

  reminders.forEach((reminder) => {
    const li = document.createElement("li");

    const text = document.createElement("span");
    text.textContent = reminder.text;

    const priority = document.createElement("span");
    priority.textContent = reminder.priority;

    li.appendChild(text);
    li.append(priority);

    list.appendChild(li);
  });
}
updateTime();
setInterval(updateTime, 1000);
loadReminders();
