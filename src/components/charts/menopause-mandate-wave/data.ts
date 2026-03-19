export type MandateStatus =
  | 'enacted-insurance'
  | 'enacted-workplace'
  | 'enacted-education'
  | 'pending'
  | 'no-action';

export interface StateMandateData {
  state: string;
  abbr: string;
  fips: string;
  status: MandateStatus;
  bill?: string;
  effective?: string;
  details?: string;
}

const stateInfo: Record<string, { fips: string; abbr: string }> = {
  'Alabama': { fips: '01', abbr: 'AL' }, 'Alaska': { fips: '02', abbr: 'AK' },
  'Arizona': { fips: '04', abbr: 'AZ' }, 'Arkansas': { fips: '05', abbr: 'AR' },
  'California': { fips: '06', abbr: 'CA' }, 'Colorado': { fips: '08', abbr: 'CO' },
  'Connecticut': { fips: '09', abbr: 'CT' }, 'Delaware': { fips: '10', abbr: 'DE' },
  'Florida': { fips: '12', abbr: 'FL' }, 'Georgia': { fips: '13', abbr: 'GA' },
  'Hawaii': { fips: '15', abbr: 'HI' }, 'Idaho': { fips: '16', abbr: 'ID' },
  'Illinois': { fips: '17', abbr: 'IL' }, 'Indiana': { fips: '18', abbr: 'IN' },
  'Iowa': { fips: '19', abbr: 'IA' }, 'Kansas': { fips: '20', abbr: 'KS' },
  'Kentucky': { fips: '21', abbr: 'KY' }, 'Louisiana': { fips: '22', abbr: 'LA' },
  'Maine': { fips: '23', abbr: 'ME' }, 'Maryland': { fips: '24', abbr: 'MD' },
  'Massachusetts': { fips: '25', abbr: 'MA' }, 'Michigan': { fips: '26', abbr: 'MI' },
  'Minnesota': { fips: '27', abbr: 'MN' }, 'Mississippi': { fips: '28', abbr: 'MS' },
  'Missouri': { fips: '29', abbr: 'MO' }, 'Montana': { fips: '30', abbr: 'MT' },
  'Nebraska': { fips: '31', abbr: 'NE' }, 'Nevada': { fips: '32', abbr: 'NV' },
  'New Hampshire': { fips: '33', abbr: 'NH' }, 'New Jersey': { fips: '34', abbr: 'NJ' },
  'New Mexico': { fips: '35', abbr: 'NM' }, 'New York': { fips: '36', abbr: 'NY' },
  'North Carolina': { fips: '37', abbr: 'NC' }, 'North Dakota': { fips: '38', abbr: 'ND' },
  'Ohio': { fips: '39', abbr: 'OH' }, 'Oklahoma': { fips: '40', abbr: 'OK' },
  'Oregon': { fips: '41', abbr: 'OR' }, 'Pennsylvania': { fips: '42', abbr: 'PA' },
  'Rhode Island': { fips: '44', abbr: 'RI' }, 'South Carolina': { fips: '45', abbr: 'SC' },
  'South Dakota': { fips: '46', abbr: 'SD' }, 'Tennessee': { fips: '47', abbr: 'TN' },
  'Texas': { fips: '48', abbr: 'TX' }, 'Utah': { fips: '49', abbr: 'UT' },
  'Vermont': { fips: '50', abbr: 'VT' }, 'Virginia': { fips: '51', abbr: 'VA' },
  'Washington': { fips: '53', abbr: 'WA' }, 'West Virginia': { fips: '54', abbr: 'WV' },
  'Wisconsin': { fips: '55', abbr: 'WI' }, 'Wyoming': { fips: '56', abbr: 'WY' },
};

function s(state: string, status: MandateStatus, bill?: string, effective?: string, details?: string): StateMandateData {
  const info = stateInfo[state];
  return { state, abbr: info.abbr, fips: info.fips, status, bill, effective, details };
}

const enacted: StateMandateData[] = [
  s('Louisiana', 'enacted-insurance', 'HB 392', 'Aug 2024', 'First comprehensive mandate. Medicaid + private. Bans prior auth for HRT.'),
  s('Illinois', 'enacted-insurance', 'HB 5295', 'Jan 2026', 'Hormonal and non-hormonal therapy, all FDA-approved modalities.'),
  s('Oregon', 'enacted-insurance', 'HB 3064', 'Jan 2026', 'HRT, antidepressants, osteoporosis prevention medications.'),
  s('Washington', 'enacted-insurance', 'HB 1971', 'Jan 2026', '12-month hormone therapy refills (estrogen, progesterone, testosterone).'),
  s('New Jersey', 'enacted-insurance', 'A5278', 'Jan 2026', 'Most comprehensive: HRT, pelvic floor PT, bone health, behavioral health, counseling.'),
  s('Rhode Island', 'enacted-workplace', 'HB 6161', 'Jun 2025', 'First-in-nation workplace accommodation mandate. Employers 4+ employees.'),
  s('Maine', 'enacted-education', 'LD 1079', 'Sep 2025', 'DHHS must develop menopause education materials. Halle Berry testified.'),
];

const pending: StateMandateData[] = [
  s('California', 'pending', 'Budget trailer bill', undefined, 'AB 432 vetoed twice by Newsom. Now pursuing via 2026-27 budget.'),
  s('Michigan', 'pending', 'HB 4814 + 3 bills', undefined, '4 bipartisan bills: insurance, curriculum, public education.'),
  s('Ohio', 'pending', 'HB 767 (HOTTIE Act)', undefined, 'Insurance + Medicaid. Cites FDA HRT warning removal. 19 co-sponsors.'),
  s('New York', 'pending', 'S7495 + A5444', undefined, 'Coverage with NO deductibles, copays, or coinsurance.'),
  s('Pennsylvania', 'pending', 'Multiple bills', undefined, 'Comprehensive package: coverage and education.'),
  s('Wisconsin', 'pending', 'Education bill', undefined, 'Bipartisan perimenopause/menopause education bill.'),
  s('Maryland', 'pending', 'HB 1365', undefined, 'Provider CE credits and insurance coverage. Introduced Feb 2026.'),
];

const noActionStates = Object.keys(stateInfo).filter(
  name => !enacted.some(e => e.state === name) && !pending.some(p => p.state === name)
);

const noAction: StateMandateData[] = noActionStates.map(state => ({
  state,
  abbr: stateInfo[state].abbr,
  fips: stateInfo[state].fips,
  status: 'no-action' as MandateStatus,
}));

export const stateMandates: StateMandateData[] = [...enacted, ...pending, ...noAction];

// Get unique states with best status
export function getStateStatus(stateName: string): StateMandateData | undefined {
  return enacted.find(s => s.state === stateName)
    || pending.find(s => s.state === stateName)
    || noAction.find(s => s.state === stateName);
}

// Timeline
export const timeline = [
  { year: 2002, label: 'WHI study halted — HRT prescriptions drop 32%', type: 'negative' as const },
  { year: 2023, label: 'Veozah approved — first non-hormonal menopause drug', type: 'positive' as const },
  { year: 2024, label: 'Biden executive order on women\'s health research', type: 'positive' as const },
  { year: 2024, label: 'Halle Berry advocates on Capitol Hill', type: 'positive' as const },
  { year: 2024, label: 'Louisiana passes first insurance mandate (HB 392)', type: 'positive' as const },
  { year: 2025, label: 'Stanford: 10% earnings cut for women seeking menopause care', type: 'negative' as const },
  { year: 2025, label: 'Rhode Island: first workplace menopause law', type: 'positive' as const },
  { year: 2025, label: '19 states introduce 36+ menopause bills', type: 'positive' as const },
  { year: 2026, label: 'NJ signs most comprehensive insurance mandate', type: 'positive' as const },
  { year: 2026, label: 'FDA removes HRT black box warnings (reversing 2002)', type: 'positive' as const },
  { year: 2026, label: 'Ohio introduces HOTTIE Act (HB 767)', type: 'positive' as const },
];

// Key stats
export const keyStats = [
  { label: 'Women in menopause (US)', value: '75M', detail: 'peri/meno/postmenopause' },
  { label: 'Have full Rx coverage', value: '26%', detail: 'GoodRx 2025 survey' },
  { label: 'Seek care but go untreated', value: '75%', detail: 'Yale insurance claims review' },
  { label: 'Annual economic impact', value: '$26.6B', detail: 'Mayo Clinic Proceedings 2023' },
  { label: 'Earnings cut within 4 years', value: '10%', detail: 'Stanford/UCL March 2025' },
  { label: 'Premium impact of mandates', value: '0.05%', detail: 'CHBRP actuarial analysis' },
];

// Racial disparity
export const disparityData = [
  { group: 'White women', hrtLikelihood: 100, symptomYears: 6.5 },
  { group: 'Black women', hrtLikelihood: 74, symptomYears: 10.0 },
  { group: 'Hispanic women', hrtLikelihood: 68, symptomYears: 8.9 },
];
