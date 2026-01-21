module.exports = {
  name: "loop",
  description: "Loop song/queue or disable (prefix)",
  async execute(message, args, client) {
    if (!message.member?.voice?.channel) {
      return message.reply({ content: "You must join a voice channel before using this command." });
    }

    const option = args[0];
    const queue = await client.distube.getQueue(message);
    if (!queue) return message.reply({ content: "Queue is empty! 📪" });

    try {
      const { EmbedBuilder } = require("discord.js");
      if (option === "song" || option === "loop_song") {
        client.distube.setRepeatMode(message, 1);
        const embed = new EmbedBuilder().setColor(0x00aeef).setDescription("🔁 Looping the song");
        return message.reply({ embeds: [embed] });
      } else if (option === "queue" || option === "loop_queue") {
        client.distube.setRepeatMode(message, 2);
        const embed = new EmbedBuilder().setColor(0x00aeef).setDescription("🔂 Repeating the queue");
        return message.reply({ embeds: [embed] });
      } else if (option === "disable" || option === "loop_disable") {
        client.distube.setRepeatMode(message, 0);
        const embed = new EmbedBuilder().setColor(0x00aeef).setDescription("❌ Repeat mode is set to disabled");
        return message.reply({ embeds: [embed] });
      } else {
        const embed = new EmbedBuilder().setColor(0xff9900).setDescription("Usage: loop <song|queue|disable>");
        return message.reply({ embeds: [embed] });
      }
    } catch (error) {
      console.error("Prefix Loop Error:", error);
      const { EmbedBuilder } = require("discord.js");
      const err = new EmbedBuilder().setColor(0xff0000).setDescription("❌ There was an error setting loop mode.");
      return message.reply({ embeds: [err] });
    }
  },
};
