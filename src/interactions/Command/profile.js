const { CommandInteraction, Client } = require('discord.js');
const { SlashCommandBuilder } = require('discord.js');
const Discord = require('discord.js');
const ms = require('ms');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('profile')
        .setDescription('Créer et gérer ton profil')
        .addSubcommand(subcommand =>
            subcommand
                .setName('help')
                .setDescription('Afficher les commandes de profil')
        )
        .addSubcommand(subcommand =>
            subcommand
                .setName('create')
                .setDescription('Créer ton profil')
        ).addSubcommand(subcommand =>
            subcommand
                .setName('delete')
                .setDescription('Supprimer ton profil')
        ).
        addSubcommand(subcommand =>
            subcommand
                .setName('profile')
                .setDescription('Afficher un profil')
                .addUserOption((option) =>
                    option.setName('user').setDescription('Choisir le membre dont afficher le profil').setRequired(false),
                )
        ).
        addSubcommand(subcommand =>
            subcommand
                .setName('aboutme')
                .setDescription('Modifier ta présentation')
                .addStringOption(option => option.setName('text').setDescription('Saisir ta présentation').setRequired(true))
        ).
        addSubcommand(subcommand =>
            subcommand
                .setName('age')
                .setDescription('Modifier ton âge')
                .addNumberOption(option => option.setName('number').setDescription('Saisir un nombre').setRequired(true))
        ).
        addSubcommand(subcommand =>
            subcommand
                .setName('bday')
                .setDescription('Modifier ta date d’anniversaire')
                .addStringOption(option => option.setName('bday').setDescription('Saisir le jour et le mois').setRequired(true))
        )

        .addSubcommandGroup((group) =>
            group
                .setName('actor')
                .setDescription('Gérer tes acteurs préférés')
                .addSubcommand((subcommand) =>
                    subcommand
                        .setName('addactor')
                        .setDescription('Ajouter un acteur préféré')
                        .addStringOption(option => option.setName('actor').setDescription('Saisir le nom de l’acteur').setRequired(true)),
                )
                .addSubcommand((subcommand) =>
                    subcommand
                        .setName('delactor')
                        .setDescription('Retirer un acteur préféré')
                        .addStringOption(option => option.setName('actor').setDescription('Saisir le nom de l’acteur').setRequired(true)),
                )
        ).
        addSubcommandGroup((group) =>
            group
                .setName('artist')
                .setDescription('Gérer tes artistes préférés')
                .addSubcommand((subcommand) =>
                    subcommand
                        .setName('addartist')
                        .setDescription('Ajouter un artiste préféré')
                        .addStringOption(option => option.setName('artist').setDescription('Saisir le nom de l’artiste').setRequired(true)),
                )
                .addSubcommand((subcommand) =>
                    subcommand
                        .setName('delartist')
                        .setDescription('Retirer un artiste préféré')
                        .addStringOption(option => option.setName('artist').setDescription('Saisir le nom de l’artiste').setRequired(true)),
                )
        ).
        addSubcommand(subcommand =>
            subcommand
                .setName('color')
                .setDescription('Modifier ta couleur préférée')
                .addStringOption(option => option.setName('color').setDescription('Saisir une couleur hexadécimale').setRequired(true)),

        ).addSubcommandGroup((group) =>
            group
                .setName('food')
                .setDescription('Gérer tes aliments préférés')
                .addSubcommand((subcommand) =>
                    subcommand
                        .setName('addfood')
                        .setDescription('Ajouter un aliment préféré')
                        .addStringOption(option => option.setName('food').setDescription('Saisir le nom de l’aliment').setRequired(true)),
                )
                .addSubcommand((subcommand) =>
                    subcommand
                        .setName('delfood')
                        .setDescription('Retirer un aliment préféré')
                        .addStringOption(option => option.setName('food').setDescription('Saisir le nom de l’aliment').setRequired(true)),
                )
        ).addSubcommandGroup((group) =>
            group
                .setName('movie')
                .setDescription('Gérer tes films préférés')
                .addSubcommand((subcommand) =>
                    subcommand
                        .setName('addmovie')
                        .setDescription('Ajouter un film préféré')
                        .addStringOption(option => option.setName('movie').setDescription('Saisir le titre du film').setRequired(true)),
                )
                .addSubcommand((subcommand) =>
                    subcommand
                        .setName('delmovie')
                        .setDescription('Retirer un film préféré')
                        .addStringOption(option => option.setName('movie').setDescription('Saisir le titre du film').setRequired(true)),
                )
        ).addSubcommandGroup((group) =>
            group
                .setName('pet')
                .setDescription('Gérer tes animaux préférés')
                .addSubcommand((subcommand) =>
                    subcommand
                        .setName('addpet')
                        .setDescription('Ajouter un animal préféré')
                        .addStringOption(option => option.setName('pet').setDescription('Saisir le nom de l’animal').setRequired(true)),
                )
                .addSubcommand((subcommand) =>
                    subcommand
                        .setName('delpet')
                        .setDescription('Retirer un animal préféré')
                        .addStringOption(option => option.setName('pet').setDescription('Saisir le nom de l’animal').setRequired(true)),
                )
        ).addSubcommandGroup((group) =>
            group
                .setName('song')
                .setDescription('Gérer tes titres préférés')
                .addSubcommand((subcommand) =>
                    subcommand
                        .setName('addsong')
                        .setDescription('Ajouter un titre préféré')
                        .addStringOption(option => option.setName('song').setDescription('Saisir le titre de la chanson').setRequired(true)),
                )
                .addSubcommand((subcommand) =>
                    subcommand
                        .setName('delsong')
                        .setDescription('Retirer un titre préféré')
                        .addStringOption(option => option.setName('song').setDescription('Saisir le titre de la chanson').setRequired(true)),
                )
        ).
        addSubcommand(subcommand =>
            subcommand
                .setName('gender')
                .setDescription('Modifier ton genre')

        ).addSubcommandGroup((group) =>
            group
                .setName('hobbies')
                .setDescription('Gérer tes loisirs préférés')
                .addSubcommand((subcommand) =>
                    subcommand
                        .setName('addhobby')
                        .setDescription('Ajouter un loisir préféré')
                        .addStringOption(option => option.setName('hobby').setDescription('Saisir le nom du loisir').setRequired(true)),
                )
                .addSubcommand((subcommand) =>
                    subcommand
                        .setName('delhobby')
                        .setDescription('Retirer un loisir préféré')
                        .addStringOption(option => option.setName('hobby').setDescription('Saisir le nom du loisir').setRequired(true)),
                )
        ).
        addSubcommand(subcommand =>
            subcommand
                .setName('origin')
                .setDescription('Modifier ton origine')
                .addStringOption(option => option.setName('country').setDescription('Saisir un pays').setRequired(true))
        ).
        addSubcommand(subcommand =>
            subcommand
                .setName('status')
                .setDescription('Modifier ton statut')
                .addStringOption(option => option.setName('text').setDescription('Saisir un statut').setRequired(true))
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

 