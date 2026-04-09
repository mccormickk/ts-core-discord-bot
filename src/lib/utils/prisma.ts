import { client } from '#root/index';
import type { ContextType } from '#types/index';
import type { Settings } from '@prisma/client';
import { PrismaClient } from '@prisma/client';
import { Guild } from 'discord.js';

export const prisma = new PrismaClient();

const cachedSettings: { settings: Settings[]; expiresAt: Date } = { settings: [], expiresAt: new Date() };

export const getCachedSettings = async () => {
  if (+new Date() >= +cachedSettings.expiresAt || !cachedSettings.settings.length) {
    cachedSettings.settings = await prisma.settings.findMany({
      where: {
        guildId: { in: client.guilds.cache.map(guild => guild.id) },
      },
    });
    cachedSettings.expiresAt = new Date(+new Date() + 60 * 1000);
  }
  return cachedSettings.settings;
};

export const getGuildCachedSettings = async (ctx: ContextType) => {
  const guilds = await getCachedSettings();
  const guild = guilds.find(guild => guild.guildId === (ctx instanceof Guild ? ctx.id : ctx.guildId));

  return guild;
};
