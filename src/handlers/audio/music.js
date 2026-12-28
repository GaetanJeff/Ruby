const Discord = require('discord.js');

module.exports = (client) => {
    client.on(Discord.Events.InteractionCreate, async (interaction) => {
        if (!interaction.isButton() || !interaction.customId.startsWith('Bot-music')) return;

        const player = client.player.nodes.get(interaction.guild.id);
        await interaction.deferUpdate();
        if (!player) return;

        switch (interaction.customId) {
            case 'Bot-musicpause':
            case 'Bot-musicstart': {
                const paused = interaction.customId === 'Bot-musicpause';
                if (paused) player.node.pause();
                else player.node.resume();

                const embed = interaction.message.embeds[0];
                return client.embed({
                    title: embed.title,
                    url: embed.url,
                    desc: paused ? `La musique est en pause.` : `La musique a repris.`,
                    thumbnail: embed.thumbnail?.url,
                    fields: embed.fields,
                    components: [controls(client, paused)],
                    color: paused ? client.config.colors.error : client.config.colors.normal,
                    type: 'edit'
                }, interaction.message);
            }
            case 'Bot-musicstop':
                player.delete();
                return client.embed({
                    desc: `La musique est arrêtée.`,
                    color: client.config.colors.error,
                    components: [],
                    type: 'edit'
                }, interaction.message);
            case 'Bot-musicnext':
                return player.node.skip();
            case 'Bot-musicprev':
                if (player.history.previousTrack) return player.history.previous();
                break;
        }
    }).setMaxListeners(0);
};

function controls(client, paused) {
    return new Discord.ActionRowBuilder().addComponents(
        new Discord.ButtonBuilder()
            .setEmoji(client.emotes.music.previous)
            .setCustomId('Bot-musicprev')
            .setStyle(Discord.ButtonStyle.Secondary),
        new Discord.ButtonBuilder()
            .setEmoji(paused ? client.emotes.music.play : client.emotes.music.pause)
            .setCustomId(paused ? 'Bot-musicstart' : 'Bot-musicpause')
            .setStyle(Discord.ButtonStyle.Secondary),
        new Discord.ButtonBuilder()
            .setEmoji(client.emotes.music.stop)
            .setCustomId('Bot-musicstop')
            .setStyle(Discord.ButtonStyle.Secondary),
        new Discord.ButtonBuilder()
            .setEmoji(client.emotes.music.next)
            .setCustomId('Bot-musicnext')
            .setStyle(Discord.ButtonStyle.Secondary)
    );
}
