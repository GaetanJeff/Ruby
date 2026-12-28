const Discord = require('discord.js');

let timeLength = 50000;
const formatDuration = (duration) => {
    const seconds = Math.ceil(duration / 1000);
    return `${seconds} seconde${seconds > 1 ? 's' : ''}`;
};

module.exports = async (client, interaction, args) => {

    let list = `Comme nous étions perdus, nous avons dû rebrousser chemin.
    Il joue dans un groupe de garçons, ce qui est plutôt étrange pour un serpent.
    Un canard mort ne vole pas à reculons.
    Ne piétine pas mon jardin en prétendant aider mes plantes à pousser.
    Son cri a fait taire les adolescents turbulents.
    Les membres de l’équipe étaient difficiles à distinguer avec leurs queues de cheval identiques.
    J’ai entendu dire que Nancy est très jolie.
    Les colonies naturistes boudent les vêtements en feuilles de figuier.
    Une chanson peut illuminer ou gâcher la journée, si on la laisse nous atteindre.
    Elle trouvait ironique qu’on lui demande de changer tout en l’acceptant telle qu’elle est.
    Le passe-temps préféré de mon oncle était de fabriquer des voitures en nouilles.
    Finalement, il a compris qu’il pouvait voir les sons et entendre les mots.
    Cherche une recette de soupe au poulet sur Internet.
    Gary n’a pas tardé à comprendre que les cambrioleurs étaient des amateurs.
    Comment t’es-tu blessé ?
    Il était évident qu’elle avait chaud, qu’elle transpirait et qu’elle était fatiguée.
    Il semblait complètement perplexe.
    L’amour, ce n’est pas comme une pizza.
    Il était dangereux de conduire avec lui : il prenait les cônes de sécurité pour un parcours de slalom.
    En attendant que la douche chauffe, il a remarqué que l’eau changeait de température.
    Salutations de la galaxie MACS0647-JD, notre petit coin de l’univers.
    Le monde a beaucoup changé au cours des dix dernières années.
    En entrant dans l’église, il a entendu quelqu’un murmurer au téléphone.
    Je dois réfléchir à mon existence et me demander si je suis vraiment réel.
    Hier, le temps était idéal pour faire de l’escalade.
    Les gaufres sont toujours meilleures sans fourmis de feu ni puces.
    Nancy était fière d’avoir dirigé ce naufrage d’une main de maître.
    Il se demandait tellement s’il pouvait le faire qu’il a oublié de se demander s’il devait le faire.
    Si les omelettes de trois œufs font grossir, les œufs de perruche sont une bonne solution.
    Je ne respecte personne qui ne sait pas distinguer le Pepsi du Coca.
    Il a trouvé le bout de l’arc-en-ciel et a été surpris par ce qu’il y a découvert.
    Il se demandait pourquoi, à 18 ans, il pouvait partir à la guerre mais pas acheter de cigarettes.
    Elle habitait rue de la Jungle des singes, ce qui expliquait peut-être son excentricité.
    Julie veut un mari parfait.
    Puis-je t’offrir quelque chose à boire ?
    Merci d’attendre à l’extérieur de la maison.
    Son fils a plaisanté : les barres énergétiques ne sont que des barres chocolatées pour adultes.
    Ma grande sœur ressemble à ma mère.
    La végétation dense et les lianes entrelacées rendaient la randonnée presque impossible.
    Une pierre précieuse ne suffit pas.
    Trente ans plus tard, elle trouvait toujours normal de placer le rouleau de papier toilette dans l’autre sens.
    Chaque personne qui te connaît a une image différente de toi.
    Descends les escaliers avec prudence.
    Pour affronter sa plus grande peur, il a mangé sa première guimauve.
    Elle a pleuré des diamants.
    Demain apportera du nouveau : gardons aujourd’hui en souvenir.
    Erin a créé un nouvel univers par accident.
    David préfère fourrer sa tente dans son sac plutôt que de la plier soigneusement.
    La serveuse n’a pas apprécié qu’il commande des œufs verts au jambon.
    Il suffit de prendre le stylo et de commencer.`;

    async function start() {
        const inGame = new Set();
        const filter = m => m.author.id === interaction.user.id;
        if (inGame.has(interaction.user.id)) return;
        inGame.add(interaction.user.id);
        var i;
        for (i = 0; i < 25; i++) {
            const time = Date.now();

            list = list.split("\n");
            let sentenceList = list[Math.floor(Math.random() * list.length)];

            let sentence = '';
            let ogSentence = sentenceList.toLowerCase().replace("    ", "");

            ogSentence.split(' ').forEach(argument => {
                sentence += '`' + argument.split('').join(' ') + '` '
            });

            await client.embed({
                title: `💬・Dactylo`,
                desc: `Recopie le texte ci-dessous en ${formatDuration(timeLength)} !\n${sentence}`,
                type: 'editreply'
            }, interaction)

            try {
                var msg = await interaction.channel.awaitMessages({
                    filter,
                    max: 1,
                    time: timeLength,
                    errors: ['time']
                });
            } catch (ex) {
                client.errNormal({
                    error: "Le temps est écoulé !",
                    type: 'editreply'
                }, interaction)
                inGame.delete(interaction.user.id)
                break;
            }

            if (['annuler', 'fin', 'cancel', 'end'].includes(msg.first().content.toLowerCase().trim())) {
                msg.first().delete();
                client.succNormal({
                    text: "Partie terminée.",
                    type: 'editreply'
                }, interaction)
                inGame.delete(interaction.user.id)
                break
            } else if (msg.first().content.toLowerCase().trim() === ogSentence.toLowerCase()) {
                msg.first().delete();
                client.succNormal({
                    text: `Réussi en ${formatDuration(Date.now() - time)} !`,
                    type: 'editreply'
                }, interaction)
                break;
            } else {
                client.errNormal({
                    error: "Dommage, tu n’as pas réussi.",
                    type: 'editreply'
                }, interaction)
                inGame.delete(interaction.user.id)
                break;
            }

            if (i === 25) {
                client.succNormal({ text: `Bien joué, tu as réussi !`, type: 'editreply' }, interaction)
                inGame.delete(interaction.user.id)
                break
            }
        }
    }

    start()
}

 