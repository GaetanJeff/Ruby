const { CommandInteraction, Client } = require('discord.js');
const { SlashCommandBuilder } = require('discord.js');
const Discord = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('music')
        .setDescription('Écouter de la musique')
        .addSubcommand(subcommand =>
            subcommand
                .setName('help')
                .setDescription('Afficher les commandes de musique')
        )
        .addSubcommand(subcommand =>
            subcommand
                .setName('bassboost')
                .setDescription('Régler le niveau des basses')
                .addStringOption(option =>
                    option.setName('level')
                        .setDescription('Niveau des basses')
                        .setRequired(true)
                        .addChoices(
                            { name: '0', value: '0' },
                            { name: '1', value: '1' },
                            { name: '2', value: '2' },
                            { name: '3', value: '3' }
                        )
                )
        )
        .addSubcommand(subcommand =>
            subcommand
                .setName('play')
                .setDescription('Lire un titre ou une playlist')
                .addStringOption(option => option.setName('song').setDescription('Nom, URL de titre ou lien de playlist').setRequired(true))
        )
        .addSubcommand(subcommand =>
            subcommand
                .setName('clear')
                .setDescription('Vider la file d’attente')
        )
        .addSubcommand(subcommand =>
            subcommand
                .setName('loop')
                .setDescription('Activer ou désactiver la répétition')
        )
        .addSubcommand(subcommand =>
            subcommand
                .setName('lyrics')
                .setDescription('Afficher les paroles d’un titre')
                .addStringOption(option => option.setName('song').setDescription('Nom du titre'))
        )
        .addSubcommand(subcommand =>
            subcommand
                .setName('playing')
                .setDescription('Afficher le titre en cours')
        )
        .addSubcommand(subcommand =>
            subcommand
                .setName('pause')
                .setDescription('Mettre la musique en pause')
        )
        .addSubcommand(subcommand =>
            subcommand
                .setName('previous')
                .setDescription('Lire le titre précédent')
        )
        .addSubcommand(subcommand =>
            subcommand
                .setName('queue')
                .setDescription('Afficher la file d’attente')
        )
        .addSubcommand(subcommand =>
            subcommand
                .setName('resume')
                .setDescription('Reprendre la musique')
        )
        .addSubcommand(subcommand =>
            subcommand
                .setName('remove')
                .setDescription('Retirer un titre de la file')
                .addNumberOption(option => option.setName('number').setDescription('Numéro du titre').setRequired(true))
        )
        .addSubcommand(subcommand =>
            subcommand
                .setName('seek')
                .setDescription('Avancer ou reculer dans le titre')
                .addNumberOption(option => option.setName('time').setDescription('Nouvelle position en secondes').setRequired(true))
        )
        .addSubcommand(subcommand =>
            subcommand
                .setName('shuffle')
                .setDescription('Mélanger la file d’attente')
        )
        .addSubcommand(subcommand =>
            subcommand
                .setName('skip')
                .setDescription('Passer au titre suivant')
        )
        .addSubcommand(subcommand =>
            subcommand
                .setName('skipto')
                .setDescription('Passer à un titre de la file')
                .addNumberOption(option => option.setName('number').setDescription('Numéro du titre').setRequired(true))
        )
        .addSubcommand(subcommand =>
            subcommand
                .setName('stop')
                .setDescription('Arrêter la musique')
        )
        .addSubcommand(subcommand =>
            subcommand
                .setName('volume')
                .setDescription('Régler le volume')
                .addNumberOption(option => option.setName('amount').setDescription('Nouveau volume'))
        ),

    /** 
     * @param {Client} client
     * @param {CommandInteraction} interaction
     * @param {String[]} args
     */

    run: async (client, interaction, args) => {
        await interaction.deferReply({ fetchReply: true });
        client.checkBotPerms({
            flags: [Discord.PermissionsBitField.Flags.Connect, Discord.PermissionsBitField.Flags.Speak],
            perms: [Discord.PermissionsBitField.Flags.Connect, Discord.PermissionsBitField.Flags.Speak]
        }, interaction)

        client.loadSubcommands(client, interaction, args);
    },
};


 