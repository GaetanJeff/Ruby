
module.exports = async (client, interaction, args) => {

    const user1 = interaction.options.getUser('user1');
    const user2 = interaction.options.getUser('user2');

    if (!user1 || !user2) return client.errUsage({ usage: "lovemeter [membre 1] [membre 2]", type: 'editreply' }, interaction);
    if (user1 == user2) return client.errNormal({ error: "Choisis deux personnes différentes !", type: 'editreply' }, interaction);

    var result = Math.ceil(Math.random() * 100);

    client.embed({
        title: `${client.emotes.normal.heart}・Compatibilité amoureuse`,
        desc: "Découvre votre compatibilité !",
        fields: [
            {
                name: "Name 1",
                value: `${user1}`,
                inline: true,
            },
            {
                name: "Name 2",
                value: `${user2}`,
                inline: true,
            },
            {
                name: "Result",
                value: `**${user2}** and **${user2}** match **${result}%**`,
                inline: false,
            },
        ],
        type: 'editreply'
    }, interaction)
}

     