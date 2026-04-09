import type { Context, Reply } from '#types/index';
import { ApplyOptions } from '@sapphire/decorators';
import { Command } from '@sapphire/framework';

@ApplyOptions<Command.Options>({
  description: 'Проверить задержку бота',
  cooldownDelay: 30 * 1000,
  requiredClientPermissions: ['EmbedLinks'],
})
export default class PingCommand extends Command {
  public override registerApplicationCommands(registry: Command.Registry) {
    registry.registerChatInputCommand(builder => {
      builder.setName(this.name).setDescription(this.description);
    });
  }

  public override async chatInputRun(interaction: Command.ChatInputCommandInteraction<'cached'>) {
    const reply = await interaction.reply({ content: 'Получение задержки...', ephemeral: true, fetchReply: true });

    await interaction.editReply(this.getPing(interaction, reply));
  }

  private getPing(ctx: Context, reply: Reply) {
    const diff = reply.createdTimestamp - ctx.createdTimestamp;
    const ping = Math.round(this.container.client.ws.ping);

    return `Отклик: ${diff}ms.\nAPI: ${ping}ms.`;
  }
}
