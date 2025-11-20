import { CommandHandler, EventBus, ICommandHandler } from '@nestjs/cqrs';
import { CreatePollCommand } from './create-poll.command';
import { PollsService } from 'src/polls/services/polls.service';
import { Poll } from 'src/polls/poll.interface';
import { PollCreatedEvent } from 'src/polls/events/poll-created/poll-created.event';

@CommandHandler(CreatePollCommand)
export class CreatePollHandlerService
  implements ICommandHandler<CreatePollCommand>
{
  constructor(
    private readonly pollService: PollsService,
    private readonly eventBus: EventBus,
  ) {}

  async execute(command: CreatePollCommand): Promise<{ id: string }> {
    const { name, options } = command.pollData;
    const poll: Poll = {
      id: Math.random().toString(36).replace('.', ''),
      name,
      createdAt: new Date(),
      options: options.map((option) => ({ option, votes: 0 })),
      ended: false,
    };
    this.pollService.savePoll(poll);
    this.eventBus.publish(new PollCreatedEvent(poll.id));
    return { id: poll.id };
  }
}
