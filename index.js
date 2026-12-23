const { spawn } = require("child_process");
const log = require("./logger/log.js");

function startProject() {
  const child = spawn("node", ["SYRU.js"], {
    cwd: __dirname,
    stdio: "inherit",
    shell: true
  });

  child.on("close", (code) => {
    if (code === 2) {
      log.info("RESTART", "Restarting SYRU BOT V2...");
      startProject();
    }
  });
}

startProject();
