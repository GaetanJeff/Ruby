const Discord = require('discord.js');
const getMusicQueue = require('../../assets/utils/musicQueue');

module.exports = async (client, interaction, args) => {
    const player = getMusicQueue(client, interaction);
    if (!player) return;

    const number = interaction.options.getNumber('number');
    const track = player.tracks.at(number - 1);
    if (!Number.isInteger(number) || !track) return client.errNormal({
        error: `Ce numéro ne correspond à aucun titre dans la file d’attente.`,
        type: 'editreply'
    }, interaction);

    player.node.skipTo(track);

    client.succNormal({ 
        text: `La lecture est passée au titre **${number}**.`,
        type: 'editreply'
    }, interaction);
}

 