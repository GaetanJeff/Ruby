const Discord = require('discord.js');

module.exports = (client, queue, track) => {
    let row = new Discord.ActionRowBuilder()
        .addComponents(
            new Discord.ButtonBuilder()
                .setEmoji(client.emotes.music.previous)
                .setCustomId("Bot-musicprev")
                .setStyle(Discord.ButtonStyle.Secondary),

            new Discord.ButtonBuilder()
                .setEmoji(client.emotes.music.pause)
                .setCustomId("Bot-musicpause")
                .setStyle(Discord.ButtonStyle.Secondary),

            new Discord.ButtonBuilder()
                .setEmoji(client.emotes.music.stop)
                .setCustomId("Bot-musicstop")
                .setStyle(Discord.ButtonStyle.Secondary),

            new Discord.ButtonBuilder()
                .setEmoji(client.emotes.music.next)
                .setCustomId("Bot-musicnext")
                .setStyle(Discord.ButtonStyle.Secondary),
        );

    const channel = queue.metadata;

    client.embed({
        title: `${client.emotes.normal.music}・${track.title}`,
        url: track.url,
        desc: `Lecture lancée dans <#${queue.channel.id}> !`,
        thumbnail: track.thumbnail,
        fields: [
            {
                name: `👤┆Demandé par`,
                value: `${track.requestedBy || 'Inconnu'}`,
                inline: true
            },
            {
                name: `${client.emotes.normal.clock}┆Fin prévue`,
                value: `<t:${((Date.now() / 1000) + (track.durationMS / 1000)).toFixed(0)}:f>`,
                inline: true
            },
            {
                name: `🎬┆Artiste`,
                value: `${track.author}`,
                inline: true
            }
        ],
        components: [row],
    }, channel)
};