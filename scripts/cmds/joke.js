const axios = require("axios");



const getSyruApiBaseUrl = require("../../func/syruApi");
module.exports = {
  config: {
    name: "joke",
    aliases: ["jokes"],
    version: "1.7",
    author: "SAYAN RHUSTAN",
    countDown: 5,
    role: 0,
    category: "fun",
    shortDescription: {
      en: "Get a random joke"
    },
    longDescription: {
      en: "Fetches a funny joke from syru's global API"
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
      const apiUrl = `${await getSyruApiBaseUrl()}/api/joke`;
      const res = await axios.get(apiUrl);
      const { joke, message: msg } = res.data;

      message.reply(`${msg}\n\n😂 ${joke}`);
    } catch (err) {
      message.reply("🥹error, Contact SAYAN RHUSTAN: https://wa.me/48699540823");
    }
  }
};
