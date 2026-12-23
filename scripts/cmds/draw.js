const axios = require("axios");



const getSyruApiBaseUrl = require("../../func/syruApi");
module.exports = {
  config: {
    name: "draw",
    version: "1.7",
    author: "SAYAN RHUSTAN",
    countDown: 5,
    role: 0,
    category: "image",
    guide: { en: "{p}draw [prompt]" }
  },

  onStart: async function ({ api, event, args }) {
    const obfuscatedAuthor = "SAYAN RHUSTAN";
    if (module.exports.config.author !== obfuscatedAuthor) {
      return api.sendMessage(
        "❌ | You are not authorized to change the author name.",
        event.threadID,
        event.messageID
      );
    }

    const prompt = args.join(" ");
    if (!prompt) {
      return api.sendMessage(
        "❌ | Example: draw cyberpunk samurai",
        event.threadID,
        event.messageID
      );
    }

    try {
      const apiUrl = await getSyruApiBaseUrl();
      const response = await axios.post(`${apiUrl}/api/draw`, { prompt });
      const attachment = await global.utils.getStreamFromURL(response.data.image);

      await api.sendMessage(
        { body: `🎨 | Prompt: ${prompt}`, attachment },
        event.threadID,
        event.messageID
      );

    } catch (error) {
      console.error(error);
      api.sendMessage("🥹 Error, Contact SAYAN RHUSTAN: https://wa.me/48699540823.", event.threadID, event.messageID);
    }
  }
};
