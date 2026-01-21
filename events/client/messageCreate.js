module.exports = {
  name: "messageCreate",
  async execute(message, client) {
    try {
      console.log("messageCreate ->", message.author?.tag, "|", message.content);
    } catch (e) {
      console.log("messageCreate -> could not log message");
    }
    // exclude @here dan @everyone
    if (message.content.includes("@here") || message.content.includes("@everyone")) return false;

    // bot got mentioned
    if (message.mentions.has(client.user?.id)) {
      const { EmbedBuilder } = require("discord.js");
      const embed = new EmbedBuilder()
        .setColor(0x00aeef)
        .setDescription("Hello 😊 I support slash (/) commands. \nSo maybe you can start with `/help`");
      message.channel.send({ embeds: [embed] });
    }

    // message content
    const sip = ["oke", "ok", "og", "oge", "okay"];

    if (sip.includes(message.content.toLowerCase())) {
      const { EmbedBuilder } = require("discord.js");
      const embed = new EmbedBuilder().setColor(0x00aeef).setDescription("Sip 👍");
      message.channel.send({ embeds: [embed] });
    }

    // Prefix command handling
    try {
      const config = require("../../config.json");
      const prefix = config.prefix || "!";

      if (!message.content.startsWith(prefix)) {
        // not a prefix command
        return;
      }
      if (message.author.bot) return;

      const args = message.content.slice(prefix.length).trim().split(/ +/);
      const commandName = args.shift().toLowerCase();
      const command = client.prefixCommands.get(commandName);
      console.log("prefix ->", commandName, "found:", Boolean(command));
      if (!command) return;

      try {
        await command.execute(message, args, client);
      } catch (err) {
        console.error("Error executing prefix command:", commandName, err);
      }
    } catch (err) {
      console.error("messageCreate handler error:", err);
    }
  },
};
