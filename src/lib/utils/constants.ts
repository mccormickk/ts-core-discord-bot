import type { PaginatedMessageAction } from '@sapphire/discord.js-utilities';
import { ComponentType, type PermissionsString } from 'discord.js';

export const hexColorRegex = /^#?([0-9a-fA-F]{6}|[0-9a-fA-F]{3})$/m;

export const permissionNames: { [key in PermissionsString]: string } = {
  CreateInstantInvite: 'Create Invite',
  KickMembers: 'Kick Members',
  BanMembers: 'Ban Members',
  Administrator: 'Administrator',
  ManageChannels: 'Manage Channels',
  ManageGuild: 'Manage Server',
  AddReactions: 'Add Reactions',
  ViewAuditLog: 'View Audit Log',

  PrioritySpeaker: 'Priority Speaker',
  Stream: 'Video',
  ViewChannel: 'View Channels',
  SendMessages: 'Send Messages',
  SendTTSMessages: 'Send Text-to-Speech Messages',
  SendMessagesInThreads: 'Send Messages in Threads',
  ManageMessages: 'Manage Messages',
  EmbedLinks: 'Embed Links',
  AttachFiles: 'Attach Files',
  ReadMessageHistory: 'Read Message History',
  MentionEveryone: 'Mention @everyone, @here, and All Roles',
  UseExternalEmojis: 'Use External Emojis',
  UseExternalStickers: 'Use External Stickers',
  ViewGuildInsights: 'View Server Insights',

  Connect: 'Connect',
  Speak: 'Speak',
  MuteMembers: 'Mute Members',
  DeafenMembers: 'Deafen Members',
  MoveMembers: 'Move Members',
  UseVAD: 'Use Voice Activity',

  ChangeNickname: 'Change Nickname',
  ManageNicknames: 'Manage Nicknames',
  ManageRoles: 'Manage Roles',
  ManageWebhooks: 'Manage Webhooks',
  ManageEmojisAndStickers: 'Manage Emojis and Stickers',
  ManageGuildExpressions: 'Manage Expressions',
  ManageEvents: 'Manage Events',
  ManageThreads: 'Manage Threads',

  UseApplicationCommands: 'Use Application Commands',
  RequestToSpeak: 'Request to Speak',
  CreatePublicThreads: 'Create Public Threads',
  CreatePrivateThreads: 'Create Private Threads',
  UseEmbeddedActivities: 'Use Activities',
  ModerateMembers: 'Timeout Members',
  ViewCreatorMonetizationAnalytics: 'View Creator Analytics',
  UseSoundboard: 'Use Soundboard',
  UseExternalSounds: 'Use External Sounds',
  SendVoiceMessages: 'Send Voice Messages',
  PinMessages: '123',

  CreateGuildExpressions: 'Create Expressions',
  CreateEvents: 'Create Events',
  SendPolls: 'Send Polls',
  UseExternalApps: 'Use External Apps',
};

export const BetterPagesActions: PaginatedMessageAction[] = [
  {
    customId: 'firstPage',
    style: 2,
    emoji: '⏪',
    type: ComponentType.Button,
    run: ({ handler }) => (handler.index = 0),
  },
  {
    customId: 'previousPage',
    style: 1,
    emoji: '◀️',
    type: ComponentType.Button,
    run: ({ handler }) => (handler.index === 0 ? (handler.index = handler.pages.length - 1) : --handler.index),
  },
  {
    customId: '@sapphire/paginated-messages.stop',
    style: 4,
    emoji: '🗑',
    type: ComponentType.Button,
    run: async ({ collector, interaction }) => {
      collector.stop();
      if (!interaction.ephemeral) await interaction.message.delete().catch(() => null);
    },
  },
  {
    customId: 'nextPage',
    style: 1,
    emoji: '▶️',
    type: ComponentType.Button,
    run: ({ handler }) => (handler.index === handler.pages.length - 1 ? (handler.index = 0) : ++handler.index),
  },
  {
    customId: 'goToLastPage',
    style: 2,
    emoji: '⏩',
    type: ComponentType.Button,
    run: ({ handler }) => (handler.index = handler.pages.length - 1),
  },
];
