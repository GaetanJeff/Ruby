const Discord = require('discord.js');
const getMusicQueue = require('../../assets/utils/musicQueue');

module.exports = async (client, interaction, args) => {
    const player = getMusicQueue(client, interaction);
    if (!player) return;

    const levels = {
        0: 0.0,
        1: 0.50,
        2: 1.0,
        3: 2.0,
    };

    let level = interaction.options.getString('level');

    const bands = Array.from({ length: 15 }, (_, band) => ({
        band,
        gain: band < 5 ? levels[level] : 0
    }));

    if (!player.filters.equalizer) return client.errNormal({
        error: `L’égaliseur n’est pas disponible pour ce lecteur.`,
        type: 'editreply'
    }, interaction);
    player.filters.equalizer.setEQ(bands);

    client.succNormal({
        text: `Niveau des basses réglé sur **${level}**.`,
        type: 'editreply'
    }, interaction);
}

 