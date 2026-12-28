module.exports = (client, interaction, requireCurrentTrack = true) => {
    const voiceChannel = interaction.member.voice.channel;
    if (!voiceChannel) {
        client.errNormal({
            error: `Vous devez d’abord rejoindre un salon vocal.`,
            type: 'editreply'
        }, interaction);
        return null;
    }

    const queue = client.player.nodes.get(interaction.guild.id);
    if (queue && queue.channel?.id !== voiceChannel.id) {
        client.errNormal({
            error: `Vous devez être dans le même salon vocal que le bot.`,
            type: 'editreply'
        }, interaction);
        return null;
    }

    if (requireCurrentTrack && !queue?.currentTrack) {
        client.errNormal({
            error: `Aucun titre n’est en cours de lecture sur ce serveur.`,
            type: 'editreply'
        }, interaction);
        return null;
    }

    return queue;
};
