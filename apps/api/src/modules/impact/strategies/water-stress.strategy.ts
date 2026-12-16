import { ScoreTimesIntensityStrategy } from '../indicator-strategy.interface';

export class WaterStressStrategy extends ScoreTimesIntensityStrategy {
  readonly indicator = 'water_stress' as const;
}
