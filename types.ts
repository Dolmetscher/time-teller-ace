
export interface Time {
  hour: number;
  minute: number;
}

export interface Question {
  id: number;
  time: Time;
  options: [string, string, string];
  correctAnswerIndex: number;
}

export enum GameState {
  Playing = 'PLAYING',
  Answered = 'ANSWERED',
  Finished = 'FINISHED',
}
