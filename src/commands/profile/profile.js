const model = require('../../database/models/badge');
const Schema = require('../../database/models/profile');
const CreditsSchema = require("../../database/models/votecredits");

module.exports = async (client, interaction, args) => {

    const badgeFlags = {
        DEVELOPER: client.emotes.badges.developer,
        EVENT: client.emotes.badges.event,
        BOOSTER: client.emotes.badges.booster,
        BUGS: client.emotes.badges.bug,
        MANAGEMENT: client.emotes.badges.management,
        PREMIUM: client.emotes.badges.premium,
        SUPPORTER: client.emotes.badges.supporter,
        TEAM: client.emotes.badges.team,
        BOOSTER: client.emotes.badges.booster,
        PARTNER: client.emotes.badges.partner,
        VOTER: client.emotes.badges.voter,
        SUPPORT: client.emotes.badges.support,
        MODERATOR: client.emotes.badges.moderator,
        DESIGNER: client.emotes.badges.designer,
        MARKETING: client.emotes.badges.marketing,
        ACTIVE: client.emotes.badges.active,
        VIP: client.emotes.badges.vip
    }

    const flags = {
        ActiveDeveloper: "👨‍💻・Développeur actif",
        BugHunterLevel1: "🐛・Chasseur de bugs Discord",
        BugHunterLevel2: "🐛・Chasseur de bugs Discord",
        CertifiedModerator: "👮‍♂️・Modérateur certifié",
        HypeSquadOnlineHouse1: "🏠・Maison Bravoure",
        HypeSquadOnlineHouse2: "🏠・Maison Brilliance",
        HypeSquadOnlineHouse3: "🏠・Maison Équilibre",
        HypeSquadEvents: "🏠・Événements HypeSquad",
        PremiumEarlySupporter: "👑・Soutien historique",
        Partner: "👑・Partenaire",
        Quarantined: "🔒・Compte en quarantaine",
        Spammer: "🔒・Spammeur",
        Staff: "👨‍💼・Équipe Discord",
        TeamPseudoUser: "👨‍💼・Équipe Discord",
        VerifiedBot: "🤖・Bot vérifié",
        VerifiedDeveloper: "👨‍💻・Développeur de bot vérifié",
    }

    const user = interaction.options.getUser('user') || interaction.user;
    const genderLabels = { Male: 'Homme', Female: 'Femme', Other: 'Autre', Homme: 'Homme', Femme: 'Femme', Autre: 'Autre' };
    const notSet = 'Non renseigné';

    Schema.findOne({ User: user.id }, async (err, data) => {
        if (data) {
            let Badges = await model.findOne({ User: user.id });

            let credits = 0;
            const creditData = await CreditsSchema.findOne({ User: user.id });

            if (Badges && Badges.FLAGS.includes("DEVELOPER")) {
                credits = "∞";
            }
            else if (creditData) {
                credits = creditData.Credits;
            }

            if (!Badges) Badges = { User: user.id };

            const userFlags = user.flags ? user.flags.toArray() : [];

            client.embed({
                title: `${client.user.username}・Profil`,
                desc: '_____',
                thumbnail: user.avatarURL({ dynamic: true }),
                fields: [{
                    name: "👤┆Membre",
                    value: user.username,
                    inline: true
                },
                {
                    name: "📘┆Identifiant Discord",
                    value: user.discriminator,
                    inline: true
                },
                {
                    name: "🆔┆ID",
                    value: user.id,
                    inline: true
                },
                {
                    name: "👨‍👩‍👦┆Genre",
                    value: `${genderLabels[data.Gender] || data.Gender || notSet}`,
                    inline: true
                },
                {
                    name: "🔢┆Âge",
                    value: `${data.Age || notSet}`,
                    inline: true
                },
                {
                    name: "🎂┆Anniversaire",
                    value: `${data.Birthday || notSet}`,
                    inline: true
                },
                {
                    name: "🎨┆Couleur préférée",
                    value: `${data.Color || notSet}`,
                    inline: true
                },
                {
                    name: "🐶┆Animaux préférés",
                    value: `${data.Pets.join(', ') || notSet}`,
                    inline: true
                },
                {
                    name: "🍕┆Aliments préférés",
                    value: `${data.Food.join(', ') || notSet}`,
                    inline: true
                },
                {
                    name: "🎶┆Titres préférés",
                    value: `${data.Songs.join(', ') || notSet}`,
                    inline: true
                },
                {
                    name: "🎤┆Artistes préférés",
                    value: `${data.Artists.join(', ') || notSet}`,
                    inline: true
                },
                {
                    name: "🎬┆Films préférés",
                    value: `${data.Movies.join(', ') || notSet}`,
                    inline: true
                },
                {
                    name: "👨‍🎤┆Acteurs préférés",
                    value: `${data.Actors.join(', ') || notSet}`,
                    inline: true
                },
                {
                    name: "🏴┆Origine",
                    value: `${data.Orgin || notSet}`,
                    inline: true
                },
                {
                    name: "🎮┆Loisirs",
                    value: `${data.Hobbys.join(', ') || notSet}`,
                    inline: true
                },
                {
                    name: "😛┆Statut",
                    value: `${data.Status || notSet}`,
                    inline: true
                },
                {
                    name: "📛┆Badges du bot",
                    value: `${Badges.FLAGS ? Badges.FLAGS.map(flag => badgeFlags[flag]).join(' ') : 'Aucun'}`,
                    inline: true
                },
                {
                    name: "🏷️┆Badges Discord",
                    value: `${userFlags.length ? userFlags.map(flag => flags[flag]).join(', ') : 'Aucun'}`,
                    inline: true
                },
                {
                    name: "💳┆Dcredits",
                    value: `${credits || 'Aucun'}`,
                    inline: true
                },
                {
                    name: "ℹ️┆Présentation",
                    value: `${data.Aboutme || notSet}`,
                    inline: false
                },], type: 'editreply'
            }, interaction);
        }
        else {
            return client.errNormal({ error: "Aucun profil trouvé ! Crée d’abord ton profil avec /profile create.", type:'editreply' }, interaction);
        }
    })
}

 