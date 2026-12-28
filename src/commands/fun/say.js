const Discord = require('discord.js');

module.exports = async (client, interaction, args) => {    
    const text = interaction.options.getString('text');

    if (text.length >= 2000) return client.errNormal({ 
        error: "Le texte ne peut pas dépasser 2 000 caractères !",
        type: 'editreply' 
    }, interaction);

    await interaction.channel.send({ content: client.removeMentions(text) }).then(() => {
        client.succNormal({
            text: `Message envoyé avec succès.`,
            type: 'ephemeraledit'
        }, interaction)
    })
}

 