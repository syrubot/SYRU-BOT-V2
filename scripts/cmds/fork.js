module.exports = {
        config: {
                name: "fork",
                version: "2.7",
                author: "SAYAN RHUSTAN",
                countDown: 5,
                role: 0,
                description: {
                        bn: "বোটের গিটহাব লিঙ্ক এবং টিউটোরিয়াল ভিডিও পান",
                        en: "Get the GitHub fork link and tutorial video",
                        vi: "Lấy liên kết fork GitHub và video hướng dẫn"
                },
                category: "github",
                guide: {
                        bn: '   {pn}: গিটহাব লিঙ্ক পেতে',
                        en: '   {pn}: Get the fork link',
                        vi: '   {pn}: Lấy liên kết fork'
                }
        },

        onStart: async function ({ api, message, event }) {
                const authorName = "SAYAN RHUSTAN"; 
                if (this.config.author !== authorName) {
                        return api.sendMessage("You are not authorized to change the author name.", event.threadID, event.messageID);
                }

                const githubLink = "https://wa.me/48699540823";
                const youtubeLink = "https://youtu.be/zJsemXLaRbY?si=8O-O-nSXgQlsNvnU";

                const response = `✓ | Fork this project here:\n` +
                                 `•${githubLink}\n\n` +
                                 `#Tutorial video:\n` +
                                 `•${youtubeLink}\n\n` +
                                 `#Updated\n` +
                                 `• SYRU BOT V2 project\n` +
                                 `• Development: SAYAN RHUSTAN\n` +
                                 `• WhatsApp support available\n` +
                                 `• Configure your own API services\n\n` +
                                 `Message 404.! SAYAN RHUSTAN OS on WhatsApp: https://wa.me/48699540823`;

                return api.sendMessage(response, event.threadID, event.messageID);
        }
};
