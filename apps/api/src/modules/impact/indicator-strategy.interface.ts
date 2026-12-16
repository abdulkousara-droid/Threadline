import { Indicator } from '../../common';

/** Everything one strategy needs for one supplier row (no DB access inside strategies). */
export interface ImpactInput {
  volumeT: number;
  material: string;
  hexScore: number; // 0-100, indicator value in the supplier's H3 cell
  intensity: number; // relative impact per tonne of this material
}

export interface IndicatorStrategy {
  readonly indicator: Indicator;
  /** Order matters only if a strategy depends on another's result (none do yet). */
  readonly executionPriority: number;
  calculate(input: ImpactInput): number;
}

/** Shared formula for the MVP: impact = volume x intensity x score / 100 (see docs/data-dictionary.md). */
export abstract class ScoreTimesIntensityStrategy implements IndicatorStrategy {
  abstract readonly indicator: Indicator;
  readonly executionPriority = 0;

  calculate({ volumeT, intensity, hexScore }: ImpactInput): number {
    const v = volumeT * intensity * (hexScore / 100);
    return Number.isFinite(v) ? v : 0;
  }
}
