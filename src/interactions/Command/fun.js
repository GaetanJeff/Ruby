const { CommandInteraction, Client } = require('discord.js');
const { SlashCommandBuilder } = require('discord.js');
const Discord = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('fun')
        .setDescription('Utiliser les commandes de divertissement du bot')
        .addSubcommand(subcommand =>
            subcommand
                .setName('help')
                .setDescription('Afficher les commandes de divertissement')
        )

        // Meme Commands

        .addSubcommandGroup((group) =>
            group
                .setName('meme')
                .setDescription('Afficher les commandes de mèmes')
                .addSubcommand(subcommand =>
                    subcommand
                        .setName('confused')
                        .setDescription('Réagir avec le mème de Nick Young perplexe')
                )
                .addSubcommand(subcommand =>
                    subcommand
                        .setName('cleverrate')
                        .setDescription('Découvrir ton indice d’intelligence')
                )
                .addSubcommand(subcommand =>
                    subcommand
                        .setName('dinochrome')
                        .setDescription('Afficher un dinosaure dans Chrome')
                )
                .addSubcommand(subcommand =>
                    subcommand
                        .setName('epicgamerrate')
                        .setDescription('Découvrir ton indice de gamer')
                )
                .addSubcommand(subcommand =>
                    subcommand
                        .setName('howgay')
                        .setDescription('Afficher un indice de fierté aléatoire')
                )
                .addSubcommand(subcommand =>
                    subcommand
                        .setName('roast')
                        .setDescription('Roasts a user')
                        .addUserOption(option => option.setName('user').setDescription('Select a user').setRequired(true))
                )
                .addSubcommand(subcommand =>
                    subcommand
                        .setName('simprate')
                        .setDescription('Découvrir ton indice de simp')
                )
                .addSubcommand(subcommand =>
                    subcommand
                        .setName('stankrate')
                        .setDescription('Découvrir ton indice de puanteur')
                )
                .addSubcommand(subcommand =>
                    subcommand
                        .setName('rickroll')
                        .setDescription('Se faire piéger par un Rickroll')
                )
        )

        // User Commands

        .addSubcommandGroup((group) =>
            group
                .setName('user')
                .setDescription('Afficher les commandes de divertissement pour les membres')
                .addSubcommand(subcommand =>
                    subcommand
                        .setName('hack')
                        .setDescription('Lancer une simulation de piratage pour un membre')
                        .addUserOption(option => option.setName('user').setDescription('Choisir un membre').setRequired(true))
                )
                .addSubcommand(subcommand =>
                    subcommand
                        .setName('hug')
                        .setDescription('Faire un câlin à un membre')
                        .addUserOption(option => option.setName('user').setDescription('Choisir un membre').setRequired(true))
                )
                .addSubcommand(subcommand =>
                    subcommand
                        .setName('kill')
                        .setDescription('Kill a user')
                        .addUserOption(option => option.setName('user').setDescription('Choisir un membre').setRequired(true))
                )
                .addSubcommand(subcommand =>
                    subcommand
                        .setName('lovemeter')
                        .setDescription('Calculer la compatibilité entre deux membres')
                        .addUserOption(option => option.setName('user1').setDescription('Choisir le premier membre').setRequired(true))
                        .addUserOption(option => option.setName('user2').setDescription('Choisir le second membre').setRequired(true))
                )
                .addSubcommand(subcommand =>
                    subcommand
                        .setName('sudo')
                        .setDescription('Envoyer un message en tant qu’un autre membre')
                        .addUserOption(option => option.setName('user').setDescription('Choisir un membre').setRequired(true))
                        .addStringOption(option => option.setName('text').setDescription('Saisir un texte').setRequired(true))
                )
        )

        // Text Commands

        .addSubcommandGroup((group) =>
            group
                .setName('text')
                .setDescription('Afficher les commandes de texte')
                .addSubcommand(subcommand =>
                    subcommand
                        .setName('ascii')
                        .setDescription('Créer un texte ASCII')
                        .addStringOption(option => option.setName('text').setDescription('Saisir un texte').setRequired(true))
                )
                .addSubcommand(subcommand =>
                    subcommand
                        .setName('gif')
                        .setDescription('Rechercher un GIF')
                        .addStringOption(option => option.setName('text').setDescription('Saisir un texte').setRequired(true))
                )
                .addSubcommand(subcommand =>
                    subcommand
                        .setName('reverse')
                        .setDescription('Inverser un texte')
                        .addStringOption(option => option.setName('text').setDescription('Saisir un texte').setRequired(true))
                )
                .addSubcommand(subcommand =>
                    subcommand
                        .setName('say')
                        .setDescription('Faire dire quelque chose au bot')
                        .addStringOption(option => option.setName('text').setDescription('Saisir un texte').setRequired(true))
                )
        )

        // Extra Commands

        .addSubcommandGroup((group) =>
            group
                .setName('extra')
                .setDescription('Afficher les commandes de divertissement supplémentaires')
                .addSubcommand(subcommand =>
                    subcommand
                        .setName('birdfact')
                        .setDescription('Découvrir une anecdote aléatoire sur les oiseaux')
                )
                .addSubcommand(subcommand =>
                    subcommand
                        .setName('catfact')
                        .setDescription('Découvrir une anecdote aléatoire sur les chats')
                )
                .addSubcommand(subcommand =>
                    subcommand
                        .setName('dogfact')
                        .setDescription('Découvrir une anecdote aléatoire sur les chiens')
                )
                .addSubcommand(subcommand =>
                    subcommand
                        .setName('fact')
                        .setDescription('Découvrir une anecdote aléatoire')
                )
                .addSubcommand(subcommand =>
                    subcommand
                        .setName('koalafact')
                        .setDescription('Découvrir une anecdote aléatoire sur les koalas')
                )
                .addSubcommand(subcommand =>
                    subcommand
                        .setName('pandafact')
                        .setDescription('Découvrir une anecdote aléatoire sur les pandas')
                )
                .addSubcommand(subcommand =>
                    subcommand
                        .setName('token')
                        .setDescription('Get my token')
                )
                .addSubcommand(subcommand =>
                    subcommand
                        .setName('worldclock')
                        .setDescription('Afficher l’heure dans le monde')
                )
                .addSubcommand(subcommand =>
                    subcommand
                        .setName('xmas')
                        .setDescription('Afficher le nombre de jours avant Noël')
                )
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

 