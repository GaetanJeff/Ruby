const { CommandInteraction, Client } = require('discord.js');
const { SlashCommandBuilder } = require('discord.js');
const Discord = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('games')
        .setDescription('Jouer aux jeux du bot')
        .addSubcommand(subcommand =>
            subcommand
                .setName('help') 
                .setDescription('Afficher les commandes de la catégorie des jeux')
        )
        .addSubcommand(subcommand =>
            subcommand
                .setName('8ball')
                .setDescription('Poser une question au bot')
                .addStringOption(option => option.setName('question').setDescription('La question que tu veux poser').setRequired(true))
        )
        .addSubcommand(subcommand =>
            subcommand
                .setName('fasttype')
                .setDescription('Entraîne-toi à taper plus vite'),
        )
        .addSubcommand(subcommand =>
            subcommand
                .setName('music-trivia')
                .setDescription('Jouer au quiz musical')
                .addNumberOption(option => option.setName('number').setDescription('Le nombre de titres').setRequired(true)),
        )
        .addSubcommand(subcommand =>
            subcommand
                .setName('roll')
                .setDescription('Lancer un dé'),
        )
        .addSubcommand(subcommand =>
            subcommand
                .setName('rps')
                .setDescription('Jouer à pierre-feuille-ciseaux contre le bot')
                .addStringOption(option =>
                    option.setName('option')
                        .setDescription('Choisis ton coup')
                        .setRequired(true)
                        .addChoices(
                            { name: '🪨 Pierre', value: 'rock' },
                            { name: '📃 Feuille', value: 'paper' },
                            { name: '✂️ Ciseaux', value: 'scissors' }
                        )
                )
        )
        .addSubcommand(subcommand =>
            subcommand
                .setName('skipword')
                .setDescription('Passer le mot en cours'),
        )
        .addSubcommand(subcommand =>
            subcommand
                .setName('snake')
                .setDescription('Jouer au jeu du serpent'),
        )
        .addSubcommand(subcommand =>
            subcommand
                .setName('trivia')
                .setDescription('Jouer au quiz de culture générale'),
        )
        .addSubcommand(subcommand =>
            subcommand
                .setName('willyoupressthebutton')
                .setDescription('Jouer à « Vas-tu appuyer sur le bouton ? »'),
        )
        .addSubcommand(subcommand =>
            subcommand
                .setName('wouldyourather')
                .setDescription('Jouer à « Tu préfères… »'),
        ),

    /** 
     * @param {Client} client
     * @param {CommandInteraction} interaction
     * @param {String[]} args
     */

    run: async (client, interaction, args) => {
        await interaction.deferReply({ fetchReply: true });
        client.loadSubcommands(client, interaction, args);
    },
};

 