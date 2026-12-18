import { App } from "@slack/bolt";
import { config } from "dotenv";

config();

const app = new App({
	token: process.env.SLACK_BOT_TOKEN!,
	signingSecret: process.env.SLACK_SIGNING_SECRET!,
});

(async () => {
	app.event('member_joined_channel', async ({event, say}) => {
		if (event.channel === process.env.CHANNEL_ID) {
			await say(`<@${event.user}>`)
		}
	});
	// This will match any message that contains 👋
	app.message(/bum/i, async ({ message, say }) => {
	// Handle only newly posted messages here
	if (
		message.subtype === undefined ||
		message.subtype === 'bot_message' ||
		message.subtype === 'file_share' ||
		message.subtype === 'thread_broadcast'
	) {
		await say(`There's no shame in being a bum, <@${message.user}>`);
	}
	});
	await app.start(process.env.PORT || 3000);
	app.logger.info('Slack bot running');
})();