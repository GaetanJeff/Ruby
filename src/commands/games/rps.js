const Discord = require('discord.js');

module.exports = async (client, interaction, args) => {
    const option = interaction.options.getString("option");

    const options = ["rock", "paper", "scissors"];
    const result = options[Math.floor(Math.random() * options.length)];
    const frenchOptions = { rock: 'pierre', paper: 'feuille', scissors: 'ciseaux' };
    const outcomes = {
        rock: { paper: 'Tu as perdu !', scissors: 'Tu as gagné !', rock: 'Égalité !' },
        paper: { paper: 'Égalité !', scissors: 'Tu as perdu !', rock: 'Tu as gagné !' },
        scissors: { paper: 'Tu as gagné !', scissors: 'Égalité !', rock: 'Tu as perdu !' }
    };
    const message = outcomes[option]?.[result];
    if (!message) return;

    return client.embed({
        title: `${client.emotes.normal.paper}・Pierre-feuille-ciseaux`,
        desc: `J’ai choisi ${frenchOptions[result]}. ${message}`,
        type: 'editreply'
    }, interaction);
}

 