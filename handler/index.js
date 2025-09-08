require("dotenv").config();
const { glob } = require("glob");
const path = require("path");
//const mongoose = require("mongoose");

module.exports = async (client) => {
  // Slash Commands
  const slashCommands = await glob(`${process.cwd()}/commands/**/*.js`);
  const arrayOfSlashCommands = [];

  slashCommands.forEach((value) => {
    const filePath = path.resolve(value);
    const file = require(filePath);
    const directory = path.basename(path.dirname(filePath));

    if (!file?.name) return;
    const properties = { directory, ...file };
    client.slashCommands.set(file.name, properties);

    if (["MESSAGE", "USER"].includes(file.type)) delete file.description;
    arrayOfSlashCommands.push(file);
  });

  // Events
  const eventFiles = await glob(`${process.cwd()}/events/*.js`);
  eventFiles.forEach((value) => {
    const filePath = path.resolve(value);
    const event = require(filePath);
    if (typeof event === "function") event(client);
  });

  // Slash Commands Register
  client.once("clientReady", async () => {
    // Register for a single guild
    await client.guilds.cache.get("825741743235268639")?.commands.set(arrayOfSlashCommands);
    // Register for all the guilds the bot is in
    // await client.application.commands.set(arrayOfSlashCommands);

    console.log(`[SlashCommandSystem] Registered ${client.slashCommands.size} slash commands`);
  });

  // mongoose
  // const mongooseConnectionString = process.env.mongooseConnectionString;
  // if (!mongooseConnectionString) return;

  // mongoose.connect(mongooseConnectionString).then(() => console.log("Connected to mongodb"));
};
