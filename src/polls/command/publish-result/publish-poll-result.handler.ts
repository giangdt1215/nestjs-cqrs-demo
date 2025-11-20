import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { PublishPollResultCommand } from './publish-poll-result.command';

@CommandHandler(PublishPollResultCommand)
export class PublishPollResultCommandHandler
  implements ICommandHandler<PublishPollResultCommand>
{
  async execute(command: PublishPollResultCommand): Promise<boolean> {
    console.log(`sending message to voter about poll ${command.pollId} results...`);
    return true;
  }
}
