const Discord = require('discord.js');
const getMusicQueue = require('../../assets/utils/musicQueue');

module.exports = async (client, interaction, args) => {
    const player = getMusicQueue(client, interaction);
    if (!player) return;

    player.node.skip();

    client.succNormal({
        text: `Le titre a été passé.`,
        type: 'editreply'
    }, interaction);
}

 