export interface PollOption {
  option: string;
  votes: number;
}

export interface Poll {
  id: string;
  name: string;
  createdAt: Date | string;
  options: PollOption[];
  ended: boolean;
}