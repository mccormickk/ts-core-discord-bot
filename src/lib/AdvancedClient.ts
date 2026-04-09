import { prisma } from '#utils/prisma';
import type { SapphireClientOptions } from '@sapphire/framework';
import { ApplicationCommandRegistries, LogLevel, RegisterBehavior, SapphireClient } from '@sapphire/framework';
import { Partials } from 'discord.js';

ApplicationCommandRegistries.setDefaultBehaviorWhenNotIdentical(RegisterBehavior.BulkOverwrite);

export default class AdvancedClient<Ready extends boolean = boolean> extends SapphireClient<Ready> {
  public constructor(options: SapphireClientOptions = {}) {
    super({
      intents: ['Guilds', 'GuildMembers', 'GuildMessages', 'MessageContent'],
      sweepers: { messages: { interval: 120, lifetime: 60 } },
      partials: [Partials.Message, Partials.Channel, Partials.GuildMember],

      logger: { level: process.env.NODE_ENV === 'development' ? LogLevel.Debug : undefined },

      ...options,
    });
  }

  public override login() {
    void this.connectDatabase();
    return super.login();
  }

  private async connectDatabase() {
    await prisma
      .$connect()
      .then(() => this.logger.info('[Database] Prisma connection established.'))
      .catch(error => this.logger.error(`[Database] Prisma connection error: ${error}`));
  }
}
