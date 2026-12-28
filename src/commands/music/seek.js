const Discord = require('discord.js');
const getMusicQueue = require('../../assets/utils/musicQueue');

const forHumans = require("../../assets/utils/forhumans.js");

module.exports = async (client, interaction, args) => {
    const player = getMusicQueue(client, interaction);
    if (!player) return;

    const number = interaction.options.getNumber('time');
    const track = player.currentTrack;
    if (track.live || !Number.isFinite(number) || number < 0 || number * 1000 >= track.durationMS) {
        return client.errNormal({
            error: `La position doit être comprise entre 0 et la durée du titre.`,
            type: 'editreply'
        }, interaction);
    }

    await player.node.seek(number * 1000);
    const nowTime = player.node.streamTime;
    const musicLength = track.durationMS;

    const bar = await createProgressBar(musicLength, nowTime);

    client.succNormal({
        text: `Lecture déplacée à ${format(Number(number) * 1000)}.`,
        fields: [
            {
                name: `${client.emotes.normal.music}┆Progression`,
                value: `${format(nowTime)} ┃ ` +
                    bar +
                ` ┃ ${track.duration}`,
                inline: false
            }
        ],
        type: 'editreply'
    }, interaction)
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

function format(millis) {
    try {
        var h = Math.floor(millis / 3600000),
            m = Math.floor(millis / 60000),
            s = ((millis % 60000) / 1000).toFixed(0);
        if (h < 1) return (m < 10 ? "0" : "") + m + ":" + (s < 10 ? "0" : "") + s ;
        else return (h < 10 ? "0" : "") + h + ":" + (m < 10 ? "0" : "") + m + ":" + (s < 10 ? "0" : "") + s;
    } catch (e) {
        console.log(String(e.stack).bgRed)
    }
}

 