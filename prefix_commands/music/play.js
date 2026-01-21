const { EmbedBuilder } = require("discord.js");
const ytSearch = require("yt-search");

module.exports = {
  name: "play",
  description: "Play music via prefix command (supports YouTube, Spotify, SoundCloud)",
  async execute(message, args, client) {
    const config = require("../../config.json");

    if (!message.member?.voice?.channel) {
      return message.reply({ content: "You must join a voice channel first." });
    }

    const music = args.join(" ").trim();
    if (!music) {
      return message.reply({ content: `Usage: ${config.prefix}play <keyword or link>` });
    }

    try {
      const loadingEmbed = new EmbedBuilder()
        .setColor(0x00aeef)
        .setDescription("🔃 Loading...");
      await message.channel.send({ embeds: [loadingEmbed] });

      const isUrl = /^(https?:\/\/|\/\/|www\.|youtu\.be\/|youtube\.com\/)/i.test(music);
      let urlToPlay = music;

      if (!isUrl) {
        // بحث على YouTube باستخدام yt-search
        const searchResult = await ytSearch(music);
        if (!searchResult || !searchResult.videos.length) {
          return message.reply({ content: "❌ Could not find any video on YouTube with that query." });
        }
        urlToPlay = searchResult.videos[0].url; // أول نتيجة من YouTube
      }

      // شغل الأغنية باستخدام DisTube
      await client.distube.play(message.member.voice.channel, urlToPlay, {
        textChannel: message.channel,
        member: message.member,
        metadata: { message },
      });
    } catch (err) {
      console.error("Play command error:", err);
      return message.reply({ content: "❌ There was an error while trying to play the music." });
    }
  },
};
