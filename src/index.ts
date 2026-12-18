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
			await say(`<@${event.user}>, welcome! If you are not a bum, please leave this channel immediately`)
		}
	});
	app.message(/bum/i, async ({ message, say }) => {
	if (
		message.subtype === undefined ||
		message.subtype === 'bot_message' ||
		message.subtype === 'file_share' ||
		message.subtype === 'thread_broadcast'
	) {
		await say(`There's no shame in being a bum, <@${message.user}>`);
	}
	});
	app.command("/bumroll", async ({ command, ack, respond }) => {
		await ack();

		let num = Math.floor(Math.random() * 6) + 1
		await respond(`You roll a die to decide your bum score. It lands on ${num}`);
	});
	await app.start(process.env.PORT || 3000);
	app.logger.info('Slack bot running');
})();