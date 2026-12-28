const Discord = require('discord.js');
const getMusicQueue = require('../../assets/utils/musicQueue');

module.exports = async (client, interaction, args) => {
    const player = getMusicQueue(client, interaction);
    if (!player) return;

    const track = player.history.previousTrack;
    if (!track) return client.errNormal({
        error: "Aucun titre précédent n’est disponible.",
        type: 'editreply'
    }, interaction);

    await player.history.previous();
    client.succNormal({
        text: `Lecture du titre précédent : **${track.title}**.`,
        type: 'editreply'
    }, interaction);
}

 