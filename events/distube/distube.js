const { DisTube } = require("distube");
const { YtDlpPlugin } = require("@distube/yt-dlp");
const { SpotifyPlugin } = require("@distube/spotify");
const { SoundCloudPlugin } = require("@distube/soundcloud");
const { EmbedBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle } = require("discord.js");
const ffmpeg = require("ffmpeg-static");

module.exports = async (client) => {
  client.distube = new DisTube(client, {
    emitNewSongOnly: true,
    emitAddSongWhenCreatingQueue: false,
    emitAddListWhenCreatingQueue: true,
    nsfw: true,
    ffmpeg: { path: ffmpeg },
    plugins: [
      new YtDlpPlugin({ update: true }),
      new SpotifyPlugin(),
      new SoundCloudPlugin(),
    ],
  });

  client.distube.on("playSong", async (queue, song) => {
    try {
      // زر Stop مرتبط بـ guildId بدلاً من interaction
      const row = new ActionRowBuilder().addComponents(
        new ButtonBuilder()
          .setCustomId(`stop-${queue.guild.id}`)
          .setLabel("⏹ Stop")
          .setStyle(ButtonStyle.Danger)
      );

      const embed = new EmbedBuilder()
        .setColor(0x00aeef)
        .setTitle("Now Playing")
        .setDescription(`🎵 **${song.name}**`)
        .addFields([{ name: "Duration", value: `\`${song.formattedDuration}\``, inline: true }])
        .setURL(song.url);

      if (song.thumbnail) embed.setThumbnail(song.thumbnail);

      await queue.textChannel.send({ embeds: [embed], components: [row] });
    } catch (e) {
      queue.textChannel.send(`🎵 Playing **${song.name}** 🎵`);
      console.error(e);
    }
  });


  // حدث إضافة أغنية إلى الطابور
  client.distube.on("addSong", (queue, song) => {
    queue.textChannel.send(`👍 Added **${song.name}** - \`${song.formattedDuration}\` to the queue`);
  });

  // حدث إضافة قائمة تشغيل
  client.distube.on("addList", (queue, playlist) => {
    queue.textChannel.send(`👍 Added playlist **${playlist.name}** - \`${playlist.formattedDuration}\``);
  });

  // حدث حدوث خطأ
  client.distube.on("error", (e, queue) => {
    if (queue?.textChannel) queue.textChannel.send(`❌ **An error occurred:**\n\`${e.toString().slice(0, 1900)}\``);
    console.error(e);
  });

  // حدث انتهاء الطابور
  client.distube.on("finish", (queue) => {
    queue.textChannel.send("✅ Queue finished, leaving the voice channel.");
    queue.voice.leave();
  });

  // حدث القناة فارغة
  client.distube.on("empty", (queue) => {
    queue.textChannel.send("🚪 Channel is empty, leaving...");
    queue.voice.leave();
  });
};
