/* I put this file in to try and debug why time wasn't showing on old Galaxy tablet */
function twoDigits(num) {
  if (num < 10) {
    return "0" + num;
  }
  return String(num);
}

function updateTime() {
  var now = new Date();

  var weekdays = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ];

  var months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  var day = now.getDate();
  var weekday = weekdays[now.getDay()];
  var month = months[now.getMonth()];
  var year = now.getFullYear();
  var hours = twoDigits(now.getHours());
  var minutes = twoDigits(now.getMinutes());
  var seconds = twoDigits(now.getSeconds());

  document.getElementById("date").innerHTML =
    weekday + " " + day + " " + month + " " + year;
  document.getElementById("time").innerHTML =
    hours + ":" + minutes + ":" + seconds;
}

updateTime();
setInterval(updateTime, 1000);
