import LeadSlider from './LeadSlider';

// Free 7-Day Plan signup as slides (same sequence and source as SevenDayForm).
export default function SevenDaySlider() {
  return <LeadSlider sequence="7-day-plan" button="Send My Free Plan" thing="plan" doneText="Day 1 is on its way to" />;
}
