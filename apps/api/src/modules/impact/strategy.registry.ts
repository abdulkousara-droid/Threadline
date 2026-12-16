import { Indicator } from '../../common';
import { IndicatorStrategy } from './indicator-strategy.interface';
import { WaterStressStrategy } from './strategies/water-stress.strategy';
import { GhgStrategy } from './strategies/ghg.strategy';
import { DeforestationStrategy } from './strategies/deforestation.strategy';

// Adding an indicator = add one strategy file and one line here.
const ALL: IndicatorStrategy[] = [new WaterStressStrategy(), new GhgStrategy(), new DeforestationStrategy()];

export function getStrategy(indicator: Indicator): IndicatorStrategy {
  const s = ALL.find((x) => x.indicator === indicator);
  if (!s) throw new Error(`No strategy for indicator ${indicator}`);
  return s;
}
