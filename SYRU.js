process.on('unhandledRejection', error => console.log(error));
process.on('uncaughtException', error => console.log(error));

const axios = require("axios");
const fs = require("fs-extra");
const google = require("googleapis").google;
const nodemailer = require("nodemailer");
const { execSync } = require('child_process');
const log = require('./logger/log.js');
const path = require("path");

process.env.BLUEBIRD_W_FORGOTTEN_RETURN = 0; 

function validJSON(pathDir) {
	try {
		if (!fs.existsSync(pathDir))
			throw new Error(`File "${pathDir}" not found`);
		execSync(`npx jsonlint "${pathDir}"`, { stdio: 'pipe' });
		return true;
	}
	catch (err) {
		let msgError = err.message;
		msgError = msgError.split("\n").slice(1).join("\n");
		const indexPos = msgError.indexOf("    at");
		msgError = msgError.slice(0, indexPos != -1 ? indexPos - 1 : msgError.length);
		throw new Error(msgError);
	}
}

// ———————————————— FIXED PATHS (NO MORE .DEV) ———————————————— //
const dirConfig = path.normalize(`${__dirname}/config.json`);
const dirConfigCommands = path.normalize(`${__dirname}/configCommands.json`);
const dirAccount = path.normalize(`${__dirname}/account.txt`);

for (const pathDir of [dirConfig, dirConfigCommands]) {
	try {
		validJSON(pathDir);
	}
	catch (err) {
		log.error("CONFIG", `Invalid JSON file "${pathDir.replace(__dirname, "")}":\n${err.message.split("\n").map(line => `  ${line}`).join("\n")}\nPlease fix it and restart bot`);
		process.exit(0);
	}
}
const config = require(dirConfig);
if (config.whiteListMode?.whiteListIds && Array.isArray(config.whiteListMode.whiteListIds))
	config.whiteListMode.whiteListIds = config.whiteListMode.whiteListIds.map(id => id.toString());
const configCommands = require(dirConfigCommands);

global.SYRU = {
	startTime: Date.now() - process.uptime() * 1000, 
	commands: new Map(), 
	eventCommands: new Map(), 
	commandFilesPath: [], 
	eventCommandsFilesPath: [], 
	aliases: new Map(), 
	onFirstChat: [], 
	onChat: [], 
	onEvent: [], 
	onReply: new Map(), 
	onReaction: new Map(), 
	onAnyEvent: [], 
	config, 
	configCommands, 
	envCommands: {}, 
	envEvents: {}, 
	envGlobal: {}, 
	reLoginBot: function () { }, 
	Listening: null, 
	oldListening: [], 
	callbackListenTime: {}, 
	storage5Message: [], 
	fcaApi: null, 
	botID: null 
};

global.db = {
	allThreadData: [],
	allUserData: [],
	allDashBoardData: [],
	allGlobalData: [],
	threadModel: null,
	userModel: null,
	dashboardModel: null,
	globalModel: null,
	threadsData: null,
	usersData: null,
	dashBoardData: null,
	globalData: null,
	receivedTheFirstMessage: {}
};

global.client = {
	dirConfig,
	dirConfigCommands,
	dirAccount,
	countDown: {},
	cache: {},
	database: {
		creatingThreadData: [],
		creatingUserData: [],
		creatingDashBoardData: [],
		creatingGlobalData: []
	},
	commandBanned: configCommands.commandBanned
};

const utils = require("./utils.js");
global.utils = utils;
const { colors } = utils;

global.temp = {
	createThreadData: [],
	createUserData: [],
	createThreadDataError: [], 
	filesOfGoogleDrive: {
		arraybuffer: {},
		stream: {},
		fileNames: {}
	},
	contentScripts: {
		cmds: {},
		events: {}
	}
};

const watchAndReloadConfig = (dir, type, prop, logName) => {
	let lastModified = fs.statSync(dir).mtimeMs;
	let isFirstModified = true;

	fs.watch(dir, (eventType) => {
		if (eventType === type) {
			const oldConfig = global.SYRU[prop];

			setTimeout(() => {
				try {
					if (isFirstModified) {
						isFirstModified = false;
						return;
					}
					if (lastModified === fs.statSync(dir).mtimeMs) {
						return;
					}
					global.SYRU[prop] = JSON.parse(fs.readFileSync(dir, 'utf-8'));
					log.success(logName, `Reloaded ${dir.replace(process.cwd(), "")}`);
				}
				catch (err) {
					log.warn(logName, `Can't reload ${dir.replace(process.cwd(), "")}`);
					global.SYRU[prop] = oldConfig;
				}
				finally {
					lastModified = fs.statSync(dir).mtimeMs;
				}
			}, 200);
		}
	});
};

watchAndReloadConfig(dirConfigCommands, 'change', 'configCommands', 'CONFIG COMMANDS');
watchAndReloadConfig(dirConfig, 'change', 'config', 'CONFIG');

global.SYRU.envGlobal = global.SYRU.configCommands.envGlobal;
global.SYRU.envCommands = global.SYRU.configCommands.envCommands;
global.SYRU.envEvents = global.SYRU.configCommands.envEvents;

// ———————————————— LOAD LANGUAGE ———————————————— //
const getText = global.utils.getText;

// ———————————————— AUTO RESTART ———————————————— //
if (config.autoRestart) {
	const time = config.autoRestart.time;
	if (!isNaN(time) && time > 0) {
		utils.log.info("AUTO RESTART", getText("Goat", "autoRestart1", utils.convertTime(time, true)));
		setTimeout(() => {
			utils.log.info("AUTO RESTART", "Restarting...");
			process.exit(2);
		}, time);
	}
	else if (typeof time == "string" && time.match(/^((((\d+,)+\d+|(\d+(\/|-|#)\d+)|\d+L?|\*(\/\d+)?|L(-\d+)?|\?|[A-Z]{3}(-[A-Z]{3})?) ?){5,7})$/gmi)) {
		utils.log.info("AUTO RESTART", getText("Goat", "autoRestart2", time));
		const cron = require("node-cron");
		cron.schedule(time, () => {
			utils.log.info("AUTO RESTART", "Restarting...");
			process.exit(2);
		});
	}
}

(async () => {
	// ———————————————— SETUP MAIL ———————————————— //
	const gmailAccount = config.credentials?.gmailAccount || {};
	const { email, clientId, clientSecret, refreshToken } = gmailAccount;
	if (email && clientId && clientSecret && refreshToken) {
		try {
			const OAuth2 = google.auth.OAuth2;
			const OAuth2_client = new OAuth2(clientId, clientSecret);
			OAuth2_client.setCredentials({ refresh_token: refreshToken });
			const accessToken = await OAuth2_client.getAccessToken();
			const transporter = nodemailer.createTransport({
				host: 'smtp.gmail.com', service: 'Gmail',
				auth: { type: 'OAuth2', user: email, clientId, clientSecret, refreshToken, accessToken }
			});
			global.utils.sendMail = async ({ to, subject, text, html, attachments }) => transporter.sendMail({ from: email, to, subject, text, html, attachments });
			global.utils.transporter = transporter;
		}
		catch (error) {
			utils.log.warn("MAIL", "Email notifications are unavailable until Gmail OAuth settings are checked.");
			global.utils.sendMail = async () => { throw new Error("Gmail OAuth is not configured for SYRU BOT V2."); };
			global.utils.transporter = null;
		}
	}
	else {
		utils.log.info("MAIL", "Email notifications are disabled. Configure Gmail OAuth in config.json to enable them.");
		global.utils.sendMail = async () => { throw new Error("Gmail OAuth is not configured for SYRU BOT V2."); };
		global.utils.transporter = null;
	}

	// Google Drive is optional. The core bot starts without OAuth credentials.
	if (config.credentials?.gmailAccount?.clientId && config.credentials?.gmailAccount?.clientSecret && config.credentials?.gmailAccount?.refreshToken) {
		try {
			utils.drive.parentID = await utils.drive.checkAndCreateParentFolder("SYRU BOT V2");
		}
		catch (error) {
			utils.log.warn("GOOGLE DRIVE", "Drive features are unavailable; check your Google OAuth settings.");
		}
	}
	else {
		utils.log.info("GOOGLE DRIVE", "Google Drive features are disabled until OAuth is configured.");
	}

	// ———————————————————— LOGIN (ALWAYS READ login.js) ———————————————————— //
	require(`./bot/login/login.js`);
})();

