import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { CommandBus, QueryBus } from '@nestjs/cqrs';
import { GetPollQuery } from '../queries/get-poll/get-poll.query';
import { CreatePollDto } from '../command/dto/create-poll';
import { CreatePollCommand } from '../command/create-poll/create-poll.command';
import { VotePollCommand } from '../command/vote-poll/vote-poll.command';
import { VotePollDto } from '../command/dto/vote-poll';

@Controller('polls')
export class PollsController {
  constructor(
    private readonly queryBus: QueryBus,
    private readonly commandBus: CommandBus,
  ) {}

  @Post('create')
  async createPoll(@Body() createPollDto: CreatePollDto) {
    const res = await this.commandBus.execute(
      new CreatePollCommand(createPollDto)
    );

    return {
      message: "poll created",
      data: {
        pollId: res.id
      }
    }
  }

  @Post('/vote')
  async votePoll(@Body() votePollDto: VotePollDto) {
    await this.commandBus.execute(
      new VotePollCommand(votePollDto.pollId, votePollDto.option)
    );
  }

  @Get(':id')
  getPoll(@Param('id') id: string) {
    const poll = this.queryBus.execute(new GetPollQuery(id));
    return poll;
  }
}
