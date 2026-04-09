import type { missingPermsErrorOptions, sendErrorMessageOptions } from '#types/index';
import { permissionNames, random } from '#utils/index';
import { type APIEmbed, EmbedBuilder, type EmbedData, Message } from 'discord.js';

export const generateEmbed = (options: EmbedData | APIEmbed) => {
  if (!options.color) {
    options.color = Math.floor(Math.random() * 0xffffff);
  }
  return new EmbedBuilder(options);
};

export const sendErrorMessage = async ({
  ctx,
  content,
  data,
  emoji,
  follow,
  member,
  react,
}: sendErrorMessageOptions) => {
  if (!emoji) emoji = random(['😥', '😔', '🤔', '⚠️', '⛔', '🚫']);
  const isMessage = ctx instanceof Message;
  if ((react || react === undefined) && isMessage) ctx.react(emoji).catch(() => null);

  const embed = generateEmbed({
    ...(data ? data : {}),
    color: data && data.color ? data.color : 0xed4245,
    title: data && data.title ? data.title : `**${emoji} | An error occurred**`,
    description: data && data.description ? data.description : content ? `**${content}**` : content,
    footer: { text: `${ctx.client.user.username} | Error` },
  });

  if (isMessage) {
    await ctx.channel
      .send({ content: `${member ?? ctx.member}`, embeds: [embed] })
      .then(msg => setTimeout(() => msg.delete().catch(() => null), 20 * 1000));
  } else if ((ctx.replied || ctx.deferred) && !follow) await ctx.editReply({ embeds: [embed] });
  else if ((ctx.replied || ctx.deferred) && follow) await ctx.followUp({ embeds: [embed], ephemeral: true });
  else await ctx.reply({ embeds: [embed], ephemeral: true });
};

export const missingPermsError = async ({
  ctx,
  isClient,
  emoji,
  follow,
  missingPerms,
  react,
}: missingPermsErrorOptions) => {
  if (!missingPerms) return;

  const isMessage = ctx instanceof Message;
  if (!emoji) emoji = random<string>(['⚠️', '🚫', '🔇', '⛔']);
  if (!missingPerms.includes('AddReactions') && react && isMessage) ctx.react(emoji).catch(() => null);

  const perms = [];
  for await (const perm of missingPerms) perms.push(permissionNames[perm]);

  if (missingPerms.includes('EmbedLinks') && !missingPerms.includes('SendMessages')) {
    const content = `**\`[${emoji} | [Error] Bot is missing permissions '${perms.join(
      ', ',
    )}' in channel '${ctx.channel!.name}'\`**`;
    if (isMessage) await ctx.channel.send(content);
    else await ctx.reply({ content, ephemeral: true });
  } else if (!missingPerms.includes('SendMessages')) {
    await sendErrorMessage({
      ctx,
      data: {
        title: `**${emoji} | An error occurred**`,
        description: `**${isClient ? 'Bot is' : 'You are'} missing permissions \`${perms.join(', ')}\` ${
          ctx.channel ? `in channel ${ctx.channel}` : ''
        }**`,
      },
      follow,
    });
  }
};
