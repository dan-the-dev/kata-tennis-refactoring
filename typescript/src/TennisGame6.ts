import { TennisGame } from './TennisGame';

const POINT_LABELS = ['Love', 'Fifteen', 'Thirty', 'Forty'];
const WINNING_SCORE = 4;

export class TennisGame6 implements TennisGame {
  private player1Score = 0;
  private player2Score = 0;

  constructor(
    private readonly player1Name: string,
    private readonly player2Name: string,
  ) {}

  wonPoint(playerName: string): void {
    if (playerName === this.player1Name) {
      this.player1Score += 1;
    } else if (playerName === this.player2Name) {
      this.player2Score += 1;
    }
  }

  getScore(): string {
    if (this.isTiedScore()) {
      return this.tieScore();
    }
    if (this.isGamePoint()) {
      return this.gamePointScore();
    }
    return this.regularScore();
  }

  private isTiedScore(): boolean {
    return this.player1Score === this.player2Score;
  }

  private isGamePoint(): boolean {
    return this.player1Score >= WINNING_SCORE || this.player2Score >= WINNING_SCORE;
  }

  private tieScore(): string {
    switch (this.player1Score) {
      case 0:
        return 'Love-All';
      case 1:
        return 'Fifteen-All';
      case 2:
        return 'Thirty-All';
      default:
        return 'Deuce';
    }
  }

  private gamePointScore(): string {
    const scoreDifference = this.player1Score - this.player2Score;
    if (scoreDifference === 1) {
      return `Advantage ${this.player1Name}`;
    }
    if (scoreDifference === -1) {
      return `Advantage ${this.player2Name}`;
    }
    if (scoreDifference >= 2) {
      return `Win for ${this.player1Name}`;
    }
    return `Win for ${this.player2Name}`;
  }

  private regularScore(): string {
    return `${this.pointLabel(this.player1Score)}-${this.pointLabel(this.player2Score)}`;
  }

  private pointLabel(score: number): string {
    return POINT_LABELS[score];
  }
}
