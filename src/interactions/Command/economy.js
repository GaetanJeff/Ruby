const { CommandInteraction, Client } = require('discord.js');
const { SlashCommandBuilder } = require('discord.js');
const Discord = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('economy')
        .setDescription('Jouer au jeu d’économie de ton serveur')
        .addSubcommand(subcommand =>
            subcommand
                .setName('help')
                .setDescription('Afficher les commandes de la catégorie économie')
        )
        .addSubcommand(subcommand =>
            subcommand
                .setName('additem')
                .setDescription('Ajouter un rôle à la boutique')
                .addRoleOption(option => option.setName('role').setDescription('Choisir un rôle').setRequired(true))
                .addNumberOption(option => option.setName('amount').setDescription('Saisir un montant').setRequired(true))

        )
        .addSubcommand(subcommand =>
            subcommand
                .setName('addmoney')
                .setDescription('Ajouter de l’argent à un membre')
                .addUserOption(option => option.setName('user').setDescription('Choisir un membre').setRequired(true))
                .addNumberOption(option => option.setName('amount').setDescription('Saisir un montant').setRequired(true))
        )
        .addSubcommand(subcommand =>
            subcommand
                .setName('balance')
                .setDescription('Consulter un solde')
                .addUserOption(option => option.setName('user').setDescription('Choisir un membre').setRequired(false))
        )
        .addSubcommand(subcommand =>
            subcommand
                .setName('beg')
                .setDescription('Mendier de l’argent')
        )
        .addSubcommand((subcommand) =>
            subcommand
                .setName('buy')
                .setDescription('Acheter un article dans la boutique du bot')

        )
        .addSubcommand(subcommand =>
            subcommand
                .setName('clear')
                .setDescription('Réinitialiser l’économie du serveur')
        )
        .addSubcommand(subcommand =>
            subcommand
                .setName('crime')
                .setDescription('Commettre un délit')
        )
        .addSubcommand(subcommand =>
            subcommand
                .setName('daily')
                .setDescription('Récupérer ta récompense quotidienne')
        )
        .addSubcommand(subcommand =>
            subcommand
                .setName('deleteitem')
                .setDescription('Retirer un rôle de la boutique')
                .addRoleOption(option => option.setName('role').setDescription('Choisir un rôle').setRequired(true))
        )
        .addSubcommand(subcommand =>
            subcommand
                .setName('deposit')
                .setDescription('Déposer de l’argent à la banque')
                .addNumberOption(option => option.setName('amount').setDescription('Saisir un montant').setRequired(true))
        )
        .addSubcommand(subcommand =>
            subcommand
                .setName('fish')
                .setDescription('Pêcher un poisson')
        )
        .addSubcommand(subcommand =>
            subcommand
                .setName('hourly')
                .setDescription('Récupérer ta récompense horaire')
        )
        .addSubcommand(subcommand =>
            subcommand
                .setName('hunt')
                .setDescription('Chasser un animal')
        )
        .addSubcommand(subcommand =>
            subcommand
                .setName('monthly')
                .setDescription('Récupérer ta récompense mensuelle')
        )
        .addSubcommand(subcommand =>
            subcommand
                .setName('pay')
                .setDescription('Envoyer de l’argent à un membre')
                .addUserOption(option => option.setName('user').setDescription('Choisir un membre').setRequired(true))
                .addNumberOption(option => option.setName('amount').setDescription('Saisir un montant').setRequired(true))
        )
        .addSubcommand(subcommand =>
            subcommand
                .setName('present')
                .setDescription('Récupérer ton cadeau hebdomadaire')
        )
        .addSubcommand(subcommand =>
            subcommand
                .setName('removemoney')
                .setDescription('Retirer de l’argent à un membre')
                .addUserOption(option => option.setName('user').setDescription('Choisir un membre').setRequired(true))
                .addNumberOption(option => option.setName('amount').setDescription('Saisir un montant').setRequired(true))
        )
        .addSubcommand(subcommand =>
            subcommand
                .setName('rob')
                .setDescription('Voler un membre')
                .addUserOption(option => option.setName('user').setDescription('Choisir un membre').setRequired(true))
        )
        .addSubcommand(subcommand =>
            subcommand
                .setName('store')
                .setDescription('Afficher la boutique du serveur')
        )
        .addSubcommand(subcommand =>
            subcommand
                .setName('weekly')
                .setDescription('Récupérer ta récompense hebdomadaire')
        )
        .addSubcommand(subcommand =>
            subcommand
                .setName('withdraw')
                .setDescription('Retirer de l’argent de la banque')
                .addNumberOption(option => option.setName('amount').setDescription('Saisir un montant').setRequired(true))
        )
        .addSubcommand(subcommand =>
            subcommand
                .setName('work')
                .setDescription('Aller travailler')
        )
        .addSubcommand(subcommand =>
            subcommand
                .setName('yearly')
                .setDescription('Récupérer ta récompense annuelle')
        )
        .addSubcommand(subcommand =>
            subcommand
                .setName('leaderboard')
                .setDescription('Afficher le classement économique')
                .addStringOption(option =>
                    option.setName('type')
                        .setDescription('Choisir le type de classement')
                        .setRequired(true)
                        .addChoices(
                            {name: 'Argent liquide', value: 'money'},
                            {name: 'Banque', value: 'bank'}
                        )
                )
        )
    ,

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

 