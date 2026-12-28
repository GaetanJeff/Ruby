const Discord = require('discord.js');
const getMusicQueue = require('../../assets/utils/musicQueue');

module.exports = async (client, interaction, args) => {
    const player = getMusicQueue(client, interaction);
    if (!player) return;

    const number = interaction.options.getNumber('number');
    const targetSong = player.tracks.at(number - 1);
    if (!Number.isInteger(number) || !targetSong) return client.errNormal({
        error: `Ce numéro ne correspond à aucun titre dans la file d’attente.`,
        type: 'editreply'
    }, interaction);

    player.node.remove(targetSong);

    client.succNormal({ 
        text: `**${targetSong.title}** a été retiré de la file d’attente.`,
        type: 'editreply'
    }, interaction);
}

 
