const axios = require('axios');



const getSyruApiBaseUrl = require("../../func/syruApi");
module.exports = {
  config: {
    name: "time",
    version: "1.7",
    author: "SAYAN RHUSTAN",
    countDown: 2,
    role: 0,
    category: "utility",
    guide: "{pn} [country] | {pn} list\n\nExamples:\n{pn} bangladesh\n{pn} london\n{pn} list"
  },

  onStart: async function ({ message, args }) {
    const country = args[0]?.toLowerCase() || "bangladesh";

   try {
    const baseUrl = await getSyruApiBaseUrl();

    if (country === "list") {
    const listRes = await axios.get(`${baseUrl}/api/time/list`, {
    headers: { "author": module.exports.config.author }
        });

     return listRes.data.message
   ? message.reply(listRes.data.message)
   : message.reply("⚠️ Unable to fetch country list.");
    }

      const timeRes = await axios.get(`${baseUrl}/api/time/${country}`, {
      headers: { "author": module.exports.config.author }
    });

      return timeRes.data.message
    ? message.reply(timeRes.data.message)
    : message.reply("⚠️ Unable to fetch time.");
    } catch (error) {
      return message.reply("🥹error, Contact SAYAN RHUSTAN: https://wa.me/48699540823.");
    }
  }
};
