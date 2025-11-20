import { EventsHandler, IEventHandler } from "@nestjs/cqrs";
import { PollCreatedEvent } from "./poll-created.event";

@EventsHandler(PollCreatedEvent)
export class PollCreatedEventHandlerService implements IEventHandler<PollCreatedEvent> {

  async handle(event: PollCreatedEvent) {
    console.log("yay! a new poll was created " + event.pollId);
  }

}