import { Injectable } from "@nestjs/common";
import { ofType, Saga } from "@nestjs/cqrs";
import { map, Observable, tap } from "rxjs";
import { VotedEvent } from "../command/dto/voted-event";
import { PublishPollResultCommand } from "../command/publish-result/publish-poll-result.command";

@Injectable()
export class PollSagas {
  @Saga()
  userVoted(events$: Observable<any>): Observable<PublishPollResultCommand> {
    return events$.pipe(
      ofType(VotedEvent),
      tap((e) => console.log(`poll ${e.pollId} ended event received`)),
      map(e => new PublishPollResultCommand(e.pollId))
    )
  }
}