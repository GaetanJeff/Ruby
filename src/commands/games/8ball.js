const Discord = require('discord.js');

module.exports = async (client, interaction, args) => {

    const question = interaction.options.getString('question');

    var antwoorden = [
        "Oui !",
        "Malheureusement, non.",
        "Tu as tout à fait raison !",
        "Non, désolé.",
        "Je suis d’accord.",
        "Aucune idée !",
        "Je ne suis pas si intelligent…",
        "Mes sources disent que non.",
        "C’est certain.",
        "Tu peux compter dessus.",
        "Probablement pas.",
        "Tout indique que non.",
        "Sans aucun doute.",
        "Absolument.",
        "Je ne sais pas."
    ];
    var resultaat = Math.floor((Math.random() * antwoorden.length));

    client.embed({
        title: `${client.emotes.normal.ball}・8ball`,
        desc: `Voici la réponse à ta question !`,
        fields: [
            {
                name: `💬┆Ta question`,
                value: `\`\`\`${question}\`\`\``,
                inline: false
            },
            {
                name: `🤖┆Réponse du bot`,
                value: `\`\`\`${antwoorden[resultaat]}\`\`\``,
                inline: false
            }
        ],
        type: 'editreply'
    }, interaction);
}

 