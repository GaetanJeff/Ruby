
module.exports = async (client, interaction, args) => {
    var result = Math.ceil(Math.random() * 100);

    client.embed({
        title: `🏳️‍🌈・Indice de fierté`,
        desc: `Ton indice de fierté est de ${result} % !`,
        type: 'editreply'
    }, interaction)
}

 