import { BadRequestException, NotFoundException } from '@nestjs/common';
import { Poll } from '../poll.interface';

export class PollsService {
  private polls: Poll[] = [
    {
      id: '1',
      name: 'what is your favorite frontend javascript framework',
      createdAt: '2025-06-22T06:59:49.132Z',
      options: [
        {
          option: 'Angular',
          votes: 0,
        },
        {
          option: 'Vue',
          votes: 0,
        },
        {
          option: 'React',
          votes: 0,
        },
      ],
      ended: false,
    },
  ];

  savePoll(poll: Poll): Poll {
    this.polls.push(poll);
    return poll;
  }

  findPollbyId(id: string) {
    return this.polls.find((p) => p.id === id);
  }

  votePoll(pollId: string, option: string): Poll | undefined {
    const poll = this.findPollbyId(pollId);

    if (!poll) throw new BadRequestException();

    const opt = poll.options.find((o) => o.option === option);
    if (opt) opt.votes++;
    return poll;
  }
}
