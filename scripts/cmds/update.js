module.exports = {
  config: {
    name: "update",
    version: "2.0.0",
    author: "SAYAN RHUSTAN",
    role: 2,
    description: { en: "Check SYRU BOT V2 update configuration.", bn: "SYRU BOT V2 আপডেট কনফিগারেশন দেখুন।" },
    category: "owner",
    guide: { en: "{pn}", bn: "{pn}" }
  },
  langs: {
    en: { status: "Automatic updates are disabled until you configure your own SYRU release repository. Contact: https://wa.me/48699540823" },
    bn: { status: "নিজস্ব SYRU release repository কনফিগার না করা পর্যন্ত স্বয়ংক্রিয় আপডেট বন্ধ থাকবে। যোগাযোগ: https://wa.me/48699540823" }
  },
  onStart: async function ({ message, getLang }) {
    return message.reply(getLang("status"));
  }
};
