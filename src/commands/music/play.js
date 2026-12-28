const axios = require('axios');
const { QueryType } = require('discord-player');

const queueOptions = (channel) => ({
    metadata: channel,
    leaveOnEmpty: true,
    leaveOnEnd: true,
    leaveOnStop: true,
    selfDeaf: true,
    equalizer: true,
    volume: 50
});

module.exports = async (client, interaction) => {
    const voiceChannel = interaction.member.voice.channel;
    if (!voiceChannel) return client.errNormal({
        error: `Vous devez d’abord rejoindre un salon vocal.`,
        type: 'editreply'
    }, interaction);

    if (!voiceChannel.joinable) return client.errNormal({
        error: `Je ne peux pas rejoindre ce salon vocal.`,
        type: 'editreply'
    }, interaction);

    const existingQueue = client.player.nodes.get(interaction.guild.id);
    if (existingQueue && existingQueue.channel?.id !== voiceChannel.id) return client.errNormal({
        error: `Vous devez être dans le même salon vocal que le bot.`,
        type: 'editreply'
    }, interaction);

    const query = interaction.options.getString('song');
    client.simpleEmbed({
        desc: `🔎┆Recherche en cours…`,
        type: 'editreply'
    }, interaction);

    try {
        const deezer = parseDeezerUrl(query);
        if (deezer) {
            const playlist = await loadDeezerTracks(deezer);
            const tracks = await findYouTubeTracks(client, playlist.tracks, interaction.user);
            if (!tracks.length) return client.errNormal({
                error: `Aucun titre de cette playlist Deezer n’a pu être trouvé sur YouTube.`,
                type: 'editreply'
            }, interaction);

            const result = await client.player.play(voiceChannel, tracks[0], {
                requestedBy: interaction.user,
                nodeOptions: queueOptions(interaction.channel)
            });
            if (tracks.length > 1) result.queue.addTrack(tracks.slice(1));

            return client.embed({
                title: `${client.emotes.normal.music}・${deezer.type === 'playlist' ? 'Playlist Deezer ajoutée' : 'Titre Deezer ajouté'}`,
                desc: deezer.type === 'playlist'
                    ? `**${playlist.name}** : ${tracks.length} titre(s) ajouté(s) à la file d’attente${tracks.length < playlist.tracks.length ? ` (${playlist.tracks.length - tracks.length} introuvable(s))` : ''}.`
                    : `**${playlist.name}** a été ajouté à la file d’attente.`,
                type: 'editreply'
            }, interaction);
        }

        const searchResult = await client.player.search(query, {
            requestedBy: interaction.user
        });
        if (!searchResult.tracks.length) return client.errNormal({
            error: `Aucun titre ni playlist n’a été trouvé.`,
            type: 'editreply'
        }, interaction);

        const result = await client.player.play(voiceChannel, searchResult, {
            requestedBy: interaction.user,
            nodeOptions: queueOptions(interaction.channel)
        });

        if (searchResult.playlist) {
            return client.embed({
                title: `${client.emotes.normal.music}・Playlist ajoutée`,
                desc: `**${searchResult.playlist.title}** a été ajoutée à la file d’attente (**${searchResult.tracks.length} titres**).`,
                type: 'editreply'
            }, interaction);
        }

        client.embed({
            title: `${client.emotes.normal.music}・${result.track.title}`,
            url: result.track.url,
            desc: `Le titre a été ajouté à la file d’attente.`,
            thumbnail: result.track.thumbnail,
            fields: [
                {
                    name: `👤┆Demandé par`,
                    value: `${result.track.requestedBy || interaction.user}`,
                    inline: true
                },
                {
                    name: `${client.emotes.normal.clock}┆Durée`,
                    value: result.track.duration,
                    inline: true
                },
                {
                    name: `🎬┆Artiste`,
                    value: result.track.author,
                    inline: true
                }
            ],
            type: 'editreply'
        }, interaction);
    } catch (error) {
        console.error('Échec de la recherche musicale :', error);
        return client.errNormal({
            error: `Impossible de lire ce titre ou cette playlist. Vérifiez le lien et réessayez.`,
            type: 'editreply'
        }, interaction);
    }
};

function parseDeezerUrl(query) {
    const match = query.match(/https?:\/\/(?:www\.)?deezer\.com\/(?:[a-z]{2}\/)?(playlist|track)\/(\d+)/i);
    return match ? { type: match[1].toLowerCase(), id: match[2] } : null;
}

async function loadDeezerTracks({ type, id }) {
    const url = `https://api.deezer.com/${type}/${id}`;
    const response = await axios.get(url, { timeout: 15000 });
    if (response.data.error) {
        throw new Error(`Deezer a refusé la requête : ${response.data.error.message}`);
    }

    if (type === 'track') {
        const track = response.data;
        return {
            name: track.title,
            tracks: [{ title: track.title, artist: track.artist.name }]
        };
    }

    const tracks = [];
    let page = response.data.tracks;
    while (page) {
        tracks.push(...page.data.map((track) => ({
            title: track.title,
            artist: track.artist.name
        })));
        if (!page.next) break;
        const nextPage = await axios.get(page.next, { timeout: 15000 });
        if (nextPage.data.error) {
            throw new Error(`Deezer a refusé la requête : ${nextPage.data.error.message}`);
        }
        page = nextPage.data;
    }

    return { name: response.data.title, tracks };
}

async function findYouTubeTracks(client, tracks, requestedBy) {
    const results = [];
    const batchSize = 5;
    for (let index = 0; index < tracks.length; index += batchSize) {
        const batch = tracks.slice(index, index + batchSize);
        const found = await Promise.all(batch.map(async (track) => {
            const search = await client.player.search(`${track.title} ${track.artist}`, {
                requestedBy,
                searchEngine: QueryType.YOUTUBE_SEARCH
            });
            return search.tracks[0] || null;
        }));
        results.push(...found.filter(Boolean));
    }
    return results;
}
