import { Command } from "@nestjs/cqrs";
import { CreatePollDto } from "../dto/create-poll";

export class CreatePollCommand extends Command<{id: string}> {
  constructor(public pollData: CreatePollDto) {
    super();
  }
}