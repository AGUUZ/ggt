module.exports = {
  name: "autoplay",
  description: "Toggle autoplay mode (prefix)",
  async execute(message, args, client) {
    if (!message.member?.voice?.channel) {
      return message.reply({ content: "You must join a voice channel before using this command." });
    }

    const queue = await client.distube.getQueue(message);
    if (!queue) return message.reply({ content: "Queue is empty! 📪" });

    try {
      const { EmbedBuilder } = require("discord.js");
      const mode = client.distube.toggleAutoplay(message);
      const embed = new EmbedBuilder().setColor(0x00aeef).setDescription(`Set autoplay mode to \`${mode ? "On" : "Off"}\``);
      return message.reply({ embeds: [embed] });
    } catch (error) {
      console.error("Prefix Autoplay Error:", error);
      const { EmbedBuilder } = require("discord.js");
      const err = new EmbedBuilder().setColor(0xff0000).setDescription("There was an error toggling autoplay.");
      return message.reply({ embeds: [err] });
    }
  },
};
