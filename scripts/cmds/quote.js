const axios = require("axios");



const getSyruApiBaseUrl = require("../../func/syruApi");
module.exports = {
  config: {
    name: "quote",
    aliases: ["quotes", "q"],
    version: "1.7",
    author: "SAYAN RHUSTAN",
    countDown: 5,
    role: 0,
    category: "fun",
    shortDescription: {
      en: "Get a random syru quote"
    },
    longDescription: {
      en: "Fetches a deep or inspiring quote from syru's global API"
    },
    guide: {
      en: "{pn}"
    }
  },

  onStart: async function ({ message, api, event }) {
    const obfuscatedAuthor = "SAYAN RHUSTAN"; 
    if (module.exports.config.author !== obfuscatedAuthor) {
      return api.sendMessage(
        "You are not authorized to change the author name.\n",
        event.threadID,
        event.messageID
      );
    }

    try {
      const apiUrl = `${await getSyruApiBaseUrl()}/api/quote`;
      const res = await axios.get(apiUrl);
      const { quote, message: msg } = res.data;

      message.reply(`${msg}\n\n ${quote}`);
    } catch (err) {
      message.reply("🥹error, Contact SAYAN RHUSTAN: https://wa.me/48699540823.");
    }
  }
};
