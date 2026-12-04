import { SCHEMES_CATALOG_PART_1 } from './schemesCatalogPart1';
import { SCHEMES_CATALOG_PART_2 } from './schemesCatalogPart2';

export type SchemeCategory =
  | 'Education'
  | 'Agriculture'
  | 'Healthcare'
  | 'Women and Child Welfare'
  | 'Employment'
  | 'Housing'
  | 'Financial Assistance'
  | 'Social Welfare';

export type SchemeLevel = 'Maharashtra' | 'Central';

export type SupportedLanguage = 'Marathi' | 'Hindi' | 'English';

export type DocumentStatus = 'Available' | 'Missing' | 'Required';

export type EligibilityStatus = 'Eligible' | 'Possibly Eligible' | 'Not Eligible';

export interface SchemeDocument {
  id: string;
  name: string;
  defaultStatus: DocumentStatus;
  whereToGet: string;
  note: string;
}

export interface WelfareScheme {
  id: string;
  name: string;
  marathiName: string;
  hindiName: string;
  level: SchemeLevel;
  category: SchemeCategory;
  benefit: string;
  summary: string;
  eligibilityExplanation: string;
  applicationProcess: string;
  eligibilityRules: {
    minAge?: number;
    maxAge?: number;
    minIncome?: number;
    maxIncome?: number;
    occupations?: string[];
    gender?: 'Female' | 'Male' | 'Any';
    requiresAdditionalVerification?: boolean;
    verificationNote?: string;
  };
  officialUrl: string;
  officialPortalName: string;
  verifiedDate: string;
  documents: SchemeDocument[];
}

export interface CitizenProfile {
  name: string;
  age: number;
  occupation: string;
  annualIncome: number;
  district: string;
  gender: 'Female' | 'Male' | 'Other';
  isSample?: boolean;
}

export interface SchemeEvaluationResult {
  scheme: WelfareScheme;
  status: EligibilityStatus;
  reason: string;
}

export const MAHARASHTRA_DISTRICTS: string[] = [
  'Pune',
  'Mumbai',
  'Nagpur',
  'Nashik',
  'Chhatrapati Sambhajinagar',
  'Kolhapur',
  'Solapur',
  'Thane',
  'Satara',
  'Amravati',
  'Jalgaon',
  'Ahilyanagar',
];

export const OCCUPATION_OPTIONS = [
  'Farmer',
  'Self-Employed',
  'Student',
  'Woman Entrepreneur',
  'Senior Citizen',
  'Daily Wage Worker',
  'Construction Worker',
  'Small Business Owner',
  'Rural Household',
  'Person with Disability',
  'Job Seeker',
  'Daily Wage',
] as const;

export const SAMPLE_PROFILES: CitizenProfile[] = [
  {
    name: 'Ramesh Deshmukh (Sample)',
    age: 38,
    occupation: 'Farmer',
    annualIncome: 140000,
    district: 'Pune',
    gender: 'Male',
    isSample: true,
  },
  {
    name: 'Sunita Patil (Sample)',
    age: 29,
    occupation: 'Self-Employed',
    annualIncome: 165000,
    district: 'Nashik',
    gender: 'Female',
    isSample: true,
  },
  {
    name: 'Aarav Kulkarni (Sample)',
    age: 20,
    occupation: 'Student',
    annualIncome: 190000,
    district: 'Nagpur',
    gender: 'Male',
    isSample: true,
  },
  {
    name: 'Meera Joshi (Sample)',
    age: 33,
    occupation: 'Woman Entrepreneur',
    annualIncome: 220000,
    district: 'Mumbai',
    gender: 'Female',
    isSample: true,
  },
  {
    name: 'Vasantrao Jadhav (Sample)',
    age: 71,
    occupation: 'Senior Citizen',
    annualIncome: 78000,
    district: 'Kolhapur',
    gender: 'Male',
    isSample: true,
  },
  {
    name: 'Suresh Shinde (Sample)',
    age: 34,
    occupation: 'Daily Wage Worker',
    annualIncome: 96000,
    district: 'Thane',
    gender: 'Male',
    isSample: true,
  },
  {
    name: 'Dinesh Pawar (Sample)',
    age: 31,
    occupation: 'Construction Worker',
    annualIncome: 120000,
    district: 'Pune',
    gender: 'Male',
    isSample: true,
  },
  {
    name: 'Prakash Sawant (Sample)',
    age: 41,
    occupation: 'Small Business Owner',
    annualIncome: 260000,
    district: 'Nashik',
    gender: 'Male',
    isSample: true,
  },
  {
    name: 'Kavita More (Sample)',
    age: 36,
    occupation: 'Rural Household',
    annualIncome: 110000,
    district: 'Satara',
    gender: 'Female',
    isSample: true,
  },
  {
    name: 'Nikhil Gokhale (Sample)',
    age: 27,
    occupation: 'Person with Disability',
    annualIncome: 48000,
    district: 'Mumbai',
    gender: 'Male',
    isSample: true,
  },
];

export const SCHEME_CATEGORIES: {
  name: SchemeCategory;
  description: string;
  examples: string;
}[] = [
  {
    name: 'Education',
    description:
      'Post-matric scholarships, tuition freeships, hostel allowances, and merit grants for students.',
    examples: 'Post-Matric Scholarship, Rajarshi Shahu, PM-USP, Eklavya',
  },
  {
    name: 'Agriculture',
    description:
      'Direct income support, crop insurance, irrigation subsidies, and farm mechanization for farmers.',
    examples: 'PM-KISAN, Namo Shetkari, PMKSY, PMFBY, SMAM',
  },
  {
    name: 'Healthcare',
    description:
      'Cashless hospitalization, maternity support, institutional delivery aid, and child health screening.',
    examples: 'Ayushman Bharat PM-JAY, MJPJAY, PMMVY, JSY, RBSK',
  },
  {
    name: 'Women and Child Welfare',
    description:
      'Monthly financial assistance, girl-child savings & grants, nutrition, and crisis protection centres.',
    examples: 'Majhi Ladki Bahin, Lek Ladki, Sukanya Samriddhi, POSHAN 2.0',
  },
  {
    name: 'Employment',
    description:
      'Rural wage guarantee, skill training, paid apprenticeships, and micro-enterprise subsidies.',
    examples: 'MGNREGS, PMKVY, DDU-GKY, MAPS, PMEGP',
  },
  {
    name: 'Housing',
    description:
      'Subsidized pucca home construction grants and urban affordable housing interest support.',
    examples: 'PMAY-G, PMAY-U 2.0, Ramai Awas, Shabari & Modi Awas',
  },
  {
    name: 'Financial Assistance',
    description:
      'Collateral-free business loans, street vendor working capital, artisan toolkits, and startup credit.',
    examples: 'MUDRA, PM SVANidhi, Stand-Up India, PM Vishwakarma',
  },
  {
    name: 'Social Welfare',
    description:
      'Monthly pensions for senior citizens, destitute persons, widows, and assistive aids for PwDs.',
    examples: 'Sanjay Gandhi Niradhar, Shravanbal Seva, NSAP, CM Vayoshree, ADIP',
  },
];

/**
 * Shared verified database of 47 unique Maharashtra & Central Government schemes
 * across all 8 categories (deduplicated; preserving all existing valid scheme IDs).
 */
export const WELFARE_SCHEMES: WelfareScheme[] = [
  ...SCHEMES_CATALOG_PART_1,
  ...SCHEMES_CATALOG_PART_2,
];

function formatInr(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}

export function evaluateSchemeEligibility(
  scheme: WelfareScheme,
  profile: CitizenProfile
): { status: EligibilityStatus; reason: string } {
  const rules = scheme.eligibilityRules;
  const disqualifiers: string[] = [];

  // Special verified policy provisions:
  // 1. Ayushman Bharat PM-JAY covers senior citizens aged 70+ regardless of income (Ayushman Vaya Vandana).
  const isAyushmanSenior =
    scheme.id === 'ayushman-bharat-pmjay' && profile.age >= 70;
  // 2. Saksham Anganwadi & POSHAN 2.0 covers children aged 0-6 of any gender, plus adolescent girls & pregnant/lactating women.
  const isPoshanChild =
    scheme.id === 'saksham-anganwadi-poshan-2' && profile.age <= 6;
  // 3. DDU-GKY relaxes upper age limit from 35 to 45 for female candidates.
  const effectiveMaxAge =
    scheme.id === 'ddu-gky' && profile.gender === 'Female'
      ? 45
      : rules.maxAge;

  if (rules.minAge !== undefined && profile.age < rules.minAge) {
    disqualifiers.push(`Minimum age ${rules.minAge} yrs (profile: ${profile.age})`);
  }
  if (effectiveMaxAge !== undefined && profile.age > effectiveMaxAge) {
    disqualifiers.push(`Maximum age ${effectiveMaxAge} yrs (profile: ${profile.age})`);
  }

  if (
    !isPoshanChild &&
    rules.gender &&
    rules.gender !== 'Any' &&
    profile.gender !== rules.gender
  ) {
    disqualifiers.push(`For ${rules.gender} applicants`);
  }

  if (
    !isAyushmanSenior &&
    rules.maxIncome !== undefined &&
    profile.annualIncome > rules.maxIncome
  ) {
    disqualifiers.push(
      `Income limit ${formatInr(rules.maxIncome)}/yr (profile: ${formatInr(profile.annualIncome)})`
    );
  }

  if (rules.minIncome !== undefined && profile.annualIncome < rules.minIncome) {
    disqualifiers.push(
      `Applies above ${formatInr(rules.minIncome - 1)}/yr (lower slab covered under Post-Matric Scholarship)`
    );
  }

  if (rules.occupations && rules.occupations.length > 0) {
    const normalizedProfileOcc = profile.occupation.toLowerCase();
    const equivalentMap: Record<string, string[]> = {
      'woman entrepreneur': ['woman entrepreneur', 'self-employed'],
      'small business owner': ['small business owner', 'self-employed'],
      'daily wage worker': ['daily wage worker', 'daily wage'],
      'daily wage': ['daily wage', 'daily wage worker'],
      'construction worker': ['construction worker', 'daily wage', 'self-employed'],
      'rural household': ['rural household', 'daily wage', 'farmer', 'self-employed'],
      'person with disability': [
        'person with disability',
        'job seeker',
        'self-employed',
        'daily wage',
      ],
    };
    const effectiveOccupations = equivalentMap[normalizedProfileOcc] ?? [
      normalizedProfileOcc,
    ];
    const occupationMatches = rules.occupations.some((occ) =>
      effectiveOccupations.includes(occ.toLowerCase())
    );
    if (!occupationMatches) {
      disqualifiers.push(`Targeted for ${rules.occupations.slice(0, 3).join(' / ')}`);
    }
  }

  if (disqualifiers.length > 0) {
    return {
      status: 'Not Eligible',
      reason: `${disqualifiers.join(' · ')}. Subject to official department rules.`,
    };
  }

  // Stand-Up India: Women entrepreneurs 18+ directly qualify without SC/ST verification; Male applicants require SC/ST verification.
  if (scheme.id === 'stand-up-india' && profile.gender === 'Female') {
    return {
      status: 'Eligible',
      reason:
        'Matches Women entrepreneur age criteria (18+) for a greenfield enterprise loan; subject to bank appraisal and official verification.',
    };
  }

  // Ayushman Vaya Vandana for 70+
  if (isAyushmanSenior) {
    return {
      status: 'Eligible',
      reason:
        'Senior citizens aged 70+ qualify under Ayushman Vaya Vandana regardless of income; generate Ayushman Card via Aadhaar e-KYC.',
    };
  }

  // ADIP Scheme directly matches PwD profile within income ceiling
  if (
    scheme.id === 'adip-scheme' &&
    profile.occupation.toLowerCase() === 'person with disability'
  ) {
    return {
      status: 'Eligible',
      reason:
        'Matches Person with Disability profile and income ceiling (100% free aids ≤ ₹2.70 Lakh/yr); apply with valid UDID / ≥ 40% disability certificate.',
    };
  }

  if (rules.requiresAdditionalVerification) {
    return {
      status: 'Possibly Eligible',
      reason: rules.verificationNote ?? scheme.eligibilityExplanation,
    };
  }

  return {
    status: 'Eligible',
    reason: scheme.eligibilityExplanation,
  };
}

const STATUS_SORT_ORDER: Record<EligibilityStatus, number> = {
  Eligible: 0,
  'Possibly Eligible': 1,
  'Not Eligible': 2,
};

export function evaluateAllSchemesForProfile(
  profile: CitizenProfile,
  options?: { category?: SchemeCategory | 'All'; level?: SchemeLevel | 'All' }
): SchemeEvaluationResult[] {
  const results: SchemeEvaluationResult[] = [];

  for (const scheme of WELFARE_SCHEMES) {
    if (
      options?.category &&
      options.category !== 'All' &&
      scheme.category !== options.category
    ) {
      continue;
    }
    if (
      options?.level &&
      options.level !== 'All' &&
      scheme.level !== options.level
    ) {
      continue;
    }

    const { status, reason } = evaluateSchemeEligibility(scheme, profile);
    results.push({ scheme, status, reason });
  }

  results.sort(
    (a, b) => STATUS_SORT_ORDER[a.status] - STATUS_SORT_ORDER[b.status]
  );

  return results;
}

export function matchSchemesForProfile(
  profile: CitizenProfile,
  options?: { category?: SchemeCategory | 'All'; level?: SchemeLevel | 'All' }
): {
  scheme: WelfareScheme;
  status: 'Eligible' | 'Possibly Eligible';
  reason: string;
}[] {
  return evaluateAllSchemesForProfile(profile, options)
    .filter(
      (item): item is {
        scheme: WelfareScheme;
        status: 'Eligible' | 'Possibly Eligible';
        reason: string;
      } => item.status !== 'Not Eligible'
    );
}
