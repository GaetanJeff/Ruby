
module.exports = async (client, interaction, args) => {
    var result = Math.ceil(Math.random() * 100);

    client.embed({
        title: `👀・Indice de simp`,
        desc: `Ton indice de simp est de ${result} % !`,
        type: 'editreply'
    }, interaction)
}

 