const http = require("http");

let count = 0;

http.createServer((req, res) => {
  count++;
  res.end("Visitor Count: " + count);
}).listen(4000);

