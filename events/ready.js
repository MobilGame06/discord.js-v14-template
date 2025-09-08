const client = require("../index");

client.on("clientReady", () => {
  console.log(`${client.user.tag} is up and ready to go!`);
});
