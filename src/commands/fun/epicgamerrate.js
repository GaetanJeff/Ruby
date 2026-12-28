
module.exports = async (client, interaction, args) => {
    var result = Math.ceil(Math.random() * 100);

    client.embed({
        title: `🎮・Indice de gamer`,
        desc: `Ton indice de gamer est de ${result} % !`,
        type: 'editreply'
    }, interaction)
}

 