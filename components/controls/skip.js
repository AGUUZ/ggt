// Skip control: send a confirmation and rely on playSong event to update Now Playing
const { MessageFlags } = require("discord.js");

module.exports = {
  data: {
    name: "skip",
  },
  async execute(interaction, client) {
    if (!interaction.member.voice.channel) {
      return interaction.reply({
        content: "Sorry, you must join a voice channel before using this command.",
        flags: MessageFlags.Ephemeral,
      });
    }

    const queue = await client.distube.getQueue(interaction);
    if (!queue) {
      return interaction.reply({
        content: "Queue is empty! 📪",
        flags: MessageFlags.Ephemeral,
      });
    }

    const next_song = queue.songs[1];
    if (!next_song) {
      return interaction.reply({
        content: "There is no next song to skip to 😢",
        flags: MessageFlags.Ephemeral,
      });
    }

    await client.distube.skip(interaction);
    return interaction.reply({ content: "⏭ Skipped", flags: MessageFlags.Ephemeral });
  },
};
