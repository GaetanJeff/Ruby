const Discord = require('discord.js');
const getMusicQueue = require('../../assets/utils/musicQueue');

const forHumans = require("../../assets/utils/forhumans.js");

module.exports = async (client, interaction, args) => {
    const player = getMusicQueue(client, interaction);
    if (!player) return;

    const track = player.currentTrack;
    const musicLength = track.live ? null : track.durationMS;
    const nowTime = player.node.streamTime;

    const bar = musicLength ? await createProgressBar(musicLength, nowTime) : 'EN DIRECT';

    client.embed({
        title: `${client.emotes.normal.music}・${track.title}`,
        url: track.url,
        thumbnail: track.thumbnail || '',
        fields: [
            {
                name: `👤┆Demandé par`,
                value: `${track.requestedBy || interaction.user}`,
                inline: true
            },
            {
                name: `${client.emotes.normal.clock}┆Durée`,
                value: track.live ? `En direct` : `<t:${Math.floor((Date.now() + Math.max(0, musicLength - nowTime)) / 1000)}:f>`,
                inline: true
            },
            {
                name: `${client.emotes.normal.volume}┆Volume`,
                value: `${player.node.volume}%`,
                inline: true
            },
            {
                name: `${client.emotes.normal.music}┆Progression`,
                value: `${formatDuration(nowTime)} ┃ ` +
                    bar +
                    ` ┃ ${track.duration}`,
                inline: false
            }
        ],
        type: 'editreply'
    }, interaction)
}

function formatDuration(milliseconds) {
    const totalSeconds = Math.floor(milliseconds / 1000);
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    return [hours, minutes, seconds].map((part) => String(part).padStart(2, '0')).join(':');
}

async function createProgressBar(total, current, size = 10, line = '▬', slider = '🔘') {
    if (current > total) {
        const bar = line.repeat(size + 2);
        const percentage = (current / total) * 100;
        return [bar, percentage];
    } else {
        const percentage = current / total;
        const progress = Math.round((size * percentage));

        if (progress > 1 && progress < 10) {
            const emptyProgress = size - progress;
            const progressText = line.repeat(progress).replace(/.$/, slider);
            const emptyProgressText = line.repeat(emptyProgress);
            const bar = progressText + emptyProgressText;
            return [bar];
        }
        else if (progress < 1 || progress == 1) {
            const emptyProgressText = line.repeat(9);
            const bar = "🔘" + emptyProgressText;
            return [bar];
        }

        else if (progress > 10 || progress == 10) {
            const emptyProgressText = line.repeat(9);
            const bar = emptyProgressText + "🔘";
            return [bar];
        }
    }
}

 