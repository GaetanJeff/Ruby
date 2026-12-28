const Discord = require('discord.js');
const getMusicQueue = require('../../assets/utils/musicQueue');

module.exports = async (client, interaction, args) => {
    const player = getMusicQueue(client, interaction);
    if (!player) return;

    let count = 0;

    const status = player.tracks.size
        ? player.tracks.map((track) => {
            count += 1;
            const requesterId = track.requestedBy?.id || interaction.user.id;
            return `**[#${count}]**┆${track.title.length >= 45 ? `${track.title.slice(0, 45)}...` : track.title} (Demandé par <@!${requesterId}>)`;
        }).join("\n")
        : "Aucun autre titre dans la file d’attente.";

    const currentTrack = player.currentTrack;
    const thumbnail = currentTrack.thumbnail || interaction.guild.iconURL({ size: 1024 });

    client.embed({
        title: `${client.emotes.normal.music}・File d’attente - ${interaction.guild.name}`,
        desc: status,
        thumbnail: thumbnail,
        fields: [
            {
                name: `${client.emotes.normal.music} Titre en cours :`,
                value: `${currentTrack.title} (Demandé par <@!${currentTrack.requestedBy?.id || interaction.user.id}>)`
            }
        ],
        type: 'editreply'
    }, interaction)
}

 