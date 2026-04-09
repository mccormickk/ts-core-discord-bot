import type {
  AutocompleteInteraction,
  ButtonInteraction,
  CacheType,
  ChannelType,
  ChatInputCommandInteraction,
  CommandInteraction,
  EmbedData,
  Guild,
  GuildMember,
  InteractionResponse,
  Message,
  MessageComponentInteraction,
  ModalSubmitInteraction,
  PermissionsString,
} from 'discord.js';

export type Context<InGuild extends boolean = true, Cached extends CacheType = 'cached'> =
  | ChatInputCommandInteraction<Cached>
  | Message<InGuild>;

export type ContextType =
  | Context
  | CommandInteraction<'cached'>
  | Guild
  | MessageComponentInteraction<'cached'>
  | ModalSubmitInteraction<'cached'>
  | AutocompleteInteraction<'cached'>;

export interface sendErrorMessageOptions {
  ctx:
    | Context
    | CommandInteraction<'cached'>
    | ButtonInteraction
    | MessageComponentInteraction<'cached'>
    | ModalSubmitInteraction<'cached'>;
  content?: string;
  data?: EmbedData;
  follow?: boolean;
  member?: GuildMember;
  emoji?: string;
  react?: boolean;
  message?: Message<true>;
  update?: boolean;
}

export type Reply = InteractionResponse<true> | Message<true>;

export interface missingPermsErrorOptions {
  ctx:
    | Context
    | CommandInteraction<'cached'>
    | MessageComponentInteraction<'cached'>
    | ModalSubmitInteraction<'cached'>;
  missingPerms: PermissionsString[] | null;
  emoji?: string;
  follow?: boolean;
  react?: boolean;
  isClient?: boolean;
}

export interface MessageInfo {
  channelId: string;
  channelName: string;
  channelType: ChannelType;
  messageId: string;
  url: string;
  content: string;
  attachments: Array<{
    url: string;
    proxyURL: string;
    name: string | null;
    contentType: string | null;
  }>;
  createdAt: Date;
}
