const dgram = require("dgram");
const dnsPacket = require("dns-packet");
const server = dgram.createSocket("udp4");
const db = {
  "shahbaz.surge.sh": {
    type: "A",
    data: "1.2.3.4",
  },
  "blog.shahbaz.com": {
    type: "CNAME",
    data: "shahbaz.com",
  },
};

server.on("message", (msg, rinfo) => {
  const incomingMsg = dnsPacket.decode(msg);
  const ipFromDb = db[incomingMsg.questions[0].name];
  const ans = dnsPacket.encode({
    type: "response",
    id: incomingMsg.id,
    flags: dnsPacket.AUTHORITATIVE_ANSWER,
    questions: incomingMsg.questions,
    answers: [
      {
        type: ipFromDb.type,
        class: "IN",
        name: incomingMsg.questions[0].name, // the original domain name whose masking is demanded
        data: ipFromDb.data,
      },
    ],
  });
  server.send(ans , rinfo.address , rinfo.port);
});

server.bind(6363, () => {
  console.log("Server is Listening at Port 53");
});
