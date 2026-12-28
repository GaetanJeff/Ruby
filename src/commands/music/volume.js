const Discord = require('discord.js');
const getMusicQueue = require('../../assets/utils/musicQueue');

module.exports = async (client, interaction, args) => {
    const player = getMusicQueue(client, interaction);
    if (!player) return;

    let amount = interaction.options.getNumber('amount');

    if (!amount) return client.simpleEmbed({
        desc: `${client.emotes.normal.volume}┆Le volume actuel est de **${player.node.volume} %**`,
        type: 'editreply'
    }, interaction);

    if (isNaN(amount) || amount === 'Infinity') return client.errNormal({
        text: `Veuillez saisir un nombre valide.`,
        type: 'editreply'
    }, interaction);

    if (Math.round(parseInt(amount)) < 1 || Math.round(parseInt(amount)) > 1000) return client.errNormal({
        text: "Le volume ne peut pas dépasser 1 000 %.",
        type: 'editreply'
    }, interaction);

    player.node.setVolume(parseInt(amount))

    client.succNormal({
        text: `Le volume est réglé sur **${amount} %**.`,
        type: 'editreply'
    }, interaction);
}

 