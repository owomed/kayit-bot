const { EmbedBuilder, SlashCommandBuilder } = require('discord.js');

async function handleCommand(interactionOrMessage) {
    const client = interactionOrMessage.client;
    const TotalCount = client.TotalCount;

    if (!TotalCount) {
        return interactionOrMessage.reply({ content: 'Toplam istatistik modeli hazır değil.', ephemeral: true });
    }

    const totalData = await TotalCount.find().sort({ count: -1 }).limit(10);

    const embed = new EmbedBuilder()
        .setColor('#2ecc71')
        .setTitle('Toplam Kayıt Sıralaması')
        .setThumbnail(interactionOrMessage.guild.iconURL({ dynamic: true }))
        .setDescription('Tüm zamanlarda en çok kayıt yapan kullanıcılar:')
        .setTimestamp();

    if (totalData.length === 0) {
        embed.setDescription('Henüz kayıt yapan bir kullanıcı yok.');
    } else {
        let latestUpdatedAt = null;

        for (let i = 0; i < totalData.length; i++) {
            const data = totalData[i];
            const userId = data.userId;
            const kayitSayisi = data.count;

            if (data.updatedAt) {
                const updatedDate = new Date(data.updatedAt);
                if (!latestUpdatedAt || updatedDate > latestUpdatedAt) {
                    latestUpdatedAt = updatedDate;
                }
            }

            let user;
            try {
                user = await client.users.fetch(userId);
            } catch (err) {
                user = null;
            }

            const userTag = user ? user.tag : 'Bilinmeyen Kullanıcı';
            const updatedUnix = data.updatedAt ? Math.floor(new Date(data.updatedAt).getTime() / 1000) : null;
            const sonKayitSatiri = updatedUnix ? `\nSon kayıt: <t:${updatedUnix}:R>` : '';

            embed.addFields({
                name: `${i + 1}. ${userTag}`,
                value: `Kayıt Sayısı: \`${kayitSayisi}\`${sonKayitSatiri}\n <:med_kivircikok:1246364420896985119> ${user ? `<@${userId}>` : 'Bilinmeyen Etiket'}`,
                inline: false
            });
        }

        if (latestUpdatedAt) {
            const latestUnix = Math.floor(latestUpdatedAt.getTime() / 1000);
            embed.setDescription(`Tüm zamanlarda en çok kayıt yapan kullanıcılar:\nEn son kayıt hareketi: <t:${latestUnix}:R>`);
        }
    }

    const replyPayload = { embeds: [embed] };

    if (interactionOrMessage.isCommand?.()) {
        await interactionOrMessage.reply(replyPayload);
    } else {
        await interactionOrMessage.reply(replyPayload);
    }
}

module.exports = {
    data: new SlashCommandBuilder()
        .setName('toplam-sıralama')
        .setDescription('Toplam kayıt sıralamasını gösterir.'),

    name: 'toplam-sıralama',
    aliases: ['total-top', 'top'],
    description: 'Toplam kayıt sıralamasını gösterir.',

    async execute(client, message, args) {
        await handleCommand(message);
    },

    async slashExecute(interaction) {
        await handleCommand(interaction);
    }
};
