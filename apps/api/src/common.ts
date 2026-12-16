export const INDICATORS = ['water_stress', 'ghg', 'deforestation'] as const;
export type Indicator = (typeof INDICATORS)[number];
export const GROUP_BY = ['material', 'country', 'tier', 'supplier'] as const;
export type GroupBy = (typeof GROUP_BY)[number];
