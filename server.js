const http = require("http");
const fs = require("fs");
const path = require("path");

const server = http.createServer((req, res) => {
  let filePath = "./index.html";
  let contentType = "text/html";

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
