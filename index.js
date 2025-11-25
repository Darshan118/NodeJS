const http = require("http");
const fs = require("fs");
const url = require("url");


const app = http.createServer((req, res) => {
  const log = `${Date.now()} : New request received on URL Endpoint - ${
    req.url
  }\n`;
  if (req.url === "/favicon.ico") {
    return res.end();
  }

  const myUrl = url.parse(req.url,true);
  console.log(myUrl);

  fs.appendFile("logs.txt", log, () => {
    switch (myUrl.pathname) {
      case "/":
        res.end("Welcome to the Home Page");
        break;
      case "/about":
        const userName = myUrl.query.name;
        res.end(`Welcome to the About Page, ${userName}!!`);
        break;
      default:
        res.end("404 Page Not Found");
    }
  });
});

app.listen(3001, () => {
  console.log("Server is listening on port 3001");
});
