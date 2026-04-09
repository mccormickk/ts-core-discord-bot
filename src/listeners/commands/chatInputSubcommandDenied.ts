import { missingPermsError, sendErrorMessage } from '#utils/embed';
import { ApplyOptions } from '@sapphire/decorators';
import { Command, Events, Identifiers, Listener, UserError } from '@sapphire/framework';
import { type ChatInputSubcommandDeniedPayload } from '@sapphire/plugin-subcommands';
import type { PermissionsString } from 'discord.js';

const cooldown = new Set();

@ApplyOptions({ name: 'chatInputSubcommandDenied' })
export default class ClientListener extends Listener<typeof Events.ChatInputCommandDenied> {
  public async run(
    { context, message: content, identifier }: UserError,
    { interaction }: ChatInputSubcommandDeniedPayload,
  ) {
    if (Reflect.get(Object(context), 'silent')) return;

    const cooldownPath = `${interaction.guildId}.${interaction.user.id}`;
    if (cooldown.has(cooldownPath)) return;

    if (
      identifier === Identifiers.PreconditionClientPermissions ||
      identifier === Identifiers.PreconditionUserPermissions
    ) {
      await missingPermsError({
        ctx: interaction as Command.ChatInputCommandInteraction<'cached'>,
        isClient: identifier === Identifiers.PreconditionClientPermissions,
        missingPerms: (context as PermissionsContext).missing,
      });
    } else if (identifier === Identifiers.PreconditionCooldown) {
      const { remaining } = context as CooldownContext;
      await sendErrorMessage({
        ctx: interaction as Command.ChatInputCommandInteraction<'cached'>,
        content: `You can use this command again <t:${((+new Date() + remaining) / 1000).toFixed(0)}:R>`,
      });
    } else {
      await sendErrorMessage({ ctx: interaction as Command.ChatInputCommandInteraction<'cached'>, content });
    }
    cooldown.add(cooldownPath);
    setTimeout(() => (cooldown.has(cooldownPath) ? cooldown.delete(cooldownPath) : null), 5000);
  }
}

interface PermissionsContext {
  missing: PermissionsString[];
}

interface CooldownContext {
  remaining: number;
}
