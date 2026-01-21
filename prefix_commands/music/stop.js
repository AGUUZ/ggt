module.exports = {
  name: "stop",
  description: "Stop playing music (prefix)",
  async execute(message, args, client) {
    if (!message.member?.voice?.channel) {
      return message.reply({ content: "You must join a voice channel before using this command." });
    }

    try {
      const { EmbedBuilder } = require("discord.js");
      const queue = await client.distube.getQueue(message);

      await client.distube.stop(message);

      if (queue && queue.voice) {
        queue.voice.leave();
      }

      const embed = new EmbedBuilder().setColor(0x00aeef).setDescription("⏹ Stop playing music.");
      await message.reply({ embeds: [embed] });
    } catch (error) {
      console.error("Prefix Stop Error:", error);
      const { EmbedBuilder } = require("discord.js");
      const err = new EmbedBuilder().setColor(0xff0000).setDescription("❌ There was an error stopping the music.");
      return message.reply({ embeds: [err] });
    }
  },
};
