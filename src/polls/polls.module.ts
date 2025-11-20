import { Module } from '@nestjs/common';
import { PollsController } from './controllers/polls.controller';
import { PollsService } from './services/polls.service';
import { GetPollHandlerService } from './queries/get-poll/get-poll.handler';
import { CreatePollHandlerService } from './command/create-poll/create-poll.handler';
import { PollCreatedEventHandlerService } from './events/poll-created/poll-created.handler';
import { PublishPollResultCommandHandler } from './command/publish-result/publish-poll-result.handler';
import { PollSagas } from './sagas/poll-sagas';
import { VotePollHandlerService } from './command/vote-poll/vote-poll.handler';

@Module({
  controllers: [PollsController],
  providers: [
    PollsService,
    GetPollHandlerService,
    CreatePollHandlerService,
    PollCreatedEventHandlerService,
    PublishPollResultCommandHandler,
    PollSagas,
    VotePollHandlerService,
  ],
})
export class PollsModule {}
