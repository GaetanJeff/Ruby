const Discord = require('discord.js');
const {
    joinVoiceChannel,
    VoiceConnectionStatus,
    entersState
} = require('@discordjs/voice');
const fs = require('fs');
const TriviaPlayer = require('../../assets/utils/TriviaPlayer.js');

module.exports = async (client, interaction, args) => {

    const number = interaction.options.getNumber('number');

    if (!number || isNaN(number)) return client.errUsage({ usage: "music-trivia [nombre de titres]", type: 'editreply' }, interaction);

    const channel = interaction.member.voice.channel;
    if (!channel) return client.errNormal({ error: `Vous devez d’abord rejoindre un salon vocal.`, type: 'editreply' }, interaction);

    if (interaction.guild.members.me.voice.channel && interaction.member.voice.channel.id !== interaction.guild.members.me.voice.channel.id) return client.errNormal({ error: `Vous devez être dans le même salon vocal que le bot.`, type: 'editreply' }, interaction);

    if (interaction.client.player.nodes.get(interaction.guild.id)?.node.isPlaying()) return client.errNormal({ error: `Vous ne pouvez pas jouer pendant la lecture d’un titre.`, type: 'editreply' }, interaction);

    if (interaction.client.triviaManager.get(interaction.guildId)) return client.errNormal({ error: `Un quiz musical est déjà en cours.`, type: 'editreply' }, interaction);

    const jsonSongs = fs.readFileSync(
        './src/config/data/musictrivia.json',
        'utf8'
    );
    const videoDataArray = JSON.parse(jsonSongs).songs;

    const randomLinks = getRandom(videoDataArray, parseInt(number));
    interaction.client.triviaManager.set(
        interaction.guildId,
        new TriviaPlayer()
    );

    const triviaPlayer = interaction.client.triviaManager.get(
        interaction.guildId
    );

    randomLinks.forEach(link => {
        triviaPlayer.queue.push({
            url: link.url,
            singer: link.singer,
            title: link.title,
            channel
        });
    });

    const membersInChannel = interaction.member.voice.channel.members;

    membersInChannel.each(user => {
        if (user.user.bot) return;
        triviaPlayer.score.set(user.user.username, 0);
    });

    handleSubscription(interaction, triviaPlayer, client);
}

async function handleSubscription(interaction, player, client) {
    const queue = player.queue;
    let voiceChannel = queue[0].channel;

    const connection = joinVoiceChannel({
        channelId: voiceChannel.id,
        guildId: interaction.guild.id,
        adapterCreator: interaction.guild.voiceAdapterCreator
    });

    player.textChannel = interaction.channel;
    player.passConnection(connection);
    try {
        await entersState(player.connection, VoiceConnectionStatus.Ready, 10000);
    } catch (error) {
        connection.destroy();
        return client.emit("voiceError", error);
    }

    player.process(player.queue);

    client.embed({
        title: `🎶・Quiz musical`,
        desc: `Préparez-vous ! Écrivez « passer » pour passer un titre (le mot « skip » fonctionne aussi). Bonne chance !\n\n**Titres dans la file :** ${queue.length}\n**Durée d’écoute :** 30 secondes`,
        type: 'editreply'
    }, interaction);
}

function getRandom(arr, n) {
    var result = new Array(n),
        len = arr.length,
        taken = new Array(len);
    if (n > len)
        throw new RangeError('getRandom: More elements taken than available!');
    while (n--) {
        var x = Math.floor(Math.random() * len);
        result[n] = arr[(x in taken) ? taken[x] : x];
        taken[x] = (--len in taken) ? taken[len] : len;
    }
    return result;
}

 