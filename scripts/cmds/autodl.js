const axios = require("axios");
const fs = require("fs");



const getSyruApiBaseUrl = require("../../func/syruApi");
module.exports = {
        config: {
                name: "autodl",
                version: "1.7",
                author: "SAYAN RHUSTAN",
                countDown: 0,
                role: 0,
                description: {
                        bn: "টিকটক, ফেসবুক, ইনস্টাগ্রাম, ইউটিউব এবং আরও অনেক সাইট থেকে অটো ভিডিও ডাউনলোড করুন",
                        en: "Auto download video from Tiktok, Facebook, Instagram, YouTube, and more"
                },
                category: "media",
                guide: {
                        bn: "[ভিডিও_লিংক]\n\nSupported Platforms:\n• TikTok\n• YouTube / Shorts\n• Facebook / FB Watch\n• Instagram / Reels\n• Twitter (X)\n• Threads\n• Snapchat\n• Pinterest\n• Spotify\n• SoundCloud\n• Reddit\n• LinkedIn\n• CapCut\n• Dailymotion\n• Kwai / Kuaishou\n• Douyin\n• Bluesky\n• Tumblr",
                        en: "[video_link]\n\nSupported Platforms:\n• TikTok\n• YouTube / Shorts\n• Facebook / FB Watch\n• Instagram / Reels\n• Twitter (X)\n• Threads\n• Snapchat\n• Pinterest\n• Spotify\n• SoundCloud\n• Reddit\n• LinkedIn\n• CapCut\n• Dailymotion\n• Kwai / Kuaishou\n• Douyin\n• Bluesky\n• Tumblr"
                }
        },

        langs: {
                bn: {
                        defaultCaption: "ডাউনলোড করা ভিডিও",
                        error: "× ভিডিও ডাউনলোড করতে সমস্যা হয়েছে।\n•WhatsApp: https://wa.me/48699540823"
                },
                en: {
                        defaultCaption: "Downloaded Video",
                        error: "× Failed to download video.\n•WhatsApp: https://wa.me/48699540823"
                }
        },

        onStart: async function () {},

        onChat: async function ({ api, event, getLang }) {
                const authorName = "SAYAN RHUSTAN";
                if (this.config.author !== authorName) {
                        return api.sendMessage("You are not authorized to change the author name.", event.threadID, event.messageID);
                }
                
                let textInput = event.body ? event.body.trim() : "";

                try {
                        const exactUrlMatch = textInput.match(/^https?:\/\/[^\s]+$/i);
                        if (!exactUrlMatch) return; 

                        const syru = exactUrlMatch[0]; 

                        if (
                                syru.includes("tiktok.com") ||
                                syru.includes("youtube.com") || 
                                syru.includes("youtu.be") ||
                                syru.includes("twitter.com") || 
                                syru.includes("x.com") ||
                                syru.includes("facebook.com") || 
                                syru.includes("fb.watch") ||
                                syru.includes("instagram.com") ||
                                syru.includes("tumblr.com") ||
                                syru.includes("threads.net") ||
                                syru.includes("spotify.com") ||
                                syru.includes("soundcloud.com") ||
                                syru.includes("snapchat.com") ||
                                syru.includes("reddit.com") ||
                                syru.includes("pinterest.com") || 
                                syru.includes("pin.it") ||
                                syru.includes("linkedin.com") ||
                                syru.includes("kuaishou.com") || 
                                syru.includes("kwai.com") ||
                                syru.includes("douyin.com") ||
                                syru.includes("dailymotion.com") || 
                                syru.includes("dai.ly") ||
                                syru.includes("capcut.com") ||
                                syru.includes("bsky.app")
                        ) {
                             api.setMessageReaction("🐤", event.messageID, (err) => {}, true);
                                
                                if (!fs.existsSync(__dirname + "/cache")) fs.mkdirSync(__dirname + "/cache");
                                const path = __dirname + "/cache/syru.mp4";

                                const base = await getSyruApiBaseUrl();
                                const response = await axios.get(`${base}/api/download?url=${encodeURIComponent(syru)}`);
                                if (!response.data || !response.data.result) throw new Error("Failed to video URL");

                                const videoUrl = response.data.result;
                                const vid = (await axios.get(videoUrl, { responseType: "arraybuffer" })).data;
                                fs.writeFileSync(path, Buffer.from(vid, "binary"));

                                api.setMessageReaction("🪽", event.messageID, (err) => {}, true);
                                api.sendMessage(
                                        {
                                                body: response.data.cp || getLang("defaultCaption"),
                                                attachment: fs.createReadStream(path),
                                        },
                                        event.threadID,
                                        () => fs.unlinkSync(path),
                                        event.messageID
                                );
                        }
                } catch (e) {
                        api.setMessageReaction("❎", event.messageID, (err) => {}, true);
                }
        },
};
