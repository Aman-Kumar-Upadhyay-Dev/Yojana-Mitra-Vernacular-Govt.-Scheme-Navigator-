import type { WelfareScheme } from './schemes';

/**
 * Verified Maharashtra & Central Government Welfare Schemes — Part 2
 * Categories: Employment (6), Housing (5), Financial Assistance (4), Social Welfare (5)
 */
export const SCHEMES_CATALOG_PART_2: WelfareScheme[] = [
  // ============================================================================
  // 5. EMPLOYMENT (6 Schemes)
  // ============================================================================
  {
    id: 'mgnregs',
    name: 'Mahatma Gandhi National Rural Employment Guarantee Scheme (MGNREGS)',
    marathiName: 'महात्मा गांधी राष्ट्रीय ग्रामीण रोजगार हमी योजना (मनरेगा)',
    hindiName: 'महात्मा गांधी राष्ट्रीय ग्रामीण रोजगार गारंटी योजना (मनरेगा)',
    level: 'Central',
    category: 'Employment',
    benefit: 'Legal guarantee of at least 100 days of paid unskilled wage employment per rural household / financial year',
    summary:
      'Demand-driven rural livelihood guarantee providing wage employment within 5 km of residence with direct bank wage transfers.',
    eligibilityExplanation:
      'Open to all adult members (aged 18+) of rural households willing to perform unskilled manual work; no income limit applies. Applicable to rural Gram Panchayat residents.',
    applicationProcess:
      'Apply at your local Gram Panchayat (in writing or orally) with photograph and address proof to obtain a free MGNREGA Job Card, then submit a work demand application to receive employment within 15 days.',
    eligibilityRules: {
      minAge: 18,
      occupations: ['Farmer', 'Daily Wage', 'Job Seeker', 'Unemployed', 'Self-Employed'],
      gender: 'Any',
      requiresAdditionalVerification: true,
      verificationNote:
        'Matches adult age (18+); requires rural Gram Panchayat residency and MGNREGA Job Card registration.',
    },
    officialUrl: 'https://nrega.nic.in/',
    officialPortalName: 'nrega.nic.in',
    verifiedDate: 'December 2026',
    documents: [
      {
        id: 'aadhaar',
        name: 'Aadhaar Card',
        defaultStatus: 'Available',
        whereToGet: 'UIDAI Portal',
        note: 'Required for Job Card verification and Aadhaar-based wage payment.',
      },
      {
        id: 'mgnrega-job-card',
        name: 'MGNREGA Job Card',
        defaultStatus: 'Required',
        whereToGet: 'Local Gram Panchayat Office',
        note: 'Issued free of cost within 15 days of household registration.',
      },
      {
        id: 'bank-passbook',
        name: 'Bank / Post Office Passbook',
        defaultStatus: 'Available',
        whereToGet: 'Your Bank Branch / India Post',
        note: 'Aadhaar-seeded account for direct wage credit.',
      },
    ],
  },
  {
    id: 'pmkvy-skill-india',
    name: 'Pradhan Mantri Kaushal Vikas Yojana',
    marathiName: 'प्रधानमंत्री कौशल्य विकास योजना (PMKVY)',
    hindiName: 'प्रधानमंत्री कौशल विकास योजना (PMKVY)',
    level: 'Central',
    category: 'Employment',
    benefit: '100% free industry-aligned NSQF skill training, assessment, government certification & placement support',
    summary:
      'Flagship Ministry of Skill Development & Entrepreneurship scheme providing free Short-Term Training (STT) and Recognition of Prior Learning (RPL) to Indian youth.',
    eligibilityExplanation:
      'Open to Indian citizens aged 15–45 who are unemployed youth, students, school/college dropouts, or existing informal workers seeking skill certification. No income limit.',
    applicationProcess:
      'Register on Skill India Digital Hub (skillindiadigital.gov.in), complete Aadhaar e-KYC, choose a nearby PMKVY Training Centre and sector course, attend training, and complete NSQF assessment.',
    eligibilityRules: {
      minAge: 15,
      maxAge: 45,
      occupations: ['Student', 'Job Seeker', 'Unemployed', 'Self-Employed', 'Daily Wage'],
      gender: 'Any',
    },
    officialUrl: 'https://www.skillindiadigital.gov.in/',
    officialPortalName: 'skillindiadigital.gov.in',
    verifiedDate: 'December 2026',
    documents: [
      {
        id: 'aadhaar',
        name: 'Aadhaar Card',
        defaultStatus: 'Available',
        whereToGet: 'UIDAI Portal',
        note: 'Mandatory for Skill India Digital e-KYC enrollment.',
      },
      {
        id: 'bank-passbook',
        name: 'Bank Account Passbook',
        defaultStatus: 'Available',
        whereToGet: 'Your Bank Branch',
        note: 'Aadhaar-seeded account for any applicable candidate DBT support.',
      },
      {
        id: 'edu-cert',
        name: 'Educational Qualification Certificate (if required by course)',
        defaultStatus: 'Required',
        whereToGet: 'School / College / Board',
        note: 'Course entry criteria depend on selected NSQF job role.',
      },
    ],
  },
  {
    id: 'ddu-gky',
    name: 'Deen Dayal Upadhyaya Grameen Kaushalya Yojana',
    marathiName: 'दीनदयाळ उपाध्याय ग्रामीण कौशल्य योजना (DDU-GKY)',
    hindiName: 'दीनदयाल उपाध्याय ग्रामीण कौशल्य योजना (DDU-GKY)',
    level: 'Central',
    category: 'Employment',
    benefit: '100% free residential/non-residential skill training, uniform, study material & placement assistance with post-placement support',
    summary:
      'Ministry of Rural Development placement-linked skill training programme transforming rural poor youth into an economically independent formal workforce.',
    eligibilityExplanation:
      'For rural poor youth aged 15–35 (relaxed up to 45 years for women, SC/ST, PwD, and special vulnerable groups), prioritizing BPL households, MGNREGA worker families, and SHG households.',
    applicationProcess:
      'Register online on Kaushal Panjee (kaushalpanjee.nic.in) or approach your District Mission Management Unit (MSRLM / Umed in Maharashtra) or Gram Panchayat mobilization camp.',
    eligibilityRules: {
      minAge: 15,
      maxAge: 35,
      maxIncome: 250000,
      occupations: ['Student', 'Job Seeker', 'Unemployed', 'Daily Wage', 'Farmer'],
      gender: 'Any',
      requiresAdditionalVerification: true,
      verificationNote:
        'Matches youth age and low-income range (upper age relaxed to 45 for women/SC/ST/PwD); requires rural poor / BPL / MGNREGA / SHG household verification.',
    },
    officialUrl: 'https://kaushalpanjee.nic.in/',
    officialPortalName: 'kaushalpanjee.nic.in / DDU-GKY',
    verifiedDate: 'December 2026',
    documents: [
      {
        id: 'aadhaar',
        name: 'Aadhaar Card',
        defaultStatus: 'Available',
        whereToGet: 'UIDAI Portal',
        note: 'Required for Kaushal Panjee registration.',
      },
      {
        id: 'ration-card',
        name: 'BPL Ration Card / MGNREGA Job Card / SHG Proof',
        defaultStatus: 'Required',
        whereToGet: 'Gram Panchayat / Food & Civil Supplies Dept',
        note: 'Confirms rural poor household eligibility.',
      },
      {
        id: 'edu-cert',
        name: 'School / College Marksheet',
        defaultStatus: 'Required',
        whereToGet: 'School / Board',
        note: 'Verifies age and trade eligibility.',
      },
      {
        id: 'bank-passbook',
        name: 'Bank Account Passbook',
        defaultStatus: 'Available',
        whereToGet: 'Your Bank Branch',
        note: 'For post-placement support and stipend transfers.',
      },
    ],
  },
  {
    id: 'maharashtra-apprenticeship-promotion',
    name: 'Maharashtra Apprenticeship Promotion Scheme',
    marathiName: 'महाराष्ट्र शिकाऊ उमेदवारी प्रोत्साहन योजना (MAPS)',
    hindiName: 'महाराष्ट्र प्रशिक्षुता प्रोत्साहन योजना (MAPS)',
    level: 'Maharashtra',
    category: 'Employment',
    benefit: 'Monthly apprenticeship stipend support (State reimburses 75% of stipend up to ₹5,000 / month to engaging establishments)',
    summary:
      'Maharashtra Skill Development & Entrepreneurship initiative expanding paid industry apprenticeships for ITI, diploma, and graduate youth across establishments in the state.',
    eligibilityExplanation:
      'For youth aged 14+ (18+ for designated industrial trades) with relevant ITI, 10th/12th, Diploma, or Degree qualifications enrolled as apprentices in Maharashtra establishments under the Apprentices Act.',
    applicationProcess:
      'Register as a candidate on the National Apprenticeship Promotion Portal (apprenticeshipindia.gov.in) and Mahaswayam (rojgar.mahaswayam.gov.in), complete e-KYC, apply to Maharashtra establishment openings, and sign an online apprenticeship contract.',
    eligibilityRules: {
      minAge: 16,
      maxAge: 35,
      occupations: ['Student', 'Job Seeker', 'Unemployed'],
      gender: 'Any',
    },
    officialUrl: 'https://www.apprenticeshipindia.gov.in/',
    officialPortalName: 'apprenticeshipindia.gov.in / Mahaswayam',
    verifiedDate: 'December 2026',
    documents: [
      {
        id: 'aadhaar',
        name: 'Aadhaar Card',
        defaultStatus: 'Available',
        whereToGet: 'UIDAI Portal',
        note: 'Mandatory for Apprenticeship India e-KYC.',
      },
      {
        id: 'edu-cert',
        name: '10th / 12th / ITI / Diploma / Degree Certificate',
        defaultStatus: 'Required',
        whereToGet: 'Board / ITI / University',
        note: 'Determines eligible designated or optional trade.',
      },
      {
        id: 'domicile',
        name: 'Maharashtra Domicile Certificate',
        defaultStatus: 'Required',
        whereToGet: 'Aaple Sarkar Portal',
        note: 'Confirms state residency for Maharashtra promotion benefits.',
      },
      {
        id: 'bank-passbook',
        name: 'Aadhaar-Seeded Bank Passbook',
        defaultStatus: 'Available',
        whereToGet: 'Your Bank Branch',
        note: 'Required for monthly DBT apprenticeship stipend.',
      },
    ],
  },
  {
    id: 'yuva-karya-prashikshan',
    name: 'Mukhyamantri Yuva Karya Prashikshan Yojana',
    marathiName: 'मुख्यमंत्री युवा कार्य प्रशिक्षण योजना',
    hindiName: 'मुख्यमंत्री युवा कार्य प्रशिक्षण योजना',
    level: 'Maharashtra',
    category: 'Employment',
    benefit: '₹6,000 to ₹10,000 / month paid internship stipend for 6 months',
    summary:
      'Connects young job-seekers (aged 18–35) in Maharashtra with industry and government workplace internships.',
    eligibilityExplanation:
      'Open to Maharashtra youth aged 18–35 with 12th pass, ITI, Diploma, Graduate, or Postgraduate qualifications registered on Mahaswayam.',
    applicationProcess:
      'Register on rojgar.mahaswayam.gov.in, complete Aadhaar & qualification profile, apply to listed workplace internships in your district, and receive monthly DBT stipends after joining.',
    eligibilityRules: {
      minAge: 18,
      maxAge: 35,
      occupations: ['Student', 'Job Seeker', 'Unemployed'],
      gender: 'Any',
    },
    officialUrl: 'https://rojgar.mahaswayam.gov.in/',
    officialPortalName: 'Mahaswayam Portal',
    verifiedDate: 'December 2026',
    documents: [
      {
        id: 'aadhaar',
        name: 'Aadhaar Card',
        defaultStatus: 'Available',
        whereToGet: 'UIDAI Portal',
        note: 'Used for Mahaswayam registration.',
      },
      {
        id: 'domicile',
        name: 'Domicile Certificate',
        defaultStatus: 'Required',
        whereToGet: 'Aaple Sarkar Portal',
        note: 'Confirms Maharashtra residency.',
      },
      {
        id: 'bank-passbook',
        name: 'Bank Passbook',
        defaultStatus: 'Available',
        whereToGet: 'Your Bank Branch',
        note: 'Aadhaar-seeded savings account for monthly stipend.',
      },
      {
        id: 'edu-cert',
        name: 'Educational Qualification Certificate',
        defaultStatus: 'Required',
        whereToGet: 'School / College / Board',
        note: '12th / ITI / Diploma / Degree marksheet.',
      },
    ],
  },
  {
    id: 'pmegp-kvic',
    name: "Prime Minister's Employment Generation Programme",
    marathiName: 'पंतप्रधान रोजगार निर्मिती कार्यक्रम (PMEGP)',
    hindiName: 'प्रधानमंत्री रोजगार सृजन कार्यक्रम (PMEGP)',
    level: 'Central',
    category: 'Employment',
    benefit: '15% to 35% margin money subsidy on project cost up to ₹50 Lakh (manufacturing) or ₹20 Lakh (services)',
    summary:
      'Credit-linked subsidy programme by Ministry of MSME / KVIC helping citizens set up new micro-enterprises in rural and urban non-farm sectors.',
    eligibilityExplanation:
      'Open to any Indian citizen aged 18+ with no income ceiling (minimum 8th pass required for manufacturing projects > ₹10 Lakh or service projects > ₹5 Lakh). Higher 25%–35% subsidy for rural areas and SC/ST/OBC/Women/PwD/Minority applicants.',
    applicationProcess:
      'Apply online at the KVIC PMEGP e-Portal (kviconline.gov.in/pmegpeportal/), select implementing agency (KVIC / KVIB / DIC), upload project report & KYC, attend bank appraisal, and complete mandatory EDP training before subsidy release.',
    eligibilityRules: {
      minAge: 18,
      occupations: ['Self-Employed', 'Job Seeker', 'Unemployed', 'Farmer', 'Daily Wage'],
      gender: 'Any',
    },
    officialUrl: 'https://www.kviconline.gov.in/pmegpeportal/',
    officialPortalName: 'KVIC PMEGP e-Portal',
    verifiedDate: 'December 2026',
    documents: [
      {
        id: 'aadhaar',
        name: 'Aadhaar Card & PAN Card',
        defaultStatus: 'Available',
        whereToGet: 'UIDAI / Income Tax Dept',
        note: 'Mandatory identity and bank credit appraisal KYC.',
      },
      {
        id: 'project-report',
        name: 'Detailed Project Report (DPR)',
        defaultStatus: 'Required',
        whereToGet: 'DIC / KVIC / Self-Prepared Template on PMEGP Portal',
        note: 'Outlines capital expenditure, working capital, and viability.',
      },
      {
        id: 'edu-cert',
        name: 'Educational Qualification Certificate (8th Pass+ for larger units)',
        defaultStatus: 'Required',
        whereToGet: 'School / Board',
        note: 'Required for manufacturing > ₹10 Lakh or service > ₹5 Lakh.',
      },
      {
        id: 'caste-cert',
        name: 'Special Category / Caste / Rural Area Certificate (if applicable)',
        defaultStatus: 'Required',
        whereToGet: 'Tehsildar / Gram Panchayat / SDO',
        note: 'Enables enhanced 25% (urban) or 35% (rural) margin money subsidy.',
      },
    ],
  },

  // ============================================================================
  // 6. HOUSING (5 Schemes)
  // ============================================================================
  {
    id: 'pmay-gramin',
    name: 'Pradhan Mantri Awas Yojana – Gramin',
    marathiName: 'प्रधानमंत्री आवास योजना – ग्रामीण (PMAY-G)',
    hindiName: 'प्रधानमंत्री आवास योजना – ग्रामीण (PMAY-G)',
    level: 'Central',
    category: 'Housing',
    benefit: '₹1,20,000 unit assistance in plain areas (₹1,30,000 in hilly/IAP areas) + 90–95 days MGNREGA wages & toilet grant',
    summary:
      'Central rural housing mission providing financial assistance to homeless and kutcha-house rural families to build a pucca house with basic amenities.',
    eligibilityExplanation:
      'Targets rural households without a pucca house (0, 1, or 2 room kutcha wall/roof houses) prioritized via SECC 2011 / Awaas+ survey verified by Gram Sabha.',
    applicationProcess:
      'Beneficiaries are identified via SECC / Awaas+ survey and prioritized by Gram Sabha. Verify status on pmayg.nic.in or contact your Gram Panchayat / Block Development Officer (Panchayat Samiti) with Aadhaar and bank details.',
    eligibilityRules: {
      minAge: 18,
      maxIncome: 300000,
      gender: 'Any',
      requiresAdditionalVerification: true,
      verificationNote:
        'Matches adult age and low-income range; requires rural household without pucca house and Gram Sabha / Awaas+ beneficiary list verification.',
    },
    officialUrl: 'https://pmayg.nic.in/',
    officialPortalName: 'pmayg.nic.in',
    verifiedDate: 'December 2026',
    documents: [
      {
        id: 'aadhaar',
        name: 'Aadhaar Card',
        defaultStatus: 'Available',
        whereToGet: 'UIDAI Portal',
        note: 'Consent form and Aadhaar verification at Gram Panchayat.',
      },
      {
        id: 'mgnrega-job-card',
        name: 'MGNREGA Job Card (if available)',
        defaultStatus: 'Required',
        whereToGet: 'Gram Panchayat Office',
        note: 'Enables 90–95 days of unskilled labor wage convergence.',
      },
      {
        id: 'bank-passbook',
        name: 'Aadhaar-Seeded Bank Account Passbook',
        defaultStatus: 'Available',
        whereToGet: 'Your Bank Branch',
        note: 'Required for geo-tagged installment DBT transfers.',
      },
      {
        id: 'no-pucca-affidavit',
        name: 'Self-Declaration (No Pucca House)',
        defaultStatus: 'Required',
        whereToGet: 'Gram Panchayat Office',
        note: 'Confirms household does not own a pucca home anywhere in India.',
      },
    ],
  },
  {
    id: 'pmay-urban-2',
    name: 'Pradhan Mantri Awas Yojana – Urban 2.0',
    marathiName: 'प्रधानमंत्री आवास योजना – शहरी २.० (PMAY-U 2.0)',
    hindiName: 'प्रधानमंत्री आवास योजना – शहरी 2.0 (PMAY-U 2.0)',
    level: 'Central',
    category: 'Housing',
    benefit: 'Up to ₹2.50 Lakh housing assistance (BLC/AHP) or up to ₹1.80 Lakh Interest Subsidy (ISS) for EWS/LIG/MIG urban families',
    summary:
      'Ministry of Housing & Urban Affairs mission supporting urban EWS, LIG, and MIG families without a pucca house to construct, buy, or rent affordable urban housing.',
    eligibilityExplanation:
      'For urban families without a pucca house anywhere in India across EWS (annual income ≤ ₹3 Lakh), LIG (₹3–6 Lakh), and MIG (up to ₹9 Lakh under ISS; verify exact vertical slab on pmay-urban.gov.in).',
    applicationProcess:
      'Apply online via the official PMAY-U 2.0 Unified Web Portal (pmaymis.gov.in) by selecting your vertical (BLC, AHP, or ISS), completing Aadhaar authentication, uploading income & land/loan documents, and tracking ULB approval.',
    eligibilityRules: {
      minAge: 18,
      maxIncome: 900000,
      gender: 'Any',
      requiresAdditionalVerification: true,
      verificationNote:
        'Matches urban EWS/LIG/MIG income limits (≤ ₹9 Lakh; EWS ≤ ₹3 Lakh for BLC/AHP); requires urban residency and no pucca house ownership anywhere in India.',
    },
    officialUrl: 'https://pmaymis.gov.in/',
    officialPortalName: 'pmaymis.gov.in (PMAY-U 2.0)',
    verifiedDate: 'December 2026',
    documents: [
      {
        id: 'aadhaar',
        name: 'Aadhaar Card (Applicant & Family Members)',
        defaultStatus: 'Available',
        whereToGet: 'UIDAI Portal',
        note: 'Mandatory to prevent duplicate family claims.',
      },
      {
        id: 'income-cert',
        name: 'Family Income Certificate (EWS / LIG / MIG)',
        defaultStatus: 'Missing',
        whereToGet: 'Tehsildar / Aaple Sarkar / ITR',
        note: 'Verifies EWS (≤ ₹3L), LIG (≤ ₹6L), or MIG (≤ ₹9L) bracket.',
      },
      {
        id: 'bank-passbook',
        name: 'Active Bank Account Details',
        defaultStatus: 'Available',
        whereToGet: 'Your Bank Branch',
        note: 'Linked to Aadhaar for subsidy credit.',
      },
      {
        id: 'no-pucca-affidavit',
        name: 'Land Document (for BLC) & No-Pucca-House Affidavit',
        defaultStatus: 'Required',
        whereToGet: 'Municipal Corporation / ULB Ward Office',
        note: 'Required for Beneficiary-Led Construction or AHP verification.',
      },
    ],
  },
  {
    id: 'ramai-awas-gharkul',
    name: 'Ramai Awas Gharkul Yojana (Maharashtra)',
    marathiName: 'रमाई आवास घरकुल योजना (महाराष्ट्र)',
    hindiName: 'रमाई आवास घरकुल योजना (महाराष्ट्र)',
    level: 'Maharashtra',
    category: 'Housing',
    benefit: '₹1,20,000 to ₹2,50,000 financial grant for pucca house construction (varies across rural, municipal council & corporation areas)',
    summary:
      'Maharashtra Social Justice & Special Assistance Department housing scheme providing permanent pucca homes to Scheduled Caste (SC) and Nav-Buddha families.',
    eligibilityExplanation:
      'For SC and Nav-Buddha families with 15+ years Maharashtra residency, owning a plot/kutcha house, not having availed other housing schemes, and meeting income ceiling (₹1 Lakh rural / ₹1.5 Lakh municipal council / ₹2 Lakh municipal corporation; verify latest GR limits with local body).',
    applicationProcess:
      'Apply through your local Gram Panchayat, Panchayat Samiti, or Municipal Corporation / Social Welfare Office with Caste Certificate, 15-year Domicile, Income Certificate, and plot ownership proof.',
    eligibilityRules: {
      minAge: 18,
      maxIncome: 200000,
      gender: 'Any',
      requiresAdditionalVerification: true,
      verificationNote:
        'Matches adult age and income cap (≤ ₹2 Lakh urban / ≤ ₹1 Lakh rural); requires SC/Nav-Buddha caste certificate, 15-year domicile, and plot/no-pucca-house verification.',
    },
    officialUrl: 'https://sjsa.maharashtra.gov.in/',
    officialPortalName: 'sjsa.maharashtra.gov.in',
    verifiedDate: 'December 2026',
    documents: [
      {
        id: 'aadhaar',
        name: 'Aadhaar Card',
        defaultStatus: 'Available',
        whereToGet: 'UIDAI Portal',
        note: 'Applicant identity verification.',
      },
      {
        id: 'caste-cert',
        name: 'SC / Nav-Buddha Caste Certificate',
        defaultStatus: 'Required',
        whereToGet: 'Aaple Sarkar / SDO Office',
        note: 'Mandatory community eligibility certificate.',
      },
      {
        id: 'domicile',
        name: '15-Year Maharashtra Domicile Certificate',
        defaultStatus: 'Missing',
        whereToGet: 'Aaple Sarkar / Tehsil Office',
        note: 'Confirms permanent state residency.',
      },
      {
        id: 'income-cert',
        name: 'Annual Income Certificate',
        defaultStatus: 'Missing',
        whereToGet: 'Tehsildar Office',
        note: 'Must fall within rural/municipal council/corporation income limit.',
      },
      {
        id: '7-12-extract',
        name: 'Plot Ownership Proof (7/12 or Property Card / Namuna 8)',
        defaultStatus: 'Required',
        whereToGet: 'Gram Panchayat / City Survey Office',
        note: 'Proves available residential plot for Gharkul construction.',
      },
      {
        id: 'bank-passbook',
        name: 'Bank Passbook',
        defaultStatus: 'Available',
        whereToGet: 'Your Bank Branch',
        note: 'For DBT release of construction tranches.',
      },
    ],
  },
  {
    id: 'shabari-adivasi-gharkul',
    name: 'Shabari Adivasi Gharkul Yojana (Maharashtra)',
    marathiName: 'शबरी आदिवासी घरकुल योजना (महाराष्ट्र)',
    hindiName: 'शबरी आदिवासी घरकुल योजना (महाराष्ट्र)',
    level: 'Maharashtra',
    category: 'Housing',
    benefit: '₹1,20,000 to ₹2,50,000 housing construction grant (higher slab in tribal/hilly & urban areas) + MGNREGA wage convergence',
    summary:
      'Maharashtra Tribal Development Department housing scheme enabling Scheduled Tribe (ST) families living in kutcha shelters to build safe, all-weather pucca homes.',
    eligibilityExplanation:
      'For Scheduled Tribe (ST) permanent residents of Maharashtra who do not own a pucca house and meet state income limits (typically ≤ ₹1.20 Lakh rural / ≤ ₹2 Lakh urban; verify exact district limit with Integrated Tribal Development Project office).',
    applicationProcess:
      'Submit application through Gram Panchayat / Gram Sabha or Integrated Tribal Development Project (ITDP) / Panchayat Samiti office with ST Caste Certificate, domicile, income certificate, and land/Namuna 8 extract.',
    eligibilityRules: {
      minAge: 18,
      maxIncome: 200000,
      gender: 'Any',
      requiresAdditionalVerification: true,
      verificationNote:
        'Matches adult age and low-income threshold; requires ST caste certificate, Maharashtra domicile, and Gram Sabha / ITDP verification of no pucca house.',
    },
    officialUrl: 'https://tribal.maharashtra.gov.in/',
    officialPortalName: 'tribal.maharashtra.gov.in',
    verifiedDate: 'December 2026',
    documents: [
      {
        id: 'aadhaar',
        name: 'Aadhaar Card',
        defaultStatus: 'Available',
        whereToGet: 'UIDAI Portal',
        note: 'Required for beneficiary verification and DBT.',
      },
      {
        id: 'caste-cert',
        name: 'Scheduled Tribe (ST) Caste Certificate',
        defaultStatus: 'Required',
        whereToGet: 'Aaple Sarkar / SDO Office',
        note: 'Mandatory ST eligibility document.',
      },
      {
        id: 'domicile',
        name: 'Maharashtra Domicile Certificate',
        defaultStatus: 'Missing',
        whereToGet: 'Aaple Sarkar / Tehsil Office',
        note: 'Confirms permanent state residency.',
      },
      {
        id: 'income-cert',
        name: 'Annual Family Income Certificate',
        defaultStatus: 'Missing',
        whereToGet: 'Tehsildar Office',
        note: 'Confirms low-income / BPL eligibility.',
      },
      {
        id: '7-12-extract',
        name: 'Land Record (7/12 / Namuna 8 / Forest Rights Patta)',
        defaultStatus: 'Required',
        whereToGet: 'Gram Panchayat / Talathi Office',
        note: 'Establishes available plot for house construction.',
      },
    ],
  },
  {
    id: 'modi-awas-gharkul',
    name: 'Modi Awas Gharkul Yojana (Maharashtra)',
    marathiName: 'मोदी आवास घरकुल योजना (महाराष्ट्र)',
    hindiName: 'मोदी आवास घरकुल योजना (महाराष्ट्र)',
    level: 'Maharashtra',
    category: 'Housing',
    benefit: '₹1,20,000 unit assistance for rural pucca house construction (plus MGNREGA & Swachh Bharat convergence where eligible)',
    summary:
      'Maharashtra Other Backward Bahujan Welfare Department housing scheme building pucca homes for homeless and kutcha-house OBC, VJNT, and SBC families in rural areas.',
    eligibilityExplanation:
      'For OBC, VJNT, and SBC rural families residing in Maharashtra for 15+ years with annual family income ≤ ₹1,20,000 who do not own a pucca house or have availed other government housing grants.',
    applicationProcess:
      'Apply through your local Gram Panchayat / Block Development Officer (Panchayat Samiti) during Gram Sabha beneficiary prioritization, submitting Caste Certificate, 15-year domicile, income certificate, and plot proof.',
    eligibilityRules: {
      minAge: 18,
      maxIncome: 120000,
      gender: 'Any',
      requiresAdditionalVerification: true,
      verificationNote:
        'Matches adult age and income limit (≤ ₹1.20 Lakh); requires OBC/VJNT/SBC caste certificate, rural Maharashtra domicile, and Gram Sabha verification.',
    },
    officialUrl: 'https://rdd.maharashtra.gov.in/',
    officialPortalName: 'Maharashtra RDD / OBC Welfare',
    verifiedDate: 'December 2026',
    documents: [
      {
        id: 'aadhaar',
        name: 'Aadhaar Card',
        defaultStatus: 'Available',
        whereToGet: 'UIDAI Portal',
        note: 'Beneficiary KYC and DBT verification.',
      },
      {
        id: 'caste-cert',
        name: 'OBC / VJNT / SBC Caste Certificate',
        defaultStatus: 'Required',
        whereToGet: 'Aaple Sarkar / SDO Office',
        note: 'Mandatory community verification.',
      },
      {
        id: 'domicile',
        name: '15-Year Maharashtra Domicile Certificate',
        defaultStatus: 'Missing',
        whereToGet: 'Aaple Sarkar / Tehsil Office',
        note: 'Verifies permanent state residency.',
      },
      {
        id: 'income-cert',
        name: 'Annual Income Certificate (≤ ₹1,20,000)',
        defaultStatus: 'Missing',
        whereToGet: 'Tehsildar Office',
        note: 'Confirms annual household income ceiling.',
      },
      {
        id: '7-12-extract',
        name: 'Plot Ownership Proof (7/12 or Namuna 8)',
        defaultStatus: 'Required',
        whereToGet: 'Gram Panchayat / Talathi Office',
        note: 'Confirms land availability for house construction.',
      },
    ],
  },

  // ============================================================================
  // 7. FINANCIAL ASSISTANCE (4 Schemes)
  // ============================================================================
  {
    id: 'pm-mudra-yojana',
    name: 'Pradhan Mantri MUDRA Yojana',
    marathiName: 'प्रधानमंत्री मुद्रा योजना (PMMY)',
    hindiName: 'प्रधानमंत्री मुद्रा योजना (PMMY)',
    level: 'Central',
    category: 'Financial Assistance',
    benefit: 'Collateral-free business loans: Shishu (up to ₹50,000), Kishor (₹50,001–₹5L), Tarun (₹5L–₹10L) & Tarun Plus (up to ₹20L)',
    summary:
      'Central micro-finance scheme providing collateral-free institutional credit to non-corporate, non-farm micro and small enterprises across manufacturing, trading, services, and agri-allied sectors.',
    eligibilityExplanation:
      'Open to any Indian citizen aged 18+ with a viable small business plan for non-farm or agri-allied income generation and no prior bank loan default. Tarun Plus (up to ₹20 Lakh) applies to borrowers who successfully repaid previous Tarun loans.',
    applicationProcess:
      'Apply online via the National JanSamarth Portal (jansamarth.in) or udyamimitra.in, or approach any scheduled commercial bank, RRB, cooperative bank, or NBFC-MFI with KYC and business plan.',
    eligibilityRules: {
      minAge: 18,
      occupations: ['Self-Employed', 'Farmer', 'Job Seeker', 'Daily Wage', 'Unemployed'],
      gender: 'Any',
    },
    officialUrl: 'https://www.jansamarth.in/',
    officialPortalName: 'jansamarth.in / mudra.org.in',
    verifiedDate: 'December 2026',
    documents: [
      {
        id: 'aadhaar',
        name: 'Aadhaar Card & PAN Card',
        defaultStatus: 'Available',
        whereToGet: 'UIDAI / Income Tax Dept',
        note: 'Standard identity and KYC verification.',
      },
      {
        id: 'business-proof',
        name: 'Business Plan / Udyam Registration / Shop Act License',
        defaultStatus: 'Required',
        whereToGet: 'udyamregistration.gov.in / Aaple Sarkar',
        note: 'Establishes nature and viability of micro-enterprise.',
      },
      {
        id: 'bank-passbook',
        name: 'Bank Statement (Last 6 Months)',
        defaultStatus: 'Available',
        whereToGet: 'Your Bank Branch',
        note: 'Reviewed by lending bank for Kishor/Tarun loans.',
      },
    ],
  },
  {
    id: 'pm-svanidhi',
    name: "PM Street Vendor's AtmaNirbhar Nidhi (PM SVANidhi)",
    marathiName: 'पीएम स्वनिधी योजना (पथविक्रेता आत्मनिर्भर निधी)',
    hindiName: 'पीएम स्वनिधि योजना (स्ट्रीट वेंडर आत्मनिर्भर निधि)',
    level: 'Central',
    category: 'Financial Assistance',
    benefit: 'Collateral-free working capital loans of ₹10,000 → ₹20,000 → ₹50,000 + 7% interest subsidy & digital cashback',
    summary:
      'Ministry of Housing & Urban Affairs micro-credit scheme empowering urban and peri-urban street vendors with affordable working capital loans and digital payment incentives.',
    eligibilityExplanation:
      'For street vendors engaged in vending in urban / surrounding peri-urban areas holding a Certificate of Vending (CoV), Urban Local Body (ULB) ID card, or Letter of Recommendation (LoR) from ULB/TVC.',
    applicationProcess:
      'Apply online at pmsvanidhi.mohua.gov.in or via JanSamarth / nearest CSC centre using Aadhaar, ULB Vending Certificate or LoR, and active bank account linked with mobile number.',
    eligibilityRules: {
      minAge: 18,
      occupations: ['Self-Employed', 'Daily Wage'],
      gender: 'Any',
      requiresAdditionalVerification: true,
      verificationNote:
        'Matches adult self-employed/informal worker profile; requires Urban Local Body (ULB) Certificate of Vending, ID card, or Letter of Recommendation (LoR).',
    },
    officialUrl: 'https://pmsvanidhi.mohua.gov.in/',
    officialPortalName: 'pmsvanidhi.mohua.gov.in',
    verifiedDate: 'December 2026',
    documents: [
      {
        id: 'aadhaar',
        name: 'Aadhaar Card (Mobile-Linked)',
        defaultStatus: 'Available',
        whereToGet: 'UIDAI Portal',
        note: 'Mandatory for OTP e-KYC on PM SVANidhi portal.',
      },
      {
        id: 'vending-cert',
        name: 'Certificate of Vending (CoV) / ULB ID / Letter of Recommendation (LoR)',
        defaultStatus: 'Required',
        whereToGet: 'Municipal Corporation / Town Vending Committee (TVC)',
        note: 'Verifies active street vendor status.',
      },
      {
        id: 'bank-passbook',
        name: 'Bank Account Passbook',
        defaultStatus: 'Available',
        whereToGet: 'Your Bank Branch',
        note: 'For loan disbursal, interest subsidy, and UPI cashback.',
      },
    ],
  },
  {
    id: 'stand-up-india',
    name: 'Stand-Up India Scheme',
    marathiName: 'स्टँड-अप इंडिया योजना',
    hindiName: 'स्टैंड-अप इंडिया योजना',
    level: 'Central',
    category: 'Financial Assistance',
    benefit: 'Composite bank loan from ₹10 Lakh to ₹1 Crore for setting up a greenfield enterprise',
    summary:
      'Department of Financial Services credit scheme facilitating bank loans from Scheduled Commercial Banks to promote greenfield entrepreneurship among women and SC/ST borrowers.',
    eligibilityExplanation:
      'Open to Women entrepreneurs and/or Scheduled Caste (SC) / Scheduled Tribe (ST) citizens aged 18+ establishing a new (greenfield) enterprise in manufacturing, services, trading, or agri-allied activities (non-defaulter to any bank).',
    applicationProcess:
      'Apply online at standupmitra.in or jansamarth.in, or visit your nearest Scheduled Commercial Bank branch / Lead District Manager (LDM) office with business project report, KYC, and caste certificate (if SC/ST).',
    eligibilityRules: {
      minAge: 18,
      occupations: ['Self-Employed', 'Job Seeker', 'Unemployed', 'Farmer'],
      gender: 'Any',
      requiresAdditionalVerification: true,
      verificationNote:
        'Targeted specifically at Women entrepreneurs and/or SC/ST applicants aged 18+ launching a new greenfield enterprise; verify eligibility with your bank branch.',
    },
    officialUrl: 'https://www.standupmitra.in/',
    officialPortalName: 'standupmitra.in / JanSamarth',
    verifiedDate: 'December 2026',
    documents: [
      {
        id: 'aadhaar',
        name: 'Aadhaar Card & PAN Card',
        defaultStatus: 'Available',
        whereToGet: 'UIDAI / Income Tax Dept',
        note: 'Promoter identity and credit history verification.',
      },
      {
        id: 'caste-cert',
        name: 'SC / ST Caste Certificate (if applying under SC/ST category)',
        defaultStatus: 'Required',
        whereToGet: 'Aaple Sarkar / SDO Office',
        note: 'Not required if applying under the Women entrepreneur category.',
      },
      {
        id: 'project-report',
        name: 'Greenfield Business Project Report & Address Proof',
        defaultStatus: 'Required',
        whereToGet: 'Prepared by Applicant / DIC Handholding Agency',
        note: 'Details project cost, promoter margin, and business projections.',
      },
      {
        id: 'bank-passbook',
        name: 'Bank Account & Non-Defaulter Declaration',
        defaultStatus: 'Available',
        whereToGet: 'Your Bank Branch',
        note: 'Applicant must not be in default to any bank/financial institution.',
      },
    ],
  },
  {
    id: 'pm-vishwakarma',
    name: 'PM Vishwakarma Scheme',
    marathiName: 'पीएम विश्वकर्मा योजना',
    hindiName: 'पीएम विश्वकर्मा योजना',
    level: 'Central',
    category: 'Financial Assistance',
    benefit: '₹15,000 toolkit e-voucher + ₹500/day skill training stipend + up to ₹3,00,000 collateral-free credit at 5%',
    summary:
      'Supports traditional artisans and craftspeople across 18 trades (carpenters, tailors, potters, goldsmiths, cobblers, masons, barbers, etc.) with recognition, training, toolkits, and concessional loans.',
    eligibilityExplanation:
      'For self-employed artisans aged 18+ working with hands and tools in 18 recognized traditional trades (one member per family; excludes government employees and recent PMEGP/MUDRA/PM SVANidhi borrowers).',
    applicationProcess:
      'Complete biometric Aadhaar registration through your nearest Common Service Centre (CSC) on pmvishwakarma.gov.in, followed by 3-stage verification by Gram Panchayat/ULB, District Implementation Committee, and Screening Committee.',
    eligibilityRules: {
      minAge: 18,
      occupations: ['Self-Employed', 'Daily Wage'],
      gender: 'Any',
      requiresAdditionalVerification: true,
      verificationNote:
        'Matches adult self-employed/artisan age (18+); requires active work in one of the 18 notified traditional Vishwakarma trades and 3-tier verification.',
    },
    officialUrl: 'https://pmvishwakarma.gov.in/',
    officialPortalName: 'pmvishwakarma.gov.in',
    verifiedDate: 'December 2026',
    documents: [
      {
        id: 'aadhaar',
        name: 'Aadhaar Card',
        defaultStatus: 'Available',
        whereToGet: 'UIDAI Portal',
        note: 'Biometric authentication at CSC center.',
      },
      {
        id: 'bank-passbook',
        name: 'Bank Passbook',
        defaultStatus: 'Available',
        whereToGet: 'Your Bank Branch',
        note: 'Required for training stipend, toolkit grant, and concessional loan disbursal.',
      },
      {
        id: 'ration-card',
        name: 'Ration Card',
        defaultStatus: 'Required',
        whereToGet: 'Food & Civil Supplies Dept',
        note: 'Verifies family unit (only one member per family eligible).',
      },
    ],
  },

  // ============================================================================
  // 8. SOCIAL WELFARE (5 Schemes)
  // ============================================================================
  {
    id: 'sanjay-gandhi-niradhar',
    name: 'Sanjay Gandhi Niradhar Anudan Yojana (Maharashtra)',
    marathiName: 'संजय गांधी निराधार अनुदान योजना (महाराष्ट्र)',
    hindiName: 'संजय गांधी निराधार अनुदान योजना (महाराष्ट्र)',
    level: 'Maharashtra',
    category: 'Social Welfare',
    benefit: '₹1,500 / month social security pension via Direct Benefit Transfer',
    summary:
      'Maharashtra state monthly financial assistance for destitute persons below age 65, widows, orphans, terminally ill persons, and persons with severe disabilities.',
    eligibilityExplanation:
      'For Maharashtra residents (15+ years domicile) aged below 65 belonging to destitute, widow, orphan, or disability categories with annual family income ≤ ₹21,000 (₹50,000 for persons with disabilities; verify latest state GR limit at Tehsil office).',
    applicationProcess:
      'Apply online via Aaple Sarkar (aaplesarkar.mahaonline.gov.in) or offline at the Tehsildar / Talathi / District Collectorate Sanjay Gandhi Yojana desk with domicile, income, age, and category certificates.',
    eligibilityRules: {
      minAge: 18,
      maxAge: 64,
      maxIncome: 50000,
      gender: 'Any',
      requiresAdditionalVerification: true,
      verificationNote:
        'Matches age (< 65) and low-income slab (≤ ₹21,000 general / ≤ ₹50,000 PwD); requires 15-year Maharashtra domicile and destitute/widow/disability verification.',
    },
    officialUrl: 'https://aaplesarkar.mahaonline.gov.in/',
    officialPortalName: 'Aaple Sarkar Portal',
    verifiedDate: 'December 2026',
    documents: [
      {
        id: 'aadhaar',
        name: 'Aadhaar Card',
        defaultStatus: 'Available',
        whereToGet: 'UIDAI Portal',
        note: 'Applicant identity and age verification.',
      },
      {
        id: 'domicile',
        name: '15-Year Domicile Certificate',
        defaultStatus: 'Missing',
        whereToGet: 'Aaple Sarkar / Setu Kendra',
        note: '15 years residency proof in Maharashtra.',
      },
      {
        id: 'income-cert',
        name: 'Tehsildar Income Certificate',
        defaultStatus: 'Required',
        whereToGet: 'Tehsildar Office',
        note: 'Income verification from revenue authority.',
      },
      {
        id: 'bank-passbook',
        name: 'Aadhaar-Seeded Bank Passbook',
        defaultStatus: 'Available',
        whereToGet: 'Your Bank Branch',
        note: 'Direct monthly pension credit account.',
      },
    ],
  },
  {
    id: 'shravanbal-seva-pension',
    name: 'Shravanbal Seva Rajya Nivruttivetan Yojana (Maharashtra)',
    marathiName: 'श्रावणबाळ सेवा राज्य निवृत्तीवेतन योजना (महाराष्ट्र)',
    hindiName: 'श्रवणबाल सेवा राज्य निवृत्तिवेतन योजना (महाराष्ट्र)',
    level: 'Maharashtra',
    category: 'Social Welfare',
    benefit: '₹1,500 / month old-age pension (State + IGNOAPS convergence for eligible BPL seniors; verify exact slab with Tehsil)',
    summary:
      'Maharashtra state old-age pension supporting destitute senior citizens aged 65 years and above from low-income and BPL households.',
    eligibilityExplanation:
      'For permanent Maharashtra residents (15+ years domicile) aged 65 years and above belonging to a BPL family or having annual family income ≤ ₹21,000 (verify updated state GR norms with Tehsil office).',
    applicationProcess:
      'Apply online on Aaple Sarkar (aaplesarkar.mahaonline.gov.in) or submit application at Tehsildar / Talathi / Setu Suvidha Kendra with age proof (65+), 15-year residency proof, BPL/income certificate, and bank passbook.',
    eligibilityRules: {
      minAge: 65,
      maxIncome: 21000,
      gender: 'Any',
      requiresAdditionalVerification: true,
      verificationNote:
        'Matches senior citizen age (65+) and income criterion (≤ ₹21,000 or BPL list); requires 15-year Maharashtra domicile verification.',
    },
    officialUrl: 'https://aaplesarkar.mahaonline.gov.in/',
    officialPortalName: 'Aaple Sarkar / SJSA Maharashtra',
    verifiedDate: 'December 2026',
    documents: [
      {
        id: 'aadhaar',
        name: 'Aadhaar Card / Age Proof (65+ Years)',
        defaultStatus: 'Available',
        whereToGet: 'UIDAI / School Leaving / Civil Surgeon Age Cert',
        note: 'Confirms applicant is 65 years or older.',
      },
      {
        id: 'domicile',
        name: '15-Year Maharashtra Residency Proof',
        defaultStatus: 'Missing',
        whereToGet: 'Aaple Sarkar / Tehsil Office',
        note: 'Domicile certificate or valid 15-year residency proof.',
      },
      {
        id: 'income-cert',
        name: 'BPL List Proof or Income Certificate (≤ ₹21,000)',
        defaultStatus: 'Required',
        whereToGet: 'Tehsildar Office / Gram Panchayat',
        note: 'Verifies Group A (BPL) or Group B (income ≤ ₹21,000) eligibility.',
      },
      {
        id: 'bank-passbook',
        name: 'Aadhaar-Seeded Bank Passbook',
        defaultStatus: 'Available',
        whereToGet: 'Your Bank Branch',
        note: 'Required for monthly DBT pension credit.',
      },
    ],
  },
  {
    id: 'nsap-social-assistance',
    name: 'National Social Assistance Programme',
    marathiName: 'राष्ट्रीय सामाजिक सहाय्य कार्यक्रम (NSAP)',
    hindiName: 'राष्ट्रीय सामाजिक सहायता कार्यक्रम (NSAP)',
    level: 'Central',
    category: 'Social Welfare',
    benefit: 'Monthly central pension (₹200–₹500 central share + State top-up) for BPL elderly, widows & severely disabled + ₹20,000 NFBS family benefit',
    summary:
      'Ministry of Rural Development social security umbrella (IGNOAPS, IGNWPS, IGNDPS, NFBS) providing monthly pensions and family relief to Below Poverty Line (BPL) households.',
    eligibilityExplanation:
      'For citizens from Below Poverty Line (BPL) families: Senior citizens aged 60+ (IGNOAPS), widows aged 40–79 (IGNWPS), or persons aged 18–79 with ≥ 80% / multiple disabilities (IGNDPS).',
    applicationProcess:
      'Apply through Gram Panchayat / Tehsil Social Welfare Office or UMANG / Aaple Sarkar portal with BPL family ID, Aadhaar, age/widow/disability certificate, and bank passbook; track status at nsap.nic.in.',
    eligibilityRules: {
      minAge: 60,
      maxIncome: 100000,
      gender: 'Any',
      requiresAdditionalVerification: true,
      verificationNote:
        'Matches senior citizen age (60+ for IGNOAPS) and low-income range; also covers BPL widows (40+) and severely disabled persons (18+) upon BPL list verification.',
    },
    officialUrl: 'https://nsap.nic.in/',
    officialPortalName: 'nsap.nic.in',
    verifiedDate: 'December 2026',
    documents: [
      {
        id: 'aadhaar',
        name: 'Aadhaar Card',
        defaultStatus: 'Available',
        whereToGet: 'UIDAI Portal',
        note: 'Mandatory for NSAP DBT beneficiary deduplication.',
      },
      {
        id: 'ration-card',
        name: 'BPL Ration Card / BPL Survey Number',
        defaultStatus: 'Required',
        whereToGet: 'Gram Panchayat / Food & Civil Supplies Dept',
        note: 'Confirms inclusion in Government BPL list.',
      },
      {
        id: 'age-category-proof',
        name: 'Age Proof (60+) / Widow / Disability Certificate (as applicable)',
        defaultStatus: 'Required',
        whereToGet: 'Tehsildar / Medical Board / Municipal Office',
        note: 'Determines applicable NSAP sub-scheme (IGNOAPS/IGNWPS/IGNDPS).',
      },
      {
        id: 'bank-passbook',
        name: 'Bank / Post Office Passbook',
        defaultStatus: 'Available',
        whereToGet: 'Your Bank Branch / India Post',
        note: 'Aadhaar-linked account for monthly pension transfer.',
      },
    ],
  },
  {
    id: 'cm-vayoshree-mh',
    name: 'Chief Minister Vayoshree Scheme (Maharashtra)',
    marathiName: 'मुख्यमंत्री वयोश्री योजना (महाराष्ट्र)',
    hindiName: 'मुख्यमंत्री वयोश्री योजना (महाराष्ट्र)',
    level: 'Maharashtra',
    category: 'Social Welfare',
    benefit: '₹3,000 one-time direct bank transfer for assistive devices (spectacles, hearing aids, walkers, wheelchairs) & well-being',
    summary:
      'Maharashtra Social Justice & Special Assistance scheme supporting senior citizens aged 65+ with physical/mental health support and assistive devices.',
    eligibilityExplanation:
      'For permanent residents of Maharashtra aged 65 years and above with annual family income ≤ ₹2,00,000 who experience age-related physical or sensory difficulties.',
    applicationProcess:
      'Apply online via cmvayoshree.mahait.org or offline at the District Social Welfare Office / Assistant Commissioner Social Welfare office with Aadhaar, age proof, income self-declaration/certificate, and bank passbook.',
    eligibilityRules: {
      minAge: 65,
      maxIncome: 200000,
      gender: 'Any',
    },
    officialUrl: 'https://sjsa.maharashtra.gov.in/',
    officialPortalName: 'SJSA Maharashtra / CM Vayoshree',
    verifiedDate: 'December 2026',
    documents: [
      {
        id: 'aadhaar',
        name: 'Aadhaar Card / Voter ID (Age 65+ Proof)',
        defaultStatus: 'Available',
        whereToGet: 'UIDAI / Election Commission',
        note: 'Confirms senior citizen age (65 years or above).',
      },
      {
        id: 'income-cert',
        name: 'Income Certificate or Self-Declaration (≤ ₹2,00,000)',
        defaultStatus: 'Missing',
        whereToGet: 'Tehsildar / Aaple Sarkar',
        note: 'Confirms annual family income does not exceed ₹2 Lakh.',
      },
      {
        id: 'domicile',
        name: 'Maharashtra Residency Proof',
        defaultStatus: 'Required',
        whereToGet: 'Aaple Sarkar / Ration Card / Voter ID',
        note: 'Confirms permanent residence in Maharashtra.',
      },
      {
        id: 'bank-passbook',
        name: 'Aadhaar-Linked Nationalized Bank Passbook',
        defaultStatus: 'Available',
        whereToGet: 'Your Bank Branch',
        note: 'For one-time ₹3,000 DBT credit.',
      },
    ],
  },
  {
    id: 'adip-scheme',
    name: 'Assistance to Persons with Disabilities – ADIP Scheme',
    marathiName: 'दिव्यांग व्यक्तींसाठी सहाय्यक साधने व उपकरणे योजना (ADIP)',
    hindiName: 'दिव्यांगजन सहायता उपकरण एवं यंत्र योजना (ADIP)',
    level: 'Central',
    category: 'Social Welfare',
    benefit: 'Free or 50%-subsidized modern assistive aids & appliances (wheelchairs, tricycles, hearing aids, prosthetics, smart canes)',
    summary:
      'Ministry of Social Justice & Empowerment scheme providing scientifically manufactured assistive devices to persons with disabilities through ALIMCO and recognized implementing agencies.',
    eligibilityExplanation:
      'For Indian citizens of any age with ≥ 40% certified benchmark disability (UDID / Disability Certificate): 100% free aids for monthly family income ≤ ₹22,500 (₹2.70 Lakh/year) and 50% subsidy for monthly income ₹22,501–₹30,000 (₹3.60 Lakh/year).',
    applicationProcess:
      'Register on the UDID Portal (swavlambancard.gov.in) and attend an ALIMCO / District Disability Rehabilitation Centre (DDRC) assessment camp or apply through the ADIP / myScheme portal with UDID and income certificate.',
    eligibilityRules: {
      minAge: 0,
      maxIncome: 360000,
      gender: 'Any',
      requiresAdditionalVerification: true,
      verificationNote:
        'Matches income ceiling (100% free ≤ ₹2.70 Lakh/yr; 50% subsidy up to ₹3.60 Lakh/yr); requires valid UDID / ≥ 40% benchmark disability certificate.',
    },
    officialUrl: 'https://www.myscheme.gov.in/schemes/adip',
    officialPortalName: 'myScheme / DEPwD ADIP',
    verifiedDate: 'December 2026',
    documents: [
      {
        id: 'aadhaar',
        name: 'Aadhaar Card',
        defaultStatus: 'Available',
        whereToGet: 'UIDAI Portal',
        note: 'Beneficiary identity verification at assessment camp.',
      },
      {
        id: 'udid-cert',
        name: 'UDID Card / Disability Certificate (≥ 40%)',
        defaultStatus: 'Required',
        whereToGet: 'swavlambancard.gov.in / District Civil Hospital Medical Board',
        note: 'Mandatory benchmark disability certification.',
      },
      {
        id: 'income-cert',
        name: 'Income Certificate / BPL / MGNREGA / Pension Proof',
        defaultStatus: 'Missing',
        whereToGet: 'Tehsildar / Revenue Authority / MP-MLA Certificate',
        note: 'Determines 100% free (≤ ₹22,500/mo) or 50% subsidy slab.',
      },
    ],
  },
];
