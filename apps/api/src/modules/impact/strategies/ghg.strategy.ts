import { ScoreTimesIntensityStrategy } from '../indicator-strategy.interface';

export class GhgStrategy extends ScoreTimesIntensityStrategy {
  readonly indicator = 'ghg' as const;
}
