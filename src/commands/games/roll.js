const Discord = require('discord.js');

module.exports = async (client, interaction, args) => {
    var result = Math.ceil(Math.random() * 6);

    client.embed({
        title: `🎲・Lancer de dé`,
        desc: `Tu as obtenu ${result}.`,
        type: 'editreply'
    }, interaction);
}

 