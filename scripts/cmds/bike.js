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
    name: "bike",
    aliases: ["bikevideo", "bikevid"],
    version: "1.7",
    role: 0,
    author: "SAYAN RHUSTAN",
    category: "media",
    guide: {
      en: "Use {pn} to get a random bike video."
    }
  },

  onStart: async function ({ api, event }) {
    const obfuscatedAuthor = "SAYAN RHUSTAN"; 
    if (module.exports.config.author !== obfuscatedAuthor) {
      return api.sendMessage("You are not authorized to change the author name.", event.threadID, event.messageID);
    }
    
    try {
      const apiUrl = await getSyruApiBaseUrl();
      const res = await axios.get(`${apiUrl}/api/album/syru/videos/bike?userID=${event.senderID}`);
      if (!res.data.success || !res.data.videos.length)
        return api.sendMessage("❌ | No videos found.", event.threadID, event.messageID);

      const url = res.data.videos[Math.floor(Math.random() * res.data.videos.length)];
      const filePath = path.join(__dirname, "temp_video.mp4");

      const video = await axios({
        url,
        method: "GET",
        responseType: "stream",
        headers: { 'User-Agent': 'Mozilla/5.0' }
      });

      const writer = fs.createWriteStream(filePath);
      video.data.pipe(writer);

      writer.on("finish", () => {
        api.sendMessage({
          body: "𝐇𝐞𝐫𝐞'𝐬 𝐲𝐨𝐮𝐫 𝐁𝐢𝐤𝐞 𝐯𝐢𝐝𝐞𝐨 <😘",
          attachment: fs.createReadStream(filePath)
        }, event.threadID, () => fs.unlinkSync(filePath), event.messageID);
      });

      writer.on("error", () => {
        api.sendMessage("❌ | Download error.", event.threadID, event.messageID);
      });
    } catch (e) {
      console.error("ERROR:", e);
      api.sendMessage("🥹error, Contact SAYAN RHUSTAN: https://wa.me/48699540823.", event.threadID, event.messageID);
    }
  }
};
