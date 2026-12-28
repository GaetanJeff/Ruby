const assert = require('node:assert/strict');
const { test } = require('node:test');
const axios = require('axios');
const play = require('../src/commands/music/play');

function createContext(query) {
    const tracks = [];
    const embeds = [];
    const errors = [];
    const queue = { addTrack: (items) => tracks.push(...items) };
    const interaction = {
        member: { voice: { channel: { id: 'voice', joinable: true } } },
        guild: { id: 'guild' },
        channel: { id: 'text' },
        user: { id: 'user' },
        options: { getString: () => query }
    };
    const client = {
        emotes: { normal: { music: '🎵' } },
        player: {
            nodes: { get: () => null },
            search: async (term) => ({ tracks: [{ title: term, url: term }], playlist: null }),
            play: async (_channel, track) => ({ track, queue })
        },
        simpleEmbed: () => {},
        embed: (data) => embeds.push(data),
        errNormal: (data) => errors.push(data.error)
    };
    return { client, interaction, tracks, embeds, errors };
}

test('ajoute une playlist Spotify avec son nombre de titres', async () => {
    const context = createContext('https://open.spotify.com/playlist/example');
    const playlistTracks = [{ title: 'Premier titre' }, { title: 'Deuxième titre' }];
    context.client.player.search = async () => ({
        tracks: playlistTracks,
        playlist: { title: 'Ma playlist' }
    });

    await play(context.client, context.interaction);

    assert.equal(context.errors.length, 0);
    assert.match(context.embeds[0].desc, /Ma playlist/);
    assert.match(context.embeds[0].desc, /2 titres/);
});

test('importe une playlist Deezer puis recherche les titres sur YouTube', async (t) => {
    const context = createContext('https://www.deezer.com/fr/playlist/123');
    const originalGet = axios.get;
    t.after(() => { axios.get = originalGet; });
    axios.get = async () => ({
        data: {
            title: 'Ma playlist Deezer',
            tracks: {
                data: [
                    { title: 'Premier titre', artist: { name: 'Artiste A' } },
                    { title: 'Deuxième titre', artist: { name: 'Artiste B' } }
                ],
                next: null
            }
        }
    });

    await play(context.client, context.interaction);

    assert.equal(context.tracks.length, 1);
    assert.match(context.embeds[0].desc, /Ma playlist Deezer/);
    assert.match(context.embeds[0].desc, /2 titre/);
});

test('signale les playlists sans résultat YouTube', async (t) => {
    const context = createContext('https://www.deezer.com/playlist/123');
    const originalGet = axios.get;
    t.after(() => { axios.get = originalGet; });
    axios.get = async () => ({
        data: {
            title: 'Vide',
            tracks: { data: [{ title: 'Introuvable', artist: { name: 'Artiste' } }], next: null }
        }
    });
    context.client.player.search = async () => ({ tracks: [], playlist: null });

    await play(context.client, context.interaction);

    assert.match(context.errors[0], /Aucun titre/);
});
