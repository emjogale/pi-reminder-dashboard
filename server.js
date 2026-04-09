const http = require("http");
const fs = require("fs");
const path = require("path");

const server = http.createServer((req, res) => {
  let filePath = "./index.html";
  let contentType = "text/html";

  if (req.url === "/api/reminders" && req.method === "GET") {
    fs.readFile("./reminders.json", (err, data) => {
      if (err) {
        res.writeHead(500);
        res.end("Error reading reminders");
        return;
      }
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(data);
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
      const newReminder = JSON.parse(body);

      fs.readFile("./reminders.json", (err, data) => {
        const reminders = JSON.parse(data);

        reminders.push(newReminder);

        fs.writeFile(
          "./reminders.json",
          JSON.stringify(reminders, null, 2),
          (err) => {
            if (err) {
              res.writeHead(500);
              res.end("Error reading reminders");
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

  if (req.url === "/style.css") {
    filePath = "./style.css";
    contentType = "text/css";
  } else if (req.url === "/script.js") {
    filePath = "./script.js";
    contentType = "text/javascript";
  } else if (req.url === "/script2.js") {
    filePath = "./script2.js";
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
server.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
