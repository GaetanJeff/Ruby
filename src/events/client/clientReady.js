const Discord = require('discord.js');
const chalk = require('chalk');
const { random } = require('mathjs');

module.exports = async (client) => {
    const { DefaultExtractors } = require('@discord-player/extractor');
    const { YoutubeExtractor } = require('discord-player-youtubei');

    client.player.events.on('error', (queue, error) => {
        console.error('Erreur du lecteur audio :', error);
        if (queue.metadata) client.errNormal({
            error: `Une erreur est survenue pendant la lecture.`,
        }, queue.metadata);
    });

    const loadedExtractors = await client.player.extractors.loadMulti(DefaultExtractors);
    if (!loadedExtractors.success) {
        throw loadedExtractors.error || new Error('Impossible de charger les sources musicales.');
    }

    const youtubeExtractor = await client.player.extractors.register(YoutubeExtractor, {
        cookie: process.env.YOUTUBE_COOKIE
    });
    if (!youtubeExtractor) {
        throw new Error('Impossible d’activer la source YouTube.');
    }

    const trackStart = require('../music/trackStart');
    const queueEnd = require('../music/queueEnd');
    client.player.events.on('playerStart', (queue, track) => trackStart(client, queue, track));
    client.player.events.on('emptyQueue', (queue) => queueEnd(client, queue));
    client.player.events.on('playerError', (queue, error, track) => {
        console.error(`Erreur de lecture pour « ${track.title} » :`, error);
        client.errNormal({
            error: `La lecture de « ${track.title} » a échoué.`,
        }, queue.metadata);
    });

    const startLogs = new Discord.WebhookClient({
        id: client.webhooks.startLogs.id,
        token: client.webhooks.startLogs.token,
    });

    console.log(`\u001b[0m`);
    console.log(chalk.blue(chalk.bold(`System`)), (chalk.white(`>>`)), chalk.red(`Shard #${client.shard.ids[0] + 1}`), chalk.green(`is ready!`))
    console.log(chalk.blue(chalk.bold(`Bot`)), (chalk.white(`>>`)), chalk.green(`Started on`), chalk.red(`${client.guilds.cache.size}`), chalk.green(`servers!`))

    let embed = new Discord.EmbedBuilder()
        .setTitle(`🆙・Finishing shard`)
        .setDescription(`A shard just finished`)
        .addFields(
            { name: "🆔┆ID", value: `${client.shard.ids[0] + 1}/${client.options.shardCount}`, inline: true },
            { name: "📃┆State", value: `Ready`, inline: true },
        )
        .setColor(client.config.colors.normal)
    startLogs.send({
        username: 'Bot Logs',
        embeds: [embed],
    });

    setInterval(async function () {
        const promises = [
            client.shard.fetchClientValues('guilds.cache.size'),
        ];
        return Promise.all(promises)
            .then(results => {
                const totalGuilds = results[0].reduce((acc, guildCount) => acc + guildCount, 0);
                let statuttext;
                if (process.env.DISCORD_STATUS) {
                    statuttext = process.env.DISCORD_STATUS.split(', ');
                } else {
                    statuttext = [
                        `・❓┆/help`,
                        `・💻┆${totalGuilds} servers`,
                        `・📨┆discord.gg/corwindev`,
                        `・🎉┆400+ commands`,
                        `・🏷️┆Version ${require(`${process.cwd()}/package.json`).version}`
                    ];
                }
                const randomText = statuttext[Math.floor(Math.random() * statuttext.length)];
                client.user.setPresence({ activities: [{ name: randomText, type: Discord.ActivityType.Playing }], status: 'online' });
            })
    }, 50000)
}

