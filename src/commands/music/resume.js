const Discord = require('discord.js');
const getMusicQueue = require('../../assets/utils/musicQueue');

module.exports = async (client, interaction, args) => {
    const player = getMusicQueue(client, interaction);
    if (!player) return;

    player.node.resume();

    client.succNormal({
        text: `La musique a repris.`,
        type: 'editreply'
    }, interaction);
}

 