const Discord = require('discord.js');
const getMusicQueue = require('../../assets/utils/musicQueue');

module.exports = async (client, interaction, args) => {
    const player = getMusicQueue(client, interaction);
    if (!player) return;

    if (player.tracks.size === 0) return client.errNormal({
        error: "Il n’y a pas assez de titres à mélanger.",
        type: 'editreply'
    }, interaction);

    player.enableShuffle(false)

    client.succNormal({
        text: `La file d’attente a été mélangée.`,
        type: 'editreply'
    }, interaction);
}

 