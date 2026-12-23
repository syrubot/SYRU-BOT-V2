"use strict";

/**
 * Returns the configured SYRU API base URL used by commands that rely on
 * external media/utility endpoints. Set envGlobal.syruApiBaseUrl in
 * configCommands.json before using those commands.
 */
module.exports = function getSyruApiBaseUrl() {
  const configured = global.SYRU?.configCommands?.envGlobal?.syruApiBaseUrl
    || process.env.SYRU_API_BASE_URL
    || "";
  const baseUrl = String(configured).trim().replace(/\/+$/, "");
  if (!baseUrl) {
    throw new Error("SYRU API is not configured. Set envGlobal.syruApiBaseUrl in configCommands.json.");
  }
  if (!/^https?:\/\//i.test(baseUrl)) {
    throw new Error("SYRU API base URL must start with https:// or http://.");
  }
  return baseUrl;
};
