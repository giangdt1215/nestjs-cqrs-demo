import { AggregateRoot, CommandHandler, EventPublisher, ICommandHandler } from "@nestjs/cqrs";
import { VotePollCommand } from "./vote-poll.command";
import { PollsService } from "src/polls/services/polls.service";
import { VotedEvent } from "../dto/voted-event";

@CommandHandler(VotePollCommand)
export class VotePollHandlerService extends AggregateRoot implements ICommandHandler<VotePollCommand> {

  constructor(
    private readonly pollRepository: PollsService,
    private readonly publisher: EventPublisher
  ) {
    super();
  }

  async execute(command: VotePollCommand): Promise<void> {
    const { pollId, option } = command;
    this.pollRepository.votePoll(pollId, option);
    this.publisher.mergeObjectContext(this);
    console.log(`voted ${pollId} - ${option}`);
    this.apply(new VotedEvent(pollId));
    this.commit();
  }

}