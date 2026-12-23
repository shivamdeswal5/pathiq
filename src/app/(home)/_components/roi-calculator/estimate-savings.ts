import { getRecommendedPlanForVolume } from '@/lib/pricing';

/** Our own assumptions, not measured results: the page calls the estimate illustrative. */
const ROI_ASSUMPTIONS = {
  hoursPerSample: 0.08,
  stationerySavingsPerSampleInr: 4.5,
  leakagePreventedPerSampleInr: 12,
  daysPerMonth: 30,
} as const;

/** What a lab could save each month at this number of samples a day. */
export function estimateSavings(samplesPerDay: number) {
  const { hoursPerSample, stationerySavingsPerSampleInr, leakagePreventedPerSampleInr, daysPerMonth } = ROI_ASSUMPTIONS;
  const samplesPerMonth = samplesPerDay * daysPerMonth;
  const stationeryInr = Math.round(samplesPerMonth * stationerySavingsPerSampleInr);
  const leakageInr = Math.round(samplesPerMonth * leakagePreventedPerSampleInr);
  const totalInr = stationeryInr + leakageInr;
  const plan = getRecommendedPlanForVolume(samplesPerDay);

  return {
    hoursPerDay: (samplesPerDay * hoursPerSample).toFixed(1),
    stationeryInr,
    leakageInr,
    totalInr,
    plan,
    planMultiple: Math.round(totalInr / plan.monthlyPrice),
  };
}
