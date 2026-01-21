const { DisTube } = require("distube");
const { YtDlpPlugin } = require("@distube/yt-dlp");
const { SpotifyPlugin } = require("@distube/spotify");
const { SoundCloudPlugin } = require("@distube/soundcloud");
const ffmpeg = require("ffmpeg-static");

module.exports = async (client) => {
  client.distube = new DisTube(client, {
    emitNewSongOnly: true,
    emitAddSongWhenCreatingQueue: false,
    emitAddListWhenCreatingQueue: true,
    nsfw: true,
    ffmpeg: { path: ffmpeg },
    plugins: [
      new YtDlpPlugin({ update: true }), // 🔹 YouTube أولًا
      new SpotifyPlugin(),
      new SoundCloudPlugin(),
    ],
  });

  client.distube
    .on("playSong", (queue, song) => {
      const { EmbedBuilder } = require("discord.js");
      try {
        // رابط الأغنية YouTube إذا موجود
        const songUrl = song.source === "youtube" ? song.url : song.url;
        const embed = new EmbedBuilder()
          .setColor(0x00aeef)
          .setTitle("Now Playing")
          .setDescription(`🎵 **${song.name}**`)
          .addFields([{ name: "Duration", value: `\`${song.formattedDuration}\``, inline: true }])
          .setURL(songUrl);

        if (song.thumbnail) embed.setThumbnail(song.thumbnail);
        queue.textChannel.send({ embeds: [embed] });
      } catch (e) {
        queue.textChannel.send(`🎵 Playing **${song.name}** 🎵`);
      }
    })
    .on("addSong", (queue, song) => {
      queue.textChannel.send(`👍 Added **${song.name}** - \`${song.formattedDuration}\` to the queue`);
    })
    .on("addList", (queue, playlist) => {
      queue.textChannel.send(`👍 Added playlist **${playlist.name}** - \`${playlist.formattedDuration}\``);
    })
    .on("error", (e, queue) => {
      if (queue?.textChannel) queue.textChannel.send(`❌ **An error occurred:**\n\`${e.toString().slice(0, 1900)}\``);
      console.error(e);
    })
    .on("finish", (queue) => {
      queue.textChannel.send("✅ Queue finished, leaving the voice channel.");
      queue.voice.leave();
    })
    .on("empty", (queue) => {
      queue.textChannel.send("🚪 Channel is empty, leaving...");
      queue.voice.leave();
    });
};
