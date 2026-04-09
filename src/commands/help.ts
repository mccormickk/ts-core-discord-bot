import { generateEmbed, getCachedSettings } from '#utils/index';
import { ApplyOptions } from '@sapphire/decorators';
import { Command } from '@sapphire/framework';
import { MessageFlags } from 'discord.js';

@ApplyOptions<Command.Options>({ description: 'Получить доступные команды бота' })
export default class HelpCommand extends Command {
  public override async registerApplicationCommands(registry: Command.Registry) {
    const guilds = await getCachedSettings();
    const guildIds = guilds.map(guild => guild.guildId);
    if (!guildIds.length) return;

    registry.registerChatInputCommand(builder => builder.setName(this.name).setDescription(this.description), {
      guildIds,
    });
  }

  public override async chatInputRun(ctx: Command.ChatInputCommandInteraction<'cached'>) {
    const userCommands: string[] = [];

    for (const command of this.container.stores.get('commands').values()) {
      userCommands.push(`\`/${command.name}\` - ${command.description ?? 'Без описания'}`);
    }

    const description = [
      '**Основные команды**',
      userCommands.length ? userCommands.join('\n') : '**Команды не найдены**',
    ];

    await ctx.reply({
      embeds: [
        generateEmbed({
          author: { name: ctx.user.username, icon_url: ctx.user.displayAvatarURL() },
          description: description.join('\n'),
        }),
      ],
      flags: [MessageFlags.Ephemeral],
    });
  }
}
