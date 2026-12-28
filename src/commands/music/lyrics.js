const Discord = require('discord.js');
const lyricsFinder = require("lyrics-finder");
const getMusicQueue = require('../../assets/utils/musicQueue');

module.exports = async (client, interaction, args) => {
    const player = getMusicQueue(client, interaction);
    if (!player) return;

    const search = interaction.options.getString('song') || player.currentTrack.title;
    let lyrics;
    try {
        lyrics = await lyricsFinder(search, "");
    } catch (error) {
        console.error(`Impossible de récupérer les paroles de « ${search} » :`, error);
        return client.errNormal({
            error: `Impossible de récupérer les paroles pour le moment.`,
            type: 'editreply'
        }, interaction);
    }

    client.embed({
        title: `${client.emotes.normal.music}・Paroles de ${search}`,
        desc: lyrics || `Aucune parole trouvée pour ${search} :x:`,
        type: 'editreply'
    }, interaction)
}

 