const Discord = require('discord.js');
const getMusicQueue = require('../../assets/utils/musicQueue');

module.exports = async (client, interaction, args) => {
    const player = getMusicQueue(client, interaction);
    if (!player) return;

    player.delete();

    client.succNormal({ 
        text: `La musique est arrêtée.`,
        type: 'editreply'
    }, interaction);
}

 