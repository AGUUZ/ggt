module.exports = {
  name: "skip",
  description: "Skip current song (prefix)",
  async execute(message, args, client) {
    if (!message.member?.voice?.channel) {
      return message.reply({ content: "You must join a voice channel before using this command." });
    }

    try {
      const { EmbedBuilder } = require("discord.js");
      const song = await client.distube.skip(message);

      if (!song) {
        const embed = new EmbedBuilder().setColor(0xff9900).setDescription("📪 Queue is empty!");
        return message.reply({ embeds: [embed] });
      }

      const embed = new EmbedBuilder().setColor(0x00aeef).setDescription("⏭ Skipped");
      await message.reply({ embeds: [embed] });
    } catch (error) {
      console.error("Prefix Skip Error:", error);
      const { EmbedBuilder } = require("discord.js");
      const err = new EmbedBuilder().setColor(0xff0000).setDescription("❌ An error occurred while skipping.");
      return message.reply({ embeds: [err] });
    }
  },
};
