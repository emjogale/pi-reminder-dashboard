const http = require("http");
const fs = require("fs");
const path = require("path");
const { getTrafficLightStatus } = require("./trafficLightNode.js");

const server = http.createServer((req, res) => {
  console.log("URL:", req.url, "METHOD:", req.method);
  let filePath = "./index.html";
  let contentType = "text/html";

  if (req.url === "/api/reminders" && req.method === "GET") {
    fs.readFile("./reminders.json", (err, data) => {
      if (err) {
        res.writeHead(500);
        res.end("Error reading reminders");
        return;
      }
      let reminders;
      try {
        reminders = JSON.parse(data);
      } catch (error) {
        res.writeHead(400);
        res.end("Invalid JSON");
        return;
      }
      res.writeHead(200, {
        "Content-Type": "application/json",
        "Cache-Control": "no-store",
      });
      res.end(JSON.stringify(reminders));
    });
    return;
  }

  if (req.url === "/api/reminders" && req.method === "POST") {
    let body = "";

    req.on("data", (chunk) => {
      body += chunk.toString();
    });

    req.on("end", () => {
      console.log("Raw body:", body);
      let newReminder;
      try {
        newReminder = JSON.parse(body);
      } catch (error) {
        res.writeHead(500);
        res.end("Invalid JSON");
        return;
      }

      fs.readFile("./reminders.json", (err, data) => {
        if (err) {
          res.writeHead(500);
          res.end("Error reading reminders");
          return;
        }
        let reminders;
        try {
          reminders = JSON.parse(data);
        } catch (error) {
          res.writeHead(500);
          res.end("Invalid JSON");
          return;
        }
        if (!Array.isArray(reminders)) {
          res.writeHead(500);
          res.end("Reminders data is not an array");
          return;
        }
        reminders.push(newReminder);

        fs.writeFile(
          "./reminders.json",
          JSON.stringify(reminders, null, 2),
          (err) => {
            if (err) {
              res.writeHead(500);
              res.end("Error writing reminders");
              return;
            }
            res.writeHead(200);
            res.end("Reminder saved");
          },
        );
      });
    });
    return;
  }

  if (req.url.startsWith("/api/reminders/") && req.method === "DELETE") {
    const parts = req.url.split("/");
    const id = Number(parts[parts.length - 1]);
    if (isNaN(id)) {
      res.writeHead(400);
      res.end("Invalid reminder id");
      return;
    }
    fs.readFile("./reminders.json", (err, data) => {
      if (err) {
        res.writeHead(500);
        res.end("Error reading reminders");
        return;
      }
      let reminders;
      try {
        reminders = JSON.parse(data);
      } catch (error) {
        res.writeHead(500);
        res.end("Invalid JSON");
        return;
      }

      const updatedReminders = reminders.filter(
        (reminder) => Number(reminder.id) !== id,
      );

      fs.writeFile(
        "./reminders.json",
        JSON.stringify(updatedReminders, null, 2),
        (err) => {
          if (err) {
            res.writeHead(500);
            res.end("Error writing reminders");
            return;
          }
          res.writeHead(200);
          res.end("Reminder deleted");
        },
      );
    });
    return;
  }
  if (req.url.startsWith("/api/reminders/") && req.method === "PATCH") {
    const parts = req.url.split("/");
    const id = Number(parts[parts.length - 1]);
    if (isNaN(id)) {
      res.writeHead(400);
      res.end("Invalid reminder id");
      return;
    }
    fs.readFile("./reminders.json", (err, data) => {
      if (err) {
        res.writeHead(500);
        res.end("Error reading reminders");
        return;
      }
      let reminders;
      try {
        reminders = JSON.parse(data);
      } catch (error) {
        res.writeHead(500);
        res.end("Invalid JSON");
        return;
      }

      const reminderToUpdate = reminders.find(
        (reminder) => Number(reminder.id) === id,
      );

      if (!reminderToUpdate) {
        res.writeHead(404);
        res.end("Reminder not found");
        return;
      }

      const updatedReminder = {
        ...reminderToUpdate,
        done: !reminderToUpdate.done,
      };

      const updatedReminders = reminders.map((reminder) =>
        Number(reminder.id) === id ? updatedReminder : reminder,
      );

      fs.writeFile(
        "./reminders.json",
        JSON.stringify(updatedReminders, null, 2),
        (err) => {
          if (err) {
            res.writeHead(500);
            res.end("Error writing reminders");
            return;
          }
          res.writeHead(200);
          res.end("Reminder updated");
        },
      );
    });
    return;
  }

  if (req.url === "/api/events" && req.method === "GET") {
    fs.readFile("./events.json", (err, data) => {
      if (err) {
        res.writeHead(500);
        res.end("Error reading events");
        return;
      }
      let events;
      try {
        events = JSON.parse(data);
      } catch (error) {
        res.writeHead(400);
        res.end("Invalid JSON");
        return;
      }
      res.writeHead(200, {
        "Content-Type": "application/json",
        "Cache-Control": "no-store",
      });
      res.end(JSON.stringify(events));
    });
    return;
  }

  if (req.url === "/api/status" && req.method === "GET") {
    fs.readFile("./reminders.json", (err, data) => {
      if (err) {
        res.writeHead(500);
        res.end("Error reading reminders");
        return;
      }
      let reminders;
      try {
        reminders = JSON.parse(data);
      } catch (error) {
        res.writeHead(400);
        res.end("Invalid JSON");
        return;
      }
      fs.readFile("./events.json", (err, data) => {
        if (err) {
          res.writeHead(500);
          res.end("Error reading events");
          return;
        }
        let events;
        try {
          events = JSON.parse(data);
        } catch (error) {
          res.writeHead(400);
          res.end("Invalid JSON");
          return;
        }
        const now = new Date().toLocaleTimeString("en-GB", {
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        });
        const status = getTrafficLightStatus(reminders, events, now);
        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ status }));
      });
    });
    return;
  }

  if (req.url === "/style.css") {
    filePath = "./style.css";
    contentType = "text/css";
  } else if (req.url === "/scripts/script.js") {
    filePath = "./scripts/script.js";
    contentType = "text/javascript";
  } else if (req.url === "/scripts/trafficLight.js") {
    filePath = "./scripts/trafficLight.js";
    contentType = "text/javascript";
  } else if (req.url === "/scripts/weather.js") {
    filePath = "./scripts/weather.js";
    contentType = "text/javascript";
  } else if (req.url === "/scripts/reminders.js") {
    filePath = "./scripts/reminders.js";
    contentType = "text/javascript";
  } else if (req.url.startsWith("/helpers/")) {
    filePath = "." + req.url;
    contentType = "text/javascript";
  } else if (req.url === "/reminders.json") {
    filePath = "./reminders.json";
    contentType = "application/json";
  } else if (req.url !== "/") {
    res.writeHead(404);
    res.end("Not found");
    return;
  }

  fs.readFile(path.join(__dirname, filePath), (err, data) => {
    if (err) {
      res.writeHead(500);
      res.end("Error loading file");
      return;
    }

    res.writeHead(200, { "Content-Type": contentType });
    res.end(data);
  });
});
server.listen(3000, "0.0.0.0", () => {
  console.log("Server running on http://0.0.0.0:3000");
});
