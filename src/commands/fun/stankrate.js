
module.exports = async (client, interaction, args) => {
    var result = Math.ceil(Math.random() * 100);

    client.embed({
        title: `💨・Indice de puanteur`,
        desc: `Ton indice de puanteur est de ${result} % !`,
        type: 'editreply'
    }, interaction)
}

 