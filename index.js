const http = require("http");

const port = process.env.PORT || 3000;

http
  .createServer((_req, res) => {
    res.end("node-empty-deps — plain Node, no framework deps\n");
  })
  .listen(port, () => console.log(`listening on ${port}`));
