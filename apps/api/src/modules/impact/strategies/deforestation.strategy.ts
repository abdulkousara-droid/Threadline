import { ScoreTimesIntensityStrategy } from '../indicator-strategy.interface';

export class DeforestationStrategy extends ScoreTimesIntensityStrategy {
  readonly indicator = 'deforestation' as const;
}
