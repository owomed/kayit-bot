const { EmbedBuilder, SlashCommandBuilder } = require('discord.js');

async function handleCommand(interactionOrMessage) {
    const client = interactionOrMessage.client;
    const MonthlyCount = client.MonthlyCount;

    if (!MonthlyCount) {
        return interactionOrMessage.reply({ content: 'Aylık istatistik modeli hazır değil.', ephemeral: true });
    }

    const monthlyData = await MonthlyCount.find().sort({ count: -1 }).limit(10);

    const embed = new EmbedBuilder()
        .setColor('#ff9900')
        .setTitle('Aylık Kayıt Sıralaması')
        .setThumbnail(interactionOrMessage.guild.iconURL({ dynamic: true }))
        .setDescription('Bu ay en çok kayıt yapan kullanıcılar:')
        .setTimestamp();

    if (monthlyData.length === 0) {
        embed.setDescription('Bu ay henüz kayıt yapan bir kullanıcı yok.');
    } else {
        for (let i = 0; i < monthlyData.length; i++) {
            const data = monthlyData[i];
            const userId = data.userId;
            const kayitSayisi = data.count;

            let user;
            try {
                user = await client.users.fetch(userId);
            } catch (err) {
                user = null;
            }

            const userTag = user ? user.tag : 'Bilinmeyen Kullanıcı';

            embed.addFields({
                name: `${i + 1}. ${userTag}`,
                value: `Kayıt Sayısı: \`${kayitSayisi}\`\n <:med_kivircikok:1246364420896985119> ${user ? `<@${userId}>` : 'Bilinmeyen Etiket'}`,
                inline: false
            });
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
        .setName('aylık-sıralama')
        .setDescription('Aylık kayıt sıralamasını gösterir.'),

    name: 'aylık-sıralama',
    aliases: ['monthly-top'],
    description: 'Aylık kayıt sıralamasını gösterir.',

    async execute(client, message, args) {
        await handleCommand(message);
    },

    async slashExecute(interaction) {
        await handleCommand(interaction);
    }
};
