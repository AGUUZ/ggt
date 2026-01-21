const { EmbedBuilder } = require("discord.js");

module.exports = {
  name: "ping",
  description: "Show bot ping (prefix)",
  async execute(message, args, client) {
    try {
      const embed = new EmbedBuilder()
        .setColor(0x38761d)
        .setTimestamp()
        .setTitle("🏓 ╎ Pong!")
        .setDescription(
          `🏠 ╎ Websocket Latency: ${client.ws.ping}ms\n🤖 ╎ Bot Latency: ${Date.now() - message.createdTimestamp}ms`
        );

      await message.reply({ embeds: [embed] });
    } catch (error) {
      console.error("Prefix Ping Error:", error);
      return message.reply({ content: "There was an error running ping." });
    }
  },
};
