export interface Choice {
  id: number;
  name: string;
  logo: string;
}

export interface Game {
  playerChoice: Choice | null;
  houseChoice: Choice | null;
}
