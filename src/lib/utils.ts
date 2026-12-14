export type Units = 'metric' | 'imperial';

export const formatTemp = (c: number, units: Units) =>
  units === 'metric' ? `${Math.round(c)} °C` : `${Math.round((c * 9) / 5 + 32)} °F`;
