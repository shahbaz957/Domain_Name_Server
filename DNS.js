const dgram = require("dgram");

const server = dgram.createSocket("udp4");

server.on("message", (msg, rinfo) => {
  console.log({ msg: msg, rinfo });
}); // Read as message event

server.bind(53, () => {console.log("Server is listening at port 53")});
