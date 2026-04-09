import { prisma } from '#utils/prisma';
import { Events, Listener } from '@sapphire/framework';
import { Guild } from 'discord.js';

export class ClientListener extends Listener<typeof Events.GuildCreate> {
  public async run(guild: Guild) {
    await prisma.settings.upsert({
      where: { guildId: guild.id },
      update: {},
      create: {
        guildId: guild.id,
      },
    });

    this.container.logger.info(`ADD: ${guild.name} [${guild.id}].`);
  }
}
