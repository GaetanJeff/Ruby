const Discord = require('discord.js');
const getMusicQueue = require('../../assets/utils/musicQueue');

module.exports = async (client, interaction, args) => {
    const player = getMusicQueue(client, interaction);
    if (!player) return;

    if (player.tracks.size === 0) return client.errNormal({
        error: `Aucun autre titre ne se trouve dans la file d’attente.`,
        type: 'editreply'
    }, interaction);

    player.clear()

    client.succNormal({
        text: "La file d’attente a été **vidée**.",
        type: 'editreply'
    }, interaction);
}

 