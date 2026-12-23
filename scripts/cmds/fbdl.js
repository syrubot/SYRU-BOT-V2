const axios = require("axios");
const fs = require("fs");



const getSyruApiBaseUrl = require("../../func/syruApi");
module.exports = {
        config: {
                name: "facebookdl",
                aliases: ["fbdl"],
                version: "1.7",
                author: "SAYAN RHUSTAN",
                countDown: 10,
                role: 0,
                description: {
                        bn: "ফেসবুক ভিডিও ডাউনলোড করুন",
                        en: "Download videos from Facebook"
                },
                category: "media",
                guide: {
                        bn: '   {pn} <লিংক>: ফেসবুক ভিডিওর লিংক দিন'
                                + '\n   অথবা ভিডিও লিংকে রিপ্লাই দিয়ে {pn} লিখুন'
                                + '\n\nSupported Platforms:\n• Facebook / FB Watch',
                        en: '   {pn} <link>: Provide the Facebook video link'
                                + '\n   Or reply to a link with {pn}'
                                + '\n\nSupported Platforms:\n• Facebook / FB Watch'
                }
        },

        langs: {
                bn: {
                        noLink: "× বেবি, একটি সঠিক ফেসবুক ভিডিও লিংক দাও অথবা লিংকে রিপ্লাই করো!",
                        error: "× ভিডিও ডাউনলোড করতে সমস্যা হয়েছে: %1। প্রয়োজনে Contact SAYAN RHUSTAN: https://wa.me/48699540823।\n•WhatsApp: https://wa.me/48699540823"
                },
                en: {
                        noLink: "× Baby, please provide a valid Facebook video link or reply to one!",
                        error: "× Download error: %1. Contact SAYAN RHUSTAN: https://wa.me/48699540823 for help.\n•WhatsApp: https://wa.me/48699540823"
                }
        },

        onStart: async function ({ api, message, args, event, getLang }) {
                const authorName = "SAYAN RHUSTAN";
                if (this.config.author !== authorName) {
                        return api.sendMessage("You are not authorized to change the author name.", event.threadID, event.messageID);
                }

                const syru = args[0] || event.messageReply?.body;

                if (!syru || !syru.startsWith("http")) {
                        return message.reply(getLang("noLink"));
                }

                if (!(
                        syru.includes("facebook.com") || 
                        syru.includes("fb.watch") ||
                        syru.includes("fb.com")
                )) {
                        return message.reply(getLang("noLink"));
                }

                if (!fs.existsSync(__dirname + "/cache")) fs.mkdirSync(__dirname + "/cache");
                const path = __dirname + `/cache/fbdl_${Date.now()}.mp4`;

                try {
                        api.setMessageReaction("🐤", event.messageID, () => {}, true);
                        
                        const base = await getSyruApiBaseUrl();
                        const apiUrl = `${base}/api/download?url=${encodeURIComponent(syru)}`;
                        
                        const apiRes = await axios.get(apiUrl);
                        if (!apiRes.data || !apiRes.data.result) {
                                throw new Error("Failed to fetch video URL from API");
                        }

                        const videoUrl = apiRes.data.result;
                        const caption = apiRes.data.cp || "Downloaded Video"; 

                        const response = await axios({
                                method: 'get',
                                url: videoUrl,
                                responseType: 'arraybuffer'
                        });

                        fs.writeFileSync(path, Buffer.from(response.data, "binary"));

                        api.setMessageReaction("🪽", event.messageID, () => {}, true);

                        return message.reply(
                                {
                                        body: caption,
                                        attachment: fs.createReadStream(path)
                                },
                                () => fs.unlinkSync(path)
                        );

                } catch (err) {
                        console.error("Error in facebookdl command:", err);
                        api.setMessageReaction("❎", event.messageID, () => {}, true);
                        if (fs.existsSync(path)) fs.unlinkSync(path);
                        return message.reply(getLang("error", err.message));
                }
        }
};
