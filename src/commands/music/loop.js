const Discord = require('discord.js');
const { QueueRepeatMode } = require('discord-player');
const getMusicQueue = require('../../assets/utils/musicQueue');

module.exports = async (client, interaction, args) => {
    const player = getMusicQueue(client, interaction);
    if (!player) return;

    const trackRepeat = player.repeatMode === QueueRepeatMode.TRACK ? QueueRepeatMode.OFF : QueueRepeatMode.TRACK;
    player.setRepeatMode(trackRepeat);

    client.succNormal({
        text: `La répétition du titre est **${trackRepeat === QueueRepeatMode.TRACK ? 'activée' : 'désactivée'}**.`,
        type: 'editreply'
    }, interaction);
}

 