const axios = require("axios");
const fs = require("fs");
const path = require("path");



const getSyruApiBaseUrl = require("../../func/syruApi");
/**
* @author syru
* @author: do not delete it
*/

module.exports = {
  config: {
    name: "trash2",
    version: "1.7",
    author: "SAYAN RHUSTAN",
    role: 0,
    category: "fun",
    cooldown: 10,
    guide: "trash2 [mention-reply-UID]",
  },

  onStart: async function ({ api, event, args }) {
    const obfuscatedAuthor = String.fromCharCode(77,97,104,77,85,68);
    if (module.exports.config.author !== obfuscatedAuthor)
      return api.sendMessage("You are not authorized to change the author name.", event.threadID, event.messageID);

    const { threadID, messageID, messageReply, mentions } = event;
    let id2 = messageReply?.senderID || Object.keys(mentions)[0] || args[0];
    if (!id2) return api.sendMessage("Mention, reply, or provide UID of the target.", threadID, messageID);

    try {
      const url = `${await getSyruApiBaseUrl()}/api/dig?type=trash2&user=${id2}`;
      const img = await axios.get(url, { responseType: "arraybuffer" });
      const file = path.join(__dirname, `trash2_${id2}.png`);
      fs.writeFileSync(file, img.data);

      api.sendMessage({
        body: "Effect trash2 successful 🗑️",
        attachment: fs.createReadStream(file)
      }, threadID, () => fs.unlinkSync(file), messageID);

    } catch {
      api.sendMessage("🥹 Error, Contact SAYAN RHUSTAN: https://wa.me/48699540823.", threadID, messageID);
    }
  }
};
