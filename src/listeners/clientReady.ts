import type AdvancedClient from '#lib/AdvancedClient';
import { ApplyOptions } from '@sapphire/decorators';
import { Listener } from '@sapphire/framework';
import { ActivityType } from 'discord.js';

@ApplyOptions<Listener.Options>({ once: true })
export class ClientListener extends Listener {
  public override run(client: AdvancedClient<true>) {
    client.logger.info(
      [
        `[Commands] Loaded ${this.container.stores.get('commands').size} commands`,
        `[Listeners] Loaded ${this.container.stores.get('listeners').size} listeners`,
        `[Interaction-Handlers] Loaded ${this.container.stores.get('interaction-handlers').size} interaction handlers`,
      ].join('\n'),
    );
    client.logger.info(`[Ready] ${client.user.username} | Guilds: ${client.guilds.cache.size}`);
    client.user.setPresence({
      activities: [
        {
          name: 'TURN OVER',
          type: ActivityType.Streaming,
          url: 'https://www.youtube.com/watch?v=oYr-W71m2Is',
        },
      ],
      status: 'dnd',
    });
  }
}
