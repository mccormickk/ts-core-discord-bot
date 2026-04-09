import { AllFlowsPrecondition, BucketScope, Command, CorePreconditions } from '@sapphire/framework';
import { ChatInputCommandInteraction, ContextMenuCommandInteraction, Message, type Snowflake } from 'discord.js';

export class ExtendedCooldown extends CorePreconditions.Cooldown {
  public override async messageRun(message: Message<true>, command: Command, context: CooldownPreconditionContext) {
    return this.run(message, command, context);
  }

  public override async contextMenuRun(
    interaction: ContextMenuCommandInteraction<'cached'>,
    command: Command,
    context: CooldownPreconditionContext,
  ) {
    return this.run(interaction, command, context);
  }

  public override async chatInputRun(
    interaction: ChatInputCommandInteraction<'cached'>,
    command: Command,
    context: CooldownPreconditionContext,
  ) {
    return this.run(interaction, command, context);
  }

  private async run(ctx: Context, command: Command, context: CooldownPreconditionContext) {
    if (context.cached) return this.ok();

    let baseResult: AllFlowsPrecondition.Result;
    if (ctx instanceof Message) baseResult = await super.messageRun(ctx, command, context);
    else if (ctx instanceof ChatInputCommandInteraction) baseResult = await super.chatInputRun(ctx, command, context);
    else baseResult = await super.contextMenuRun(ctx, command, context);

    if (baseResult.isErr()) return baseResult;
    return this.ok();
  }
}

interface CooldownPreconditionContext extends AllFlowsPrecondition.Context {
  scope?: BucketScope;
  delay: number;
  limit?: number;
  filteredUsers?: Snowflake[];
  cached?: boolean;
}

type Context = Message<true> | ChatInputCommandInteraction<'cached'> | ContextMenuCommandInteraction<'cached'>;
