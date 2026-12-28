
module.exports = async (client, interaction, args) => {

    var result = Math.ceil(Math.random() * 100);

    client.embed({
        title: `💡・Indice d’intelligence`,
        desc: `Ton indice d’intelligence est de ${result} % !`,
        type: 'editreply'
    }, interaction)
}

 