import { IQueryHandler, QueryHandler } from "@nestjs/cqrs";
import { GetPollQuery } from "./get-poll.query";
import { PollsService } from "src/polls/services/polls.service";
import { Poll } from "src/polls/poll.interface";
import { NotFoundException } from "@nestjs/common";

@QueryHandler(GetPollQuery)
export class GetPollHandlerService implements IQueryHandler<GetPollQuery>{
  constructor(private readonly pollsRepository: PollsService) {}

  async execute(event: GetPollQuery): Promise<Poll> {
    const poll = await this.pollsRepository.findPollbyId(event.id);
    if(!poll) {
      throw new NotFoundException(`Poll ${event.id} not found`);
    }
    return poll;
  }
}