const Discord = require('discord.js');

module.exports = (client, queue) => {
    const channel = queue.metadata;
    client.errNormal({
        error: "La file d’attente est vide. Je quitte le salon vocal."
    }, channel)
};