import type { WelfareScheme } from './schemes';

/**
 * Verified Maharashtra & Central Government Welfare Schemes — Part 1
 * Categories: Education (8), Agriculture (8), Healthcare (5), Women and Child Welfare (6)
 */
export const SCHEMES_CATALOG_PART_1: WelfareScheme[] = [
  // ============================================================================
  // 1. EDUCATION (8 Schemes)
  // ============================================================================
  {
    id: 'goi-post-matric-scholarship',
    name: 'Government of India Post-Matric Scholarship',
    marathiName: 'भारत सरकार मॅट्रिकोत्तर शिष्यवृत्ती योजना',
    hindiName: 'भारत सरकार पोस्ट-मैट्रिक छात्रवृत्ति योजना',
    level: 'Central',
    category: 'Education',
    benefit: '100% tuition & exam fee reimbursement plus monthly maintenance allowance (hosteller/day scholar)',
    summary:
      'Centrally sponsored scholarship implemented in Maharashtra via MahaDBT to support SC, ST, and eligible reserved-category students pursuing post-matric education.',
    eligibilityExplanation:
      'For Indian citizens (Maharashtra domicile on MahaDBT) belonging to SC/ST/eligible reserved categories studying in Class 11, 12, diploma, UG, PG, or professional courses with annual family income ≤ ₹2,50,000.',
    applicationProcess:
      'Register on MahaDBT (mahadbt.maharashtra.gov.in) or National Scholarship Portal (scholarships.gov.in), complete Aadhaar-authenticated profile, upload caste, income, and marksheet documents, select Post-Matric Scholarship under Social Justice / Tribal Development, and submit for institute verification.',
    eligibilityRules: {
      minAge: 15,
      maxAge: 32,
      maxIncome: 250000,
      occupations: ['Student'],
      gender: 'Any',
      requiresAdditionalVerification: true,
      verificationNote:
        'Matches student age and income limit (≤ ₹2.5 Lakh); requires SC/ST/eligible category certificate and institute verification on MahaDBT / NSP.',
    },
    officialUrl: 'https://mahadbt.maharashtra.gov.in/',
    officialPortalName: 'MahaDBT / NSP Portal',
    verifiedDate: 'December 2026',
    documents: [
      {
        id: 'aadhaar',
        name: 'Aadhaar Card',
        defaultStatus: 'Available',
        whereToGet: 'UIDAI / MyAadhaar Portal',
        note: 'Linked with mobile number and DBT-enabled student bank account.',
      },
      {
        id: 'caste-cert',
        name: 'Caste & Caste Validity Certificate',
        defaultStatus: 'Required',
        whereToGet: 'Aaple Sarkar / Sub-Divisional Officer (SDO)',
        note: 'Mandatory for SC/ST/reserved category eligibility verification.',
      },
      {
        id: 'income-cert',
        name: 'Family Income Certificate',
        defaultStatus: 'Missing',
        whereToGet: 'Tehsildar Office / Aaple Sarkar',
        note: 'Issued by competent revenue authority showing annual income ≤ ₹2.50 Lakh.',
      },
      {
        id: 'domicile',
        name: 'Maharashtra Domicile Certificate',
        defaultStatus: 'Required',
        whereToGet: 'Aaple Sarkar / Setu Kendra',
        note: 'Confirms state residency for MahaDBT disbursement.',
      },
      {
        id: 'bonafide',
        name: 'College Bonafide, Fee Receipt & Previous Marksheet',
        defaultStatus: 'Required',
        whereToGet: 'School / College Admin Office',
        note: 'Current year admission proof and SSC/previous year passing marksheet.',
      },
      {
        id: 'bank-passbook',
        name: 'Aadhaar-Seeded Bank Passbook',
        defaultStatus: 'Available',
        whereToGet: 'Your Bank Branch',
        note: 'Active student savings account seeded with NPCI for DBT.',
      },
    ],
  },
  {
    id: 'mh-post-matric-freeship',
    name: 'Post-Matric Tuition Fee and Examination Fee Freeship (Maharashtra)',
    marathiName: 'मॅट्रिकोत्तर शिक्षण शुल्क व परीक्षा शुल्क (फ्रीशिप) योजना',
    hindiName: 'पोस्ट-मैट्रिक शिक्षण शुल्क एवं परीक्षा शुल्क फ्रीशिप (महाराष्ट्र)',
    level: 'Maharashtra',
    category: 'Education',
    benefit: 'Full or partial tuition fee and compulsory examination fee waiver/reimbursement',
    summary:
      'Maharashtra state freeship covering tuition and examination fees for SC, ST, VJNT, OBC, and SBC post-matric students whose family income exceeds Post-Matric Scholarship ceilings.',
    eligibilityExplanation:
      'For Maharashtra domicile students in Class 11 to PG/professional courses: SC/ST students with family income above ₹2,50,000 (no upper cap as per department norms), and OBC/VJNT/SBC students with family income above ₹1,50,000 up to ₹8,00,000 (Non-Creamy Layer).',
    applicationProcess:
      'Log in to mahadbt.maharashtra.gov.in using Aadhaar e-KYC, complete Academic and Caste/Income profile, apply under Social Justice / OBC Bahujan Kalyan / Tribal Development Freeship scheme, and submit hard copy to college scholarship clerk for verification.',
    eligibilityRules: {
      minAge: 15,
      maxAge: 32,
      minIncome: 150001,
      maxIncome: 800000,
      occupations: ['Student'],
      gender: 'Any',
      requiresAdditionalVerification: true,
      verificationNote:
        'Matches freeship income bracket (> ₹1.5 Lakh up to ₹8 Lakh NCL; SC/ST has no upper cap); requires valid caste certificate, NCL (for OBC/VJNT/SBC), and CAP admission verification.',
    },
    officialUrl: 'https://mahadbt.maharashtra.gov.in/',
    officialPortalName: 'MahaDBT Portal',
    verifiedDate: 'December 2026',
    documents: [
      {
        id: 'aadhaar',
        name: 'Aadhaar Card',
        defaultStatus: 'Available',
        whereToGet: 'UIDAI Portal',
        note: 'Required for MahaDBT registration and bank seeding.',
      },
      {
        id: 'caste-cert',
        name: 'Caste Certificate & Non-Creamy Layer (if OBC/VJNT/SBC)',
        defaultStatus: 'Required',
        whereToGet: 'Aaple Sarkar / SDO Office',
        note: 'NCL certificate mandatory for OBC, VJNT, and SBC applicants.',
      },
      {
        id: 'income-cert',
        name: 'Annual Family Income Certificate',
        defaultStatus: 'Missing',
        whereToGet: 'Tehsildar / Aaple Sarkar',
        note: 'Verifies applicable freeship income slab.',
      },
      {
        id: 'domicile',
        name: 'Domicile Certificate',
        defaultStatus: 'Required',
        whereToGet: 'Aaple Sarkar Kendra',
        note: 'Confirms permanent Maharashtra state residency.',
      },
      {
        id: 'bonafide',
        name: 'CAP Allotment Letter, Fee Receipt & Marksheet',
        defaultStatus: 'Required',
        whereToGet: 'College Admin Office / CET Cell',
        note: 'Proof of recognized post-matric course enrollment.',
      },
    ],
  },
  {
    id: 'rajarshi-shahu-merit-scholarship',
    name: 'Rajarshi Chhatrapati Shahu Maharaj Merit Scholarship',
    marathiName: 'राजर्षी छत्रपती शाहू महाराज गुणवत्ता शिष्यवृत्ती',
    hindiName: 'राजर्षि छत्रपति शाहू महाराज मेधावी छात्रवृत्ति',
    level: 'Maharashtra',
    category: 'Education',
    benefit: '₹300 / month for 10 months (₹3,000 / year) during Class 11 & Class 12',
    summary:
      'Merit scholarship by the Government of Maharashtra encouraging high-scoring Class 10 students from SC, VJNT, and SBC categories studying in junior college.',
    eligibilityExplanation:
      'Open to Maharashtra domicile students from SC, VJNT, or SBC categories who secured 75% or more in SSC (Class 10) and are studying full-time in Class 11 or 12. No family income limit applies.',
    applicationProcess:
      'Apply online via MahaDBT portal (mahadbt.maharashtra.gov.in) under Social Justice or VJNT/OBC/SBC Welfare department, attach Class 10 marksheet and caste certificate, and complete junior college principal verification.',
    eligibilityRules: {
      minAge: 15,
      maxAge: 20,
      occupations: ['Student'],
      gender: 'Any',
      requiresAdditionalVerification: true,
      verificationNote:
        'Matches junior-college student age with no income cap; requires SC/VJNT/SBC category certificate, 75%+ SSC marks, and Class 11/12 enrollment.',
    },
    officialUrl: 'https://mahadbt.maharashtra.gov.in/',
    officialPortalName: 'MahaDBT Portal',
    verifiedDate: 'December 2026',
    documents: [
      {
        id: 'aadhaar',
        name: 'Aadhaar Card',
        defaultStatus: 'Available',
        whereToGet: 'UIDAI Portal',
        note: 'Student identity and bank DBT linkage.',
      },
      {
        id: 'caste-cert',
        name: 'Caste Certificate (SC / VJNT / SBC)',
        defaultStatus: 'Required',
        whereToGet: 'Aaple Sarkar / SDO Office',
        note: 'Issued by competent Maharashtra authority.',
      },
      {
        id: 'edu-cert',
        name: 'SSC (Class 10) Marksheet (75% or above)',
        defaultStatus: 'Required',
        whereToGet: 'Maharashtra State Board / School',
        note: 'Must confirm minimum 75% aggregate in Class 10 examination.',
      },
      {
        id: 'bonafide',
        name: 'Junior College Bonafide Certificate (Class 11/12)',
        defaultStatus: 'Required',
        whereToGet: 'Junior College Office',
        note: 'Verifies current full-time enrollment in Class 11 or 12.',
      },
      {
        id: 'domicile',
        name: 'Maharashtra Domicile Certificate',
        defaultStatus: 'Required',
        whereToGet: 'Aaple Sarkar Kendra',
        note: 'Proof of state domicile.',
      },
    ],
  },
  {
    id: 'mahadbt-rajarshi',
    name: 'Rajarshi Chhatrapati Shahu Maharaj Shikshan Shulkh Shishyavritti',
    marathiName: 'राजर्षी छत्रपती शाहू महाराज शिक्षण शुल्क शिष्यवृत्ती',
    hindiName: 'राजर्षि छत्रपति शाहू महाराज शिक्षण शुल्क छात्रवृत्ति',
    level: 'Maharashtra',
    category: 'Education',
    benefit: '50% to 100% tuition and exam fee reimbursement for EBC/SEBC/EWS students',
    summary:
      'Fee reimbursement scholarship for Maharashtra students enrolled in professional and higher education courses via MahaDBT.',
    eligibilityExplanation:
      'For Maharashtra domicile students (EBC/Open/SEBC/EWS) admitted via CAP rounds with family income ≤ ₹8,00,000.',
    applicationProcess:
      'Register on mahadbt.maharashtra.gov.in, select Directorate of Technical Education / Higher Education / Medical Education, choose Rajarshi Chhatrapati Shahu Maharaj Shikshan Shulkh Shishyavritti, upload CAP allotment & income certificate, and submit for college scrutiny.',
    eligibilityRules: {
      minAge: 16,
      maxAge: 30,
      maxIncome: 800000,
      occupations: ['Student'],
      gender: 'Any',
    },
    officialUrl: 'https://mahadbt.maharashtra.gov.in/',
    officialPortalName: 'MahaDBT Portal',
    verifiedDate: 'December 2026',
    documents: [
      {
        id: 'aadhaar',
        name: 'Aadhaar Card',
        defaultStatus: 'Available',
        whereToGet: 'UIDAI Portal',
        note: 'Linked to student bank account.',
      },
      {
        id: 'income-cert',
        name: 'Income Certificate',
        defaultStatus: 'Missing',
        whereToGet: 'Tehsildar / Aaple Sarkar',
        note: 'Valid financial year family income certificate (≤ ₹8 Lakh).',
      },
      {
        id: 'domicile',
        name: 'Domicile Certificate',
        defaultStatus: 'Required',
        whereToGet: 'Aaple Sarkar Kendra',
        note: 'Proof of Maharashtra state domicile.',
      },
      {
        id: 'bonafide',
        name: 'College Bonafide & Fee Receipt',
        defaultStatus: 'Required',
        whereToGet: 'College / University Admin Office',
        note: 'Current academic year admission and CAP allotment proof.',
      },
    ],
  },
  {
    id: 'panjabrao-deshmukh-hostel',
    name: 'Dr. Panjabrao Deshmukh Hostel Maintenance Allowance',
    marathiName: 'डॉ. पंजाबराव देशमुख वसतिगृह निर्वाह भत्ता योजना',
    hindiName: 'डॉ. पंजाबराव देशमुख छात्रावास निर्वाह भत्ता योजना',
    level: 'Maharashtra',
    category: 'Education',
    benefit: 'Up to ₹30,000 / year hostel & mess allowance (varies by city tier and parent status)',
    summary:
      'Hostel maintenance stipend for students from registered laborer, marginal farmer (Alpabhudharak), or EWS/EBC families residing in hostels or rented rooms for higher/professional studies in Maharashtra.',
    eligibilityExplanation:
      'For Maharashtra domicile students admitted through CAP to professional/higher education courses living in hostels/rented accommodation away from home, with annual family income ≤ ₹8,00,000 (higher allowance tier for children of registered laborers or marginal landholders).',
    applicationProcess:
      'Apply online at mahadbt.maharashtra.gov.in under DTE / DHE / DMER department, upload hostel admission or registered rent agreement along with income / marginal landholder certificate, and complete institute verification.',
    eligibilityRules: {
      minAge: 16,
      maxAge: 30,
      maxIncome: 800000,
      occupations: ['Student'],
      gender: 'Any',
      requiresAdditionalVerification: true,
      verificationNote:
        'Matches student age and income limit (≤ ₹8 Lakh); requires hostel/rented accommodation proof, CAP admission, and marginal farmer/laborer or EBC verification.',
    },
    officialUrl: 'https://mahadbt.maharashtra.gov.in/',
    officialPortalName: 'MahaDBT Portal',
    verifiedDate: 'December 2026',
    documents: [
      {
        id: 'aadhaar',
        name: 'Aadhaar Card',
        defaultStatus: 'Available',
        whereToGet: 'UIDAI Portal',
        note: 'Seeded with active student savings account.',
      },
      {
        id: 'income-cert',
        name: 'Annual Income Certificate',
        defaultStatus: 'Missing',
        whereToGet: 'Tehsildar / Aaple Sarkar',
        note: 'Confirms annual family income ≤ ₹8,00,000.',
      },
      {
        id: 'hostel-proof',
        name: 'Hostel Certificate or Registered Rent Agreement',
        defaultStatus: 'Required',
        whereToGet: 'Hostel Warden / Sub-Registrar Office',
        note: 'Proves student resides away from hometown for study.',
      },
      {
        id: 'domicile',
        name: 'Maharashtra Domicile Certificate',
        defaultStatus: 'Required',
        whereToGet: 'Aaple Sarkar Kendra',
        note: 'Confirms Maharashtra state residency.',
      },
      {
        id: 'bonafide',
        name: 'CAP Allotment & College Bonafide Certificate',
        defaultStatus: 'Required',
        whereToGet: 'College Admin Office',
        note: 'Verifies recognized professional/higher education enrollment.',
      },
    ],
  },
  {
    id: 'eklavya-scholarship-mh',
    name: 'Eklavya Scholarship (Maharashtra)',
    marathiName: 'एकलव्य शिष्यवृत्ती योजना (महाराष्ट्र)',
    hindiName: 'एकलव्य छात्रवृत्ति योजना (महाराष्ट्र)',
    level: 'Maharashtra',
    category: 'Education',
    benefit: '₹5,000 / year merit financial grant for postgraduate study',
    summary:
      'Merit-cum-means postgraduate scholarship by the Directorate of Higher Education, Maharashtra for graduates pursuing regular PG degrees.',
    eligibilityExplanation:
      'For Maharashtra domicile graduates admitted to a regular postgraduate (PG) course in Maharashtra with minimum 60% in Arts/Commerce/Law/Education or 70% in Science graduation, annual family income ≤ ₹75,000, and not employed part-time or full-time.',
    applicationProcess:
      'Register on mahadbt.maharashtra.gov.in under Directorate of Higher Education (DHE), select Eklavya Scholarship, upload graduation marksheet, income certificate, and PG admission proof, then verify through the college.',
    eligibilityRules: {
      minAge: 20,
      maxAge: 32,
      maxIncome: 75000,
      occupations: ['Student'],
      gender: 'Any',
      requiresAdditionalVerification: true,
      verificationNote:
        'Matches PG student age and income limit (≤ ₹75,000); requires regular PG enrollment and 60%+ (Arts/Commerce/Law) or 70%+ (Science) graduation marks.',
    },
    officialUrl: 'https://mahadbt.maharashtra.gov.in/',
    officialPortalName: 'MahaDBT Portal',
    verifiedDate: 'December 2026',
    documents: [
      {
        id: 'aadhaar',
        name: 'Aadhaar Card',
        defaultStatus: 'Available',
        whereToGet: 'UIDAI Portal',
        note: 'Linked with DBT-enabled bank account.',
      },
      {
        id: 'income-cert',
        name: 'Tehsildar Income Certificate (≤ ₹75,000)',
        defaultStatus: 'Missing',
        whereToGet: 'Tehsildar / Aaple Sarkar',
        note: 'Mandatory annual family income ceiling verification.',
      },
      {
        id: 'edu-cert',
        name: 'Graduation Degree Marksheet',
        defaultStatus: 'Required',
        whereToGet: 'University / College',
        note: 'Must show ≥ 60% (Arts/Commerce/Law) or ≥ 70% (Science).',
      },
      {
        id: 'domicile',
        name: 'Maharashtra Domicile Certificate',
        defaultStatus: 'Required',
        whereToGet: 'Aaple Sarkar Kendra',
        note: 'Confirms state residency.',
      },
      {
        id: 'bonafide',
        name: 'Postgraduate Admission & Fee Receipt',
        defaultStatus: 'Required',
        whereToGet: 'University Department / College',
        note: 'Confirms regular full-time PG enrollment.',
      },
    ],
  },
  {
    id: 'pm-usp-central-sector-scholarship',
    name: 'PM-USP Central Sector Scholarship Scheme',
    marathiName: 'पीएम-यूएसपी केंद्रीय क्षेत्र शिष्यवृत्ती योजना',
    hindiName: 'पीएम-यूएसपी केंद्रीय क्षेत्र छात्रवृत्ति योजना',
    level: 'Central',
    category: 'Education',
    benefit: '₹12,000 / year for UG (3 years) and ₹20,000 / year for PG or 4th/5th year integrated courses',
    summary:
      'Merit scholarship by the Department of Higher Education, Ministry of Education supporting meritorious college and university students from low-income families.',
    eligibilityExplanation:
      'For Indian students above the 80th percentile in Class 12 board exams enrolled in regular UG/PG degree courses at recognized institutions, with annual family income ≤ ₹4,50,000 and not receiving any other scholarship.',
    applicationProcess:
      'Complete One-Time Registration (OTR) on the National Scholarship Portal (scholarships.gov.in), select PM-USP Central Sector Scheme of Scholarship, upload Class 12 marksheet and income certificate, and get institutional + State Board nodal verification.',
    eligibilityRules: {
      minAge: 17,
      maxAge: 28,
      maxIncome: 450000,
      occupations: ['Student'],
      gender: 'Any',
      requiresAdditionalVerification: true,
      verificationNote:
        'Matches student age and income limit (≤ ₹4.5 Lakh); requires Class 12 score above 80th percentile and regular degree course enrollment.',
    },
    officialUrl: 'https://scholarships.gov.in/',
    officialPortalName: 'National Scholarship Portal (NSP)',
    verifiedDate: 'December 2026',
    documents: [
      {
        id: 'aadhaar',
        name: 'Aadhaar Card',
        defaultStatus: 'Available',
        whereToGet: 'UIDAI Portal',
        note: 'Required for NSP One-Time Registration (OTR) and DBT.',
      },
      {
        id: 'edu-cert',
        name: 'Class 12th Board Marksheet',
        defaultStatus: 'Required',
        whereToGet: 'State Board / CBSE / ISC',
        note: 'Verifies top 20% (above 80th percentile) eligibility.',
      },
      {
        id: 'income-cert',
        name: 'Parental Income Certificate (≤ ₹4.5 Lakh)',
        defaultStatus: 'Missing',
        whereToGet: 'Tehsildar / Competent Revenue Authority',
        note: 'Required for fresh scholarship applicants.',
      },
      {
        id: 'bank-passbook',
        name: 'Aadhaar-Seeded Bank Account Passbook',
        defaultStatus: 'Available',
        whereToGet: 'Your Bank Branch',
        note: 'Direct Benefit Transfer account in student name.',
      },
      {
        id: 'bonafide',
        name: 'Institute Bonafide / Enrollment Proof',
        defaultStatus: 'Required',
        whereToGet: 'College / University Registrar',
        note: 'Confirms regular full-time degree admission.',
      },
    ],
  },
  {
    id: 'pm-poshan',
    name: 'PM POSHAN Scheme',
    marathiName: 'पीएम पोषण शक्ती निर्माण योजना (मध्यान्ह भोजन)',
    hindiName: 'पीएम पोषण शक्ति निर्माण योजना (मध्याह्न भोजन)',
    level: 'Central',
    category: 'Education',
    benefit: 'Free hot cooked nutritious mid-day meal on every school day (450–700 kcal, 12–20g protein)',
    summary:
      'Pradhan Mantri Poshan Shakti Nirman provides one hot cooked meal daily to school children to boost classroom nutrition, enrollment, and attendance.',
    eligibilityExplanation:
      'Automatically covers all children enrolled in Bal Vatika (pre-primary) and Classes 1 to 8 (typically ages 5–14) in Government and Government-aided schools across India, with no income limit.',
    applicationProcess:
      'No separate application is required. Children enrolled in Government or Government-aided schools (Bal Vatika to Class 8) receive daily mid-day meals automatically through their school administration.',
    eligibilityRules: {
      minAge: 5,
      maxAge: 14,
      occupations: ['Student'],
      gender: 'Any',
      requiresAdditionalVerification: true,
      verificationNote:
        'Matches school-going age (5–14 years); automatically provided to students enrolled in Government or Government-aided schools (Bal Vatika to Class 8).',
    },
    officialUrl: 'https://pmposhan.education.gov.in/',
    officialPortalName: 'pmposhan.education.gov.in',
    verifiedDate: 'December 2026',
    documents: [
      {
        id: 'school-enrollment',
        name: 'Government / Aided School Enrollment Record',
        defaultStatus: 'Available',
        whereToGet: 'Enrolled Government or Govt-Aided School',
        note: 'No separate documents or form required; covered via school attendance register.',
      },
    ],
  },

  // ============================================================================
  // 2. AGRICULTURE (8 Schemes)
  // ============================================================================
  {
    id: 'pm-kisan',
    name: 'PM-KISAN Samman Nidhi',
    marathiName: 'पीएम-किसान सन्मान निधी योजना',
    hindiName: 'पीएम-किसान सम्मान निधि योजना',
    level: 'Central',
    category: 'Agriculture',
    benefit: '₹6,000 / year in 3 equal ₹2,000 direct bank installments',
    summary:
      'Central income support scheme helping landholding farmer families cover agricultural input and crop-cycle expenses.',
    eligibilityExplanation:
      'Applies to landholding farmer families across India with cultivable land records who are not institutional landholders, government pensioners (> ₹10,000/month), or income-tax payers.',
    applicationProcess:
      'Register online at pmkisan.gov.in (New Farmer Registration) or visit a nearby CSC / Agriculture Officer with Aadhaar, 7/12 land extract, and bank passbook, then complete mandatory e-KYC.',
    eligibilityRules: {
      minAge: 18,
      maxIncome: 400000,
      occupations: ['Farmer'],
      gender: 'Any',
    },
    officialUrl: 'https://pmkisan.gov.in/',
    officialPortalName: 'pmkisan.gov.in',
    verifiedDate: 'December 2026',
    documents: [
      {
        id: 'aadhaar',
        name: 'Aadhaar Card',
        defaultStatus: 'Available',
        whereToGet: 'UIDAI / MyAadhaar Portal',
        note: 'Mandatory for biometric or OTP-based e-KYC.',
      },
      {
        id: 'bank-passbook',
        name: 'Bank Passbook',
        defaultStatus: 'Available',
        whereToGet: 'Your Bank Branch',
        note: 'NPCI Aadhaar-seeded account for direct benefit transfer.',
      },
      {
        id: '7-12-extract',
        name: 'Land Ownership Record (7/12)',
        defaultStatus: 'Missing',
        whereToGet: 'Talathi Office / Mahabhulekh',
        note: 'Shows cultivable landholding under applicant name.',
      },
    ],
  },
  {
    id: 'namo-shetkari',
    name: 'Namo Shetkari Mahasanman Nidhi Yojana',
    marathiName: 'नमो शेतकरी महासन्मान निधी योजना',
    hindiName: 'नमो शेतकरी महासम्मान निधि योजना',
    level: 'Maharashtra',
    category: 'Agriculture',
    benefit: '₹6,000 / year direct benefit transfer (in 3 installments of ₹2,000)',
    summary:
      'Provides additional annual financial support to landholding farmer families in Maharashtra over and above PM-KISAN.',
    eligibilityExplanation:
      'Available to Maharashtra residents actively registered and approved under PM-KISAN with valid agricultural land records (7/12 extract) and completed e-KYC.',
    applicationProcess:
      'Active PM-KISAN beneficiaries in Maharashtra with verified land records and Aadhaar-seeded bank accounts are synced automatically; check beneficiary status at nsmny.mahait.org or contact Taluka Agriculture Office.',
    eligibilityRules: {
      minAge: 18,
      maxIncome: 400000,
      occupations: ['Farmer'],
      gender: 'Any',
    },
    officialUrl: 'https://nsmny.mahait.org/',
    officialPortalName: 'MahaIT NSMNY Portal',
    verifiedDate: 'December 2026',
    documents: [
      {
        id: 'aadhaar',
        name: 'Aadhaar Card',
        defaultStatus: 'Available',
        whereToGet: 'UIDAI / MyAadhaar Portal',
        note: 'Must be linked with mobile number and bank account (DBT seeded).',
      },
      {
        id: 'bank-passbook',
        name: 'Bank Passbook',
        defaultStatus: 'Available',
        whereToGet: 'Your Bank Branch',
        note: 'Active savings account with Aadhaar seeding enabled.',
      },
      {
        id: '7-12-extract',
        name: '7/12 & 8A Land Extract',
        defaultStatus: 'Missing',
        whereToGet: 'Mahabhulekh / Aaple Sarkar Kendra',
        note: 'Digital signed Satbara showing agricultural land ownership.',
      },
      {
        id: 'pmkisan-reg',
        name: 'PM-KISAN Registration ID',
        defaultStatus: 'Required',
        whereToGet: 'pmkisan.gov.in / CSC Center',
        note: 'Verified farmer beneficiary ID with e-KYC completed.',
      },
    ],
  },
  {
    id: 'pmksy-sinchayee',
    name: 'Pradhan Mantri Krishi Sinchayee Yojana',
    marathiName: 'प्रधानमंत्री कृषी सिंचन योजना (PMKSY)',
    hindiName: 'प्रधानमंत्री कृषि सिंचाई योजना (PMKSY)',
    level: 'Central',
    category: 'Agriculture',
    benefit: 'Subsidy on drip and sprinkler micro-irrigation systems (Per Drop More Crop) and water-source creation',
    summary:
      'Flagship irrigation mission ("Har Khet Ko Pani" & "Per Drop More Crop") helping farmers install water-saving drip/sprinkler irrigation and farm water-harvesting assets.',
    eligibilityExplanation:
      'Open to all landholding farmers (priority and higher subsidy slabs for small, marginal, SC/ST, and women farmers) with valid land ownership (7/12 extract) and reliable irrigation water source. Exact state top-up subsidy percentage requires MahaDBT verification.',
    applicationProcess:
      'Apply online on Maharashtra MahaDBT Farmer Portal (mahadbt.maharashtra.gov.in) under Irrigation Tools & Facilities, submit 7/12 & 8A extracts, wait for lottery selection, install approved system, and upload invoice for DBT subsidy release.',
    eligibilityRules: {
      minAge: 18,
      occupations: ['Farmer'],
      gender: 'Any',
    },
    officialUrl: 'https://pmksy.gov.in/',
    officialPortalName: 'pmksy.gov.in / MahaDBT',
    verifiedDate: 'December 2026',
    documents: [
      {
        id: 'aadhaar',
        name: 'Aadhaar Card',
        defaultStatus: 'Available',
        whereToGet: 'UIDAI Portal',
        note: 'Required for MahaDBT Farmer registration and DBT.',
      },
      {
        id: '7-12-extract',
        name: '7/12 & 8A Land Extract',
        defaultStatus: 'Missing',
        whereToGet: 'Mahabhulekh / Talathi Office',
        note: 'Proves cultivable landholding for irrigation installation.',
      },
      {
        id: 'bank-passbook',
        name: 'Bank Passbook (Aadhaar-Seeded)',
        defaultStatus: 'Available',
        whereToGet: 'Your Bank Branch',
        note: 'Subsidy is transferred directly after field inspection.',
      },
      {
        id: 'caste-cert',
        name: 'Caste Certificate (if SC/ST for higher subsidy slab)',
        defaultStatus: 'Required',
        whereToGet: 'Aaple Sarkar / SDO Office',
        note: 'Optional; applicable for enhanced SC/ST subsidy norms.',
      },
    ],
  },
  {
    id: 'ambedkar-krushi-swavalamban',
    name: 'Dr. Babasaheb Ambedkar Krushi Swavalamban Yojana',
    marathiName: 'डॉ. बाबासाहेब आंबेडकर कृषी स्वावलंबन योजना',
    hindiName: 'डॉ. बाबासाहेब आंबेडकर कृषि स्वावलंबन योजना',
    level: 'Maharashtra',
    category: 'Agriculture',
    benefit: 'Subsidy package up to ₹4,00,000 for new irrigation well, plus grants for well repair, farm pond lining, pump set & micro-irrigation',
    summary:
      'Maharashtra state agricultural infrastructure scheme providing irrigation wells, pump sets, electricity connections, and farm pond plastic lining to Scheduled Caste and Neo-Buddhist farmers.',
    eligibilityExplanation:
      'For Scheduled Caste (SC) and Neo-Buddhist farmers in Maharashtra with annual family income ≤ ₹1,50,000 and agricultural landholding between 0.40 ha (for new wells; 0.20 ha for other components) and 6.00 ha.',
    applicationProcess:
      'Register on MahaDBT Farmer Portal (mahadbt.maharashtra.gov.in), select Dr. Babasaheb Ambedkar Krushi Swavalamban Yojana, upload Caste Certificate, Tehsildar Income Certificate, and 7/12 extract, and complete Panchayat Samiti / Zilla Parishad verification.',
    eligibilityRules: {
      minAge: 18,
      maxIncome: 150000,
      occupations: ['Farmer'],
      gender: 'Any',
      requiresAdditionalVerification: true,
      verificationNote:
        'Matches farmer occupation and income limit (≤ ₹1.5 Lakh); requires SC/Neo-Buddhist caste certificate and 0.20–6.00 ha agricultural landholding verification.',
    },
    officialUrl: 'https://mahadbt.maharashtra.gov.in/',
    officialPortalName: 'MahaDBT Farmer Portal',
    verifiedDate: 'December 2026',
    documents: [
      {
        id: 'aadhaar',
        name: 'Aadhaar Card',
        defaultStatus: 'Available',
        whereToGet: 'UIDAI Portal',
        note: 'Aadhaar authentication mandatory on MahaDBT.',
      },
      {
        id: 'caste-cert',
        name: 'SC / Neo-Buddhist Caste Certificate',
        defaultStatus: 'Required',
        whereToGet: 'Aaple Sarkar / SDO Office',
        note: 'Issued by competent Maharashtra authority.',
      },
      {
        id: 'income-cert',
        name: 'Annual Income Certificate (≤ ₹1,50,000)',
        defaultStatus: 'Missing',
        whereToGet: 'Tehsildar Office / Aaple Sarkar',
        note: 'Mandatory annual family income ceiling verification.',
      },
      {
        id: '7-12-extract',
        name: '7/12 & 8A Land Extract',
        defaultStatus: 'Missing',
        whereToGet: 'Mahabhulekh / Talathi Office',
        note: 'Must confirm minimum 0.20–0.40 ha and maximum 6 ha landholding.',
      },
      {
        id: 'bank-passbook',
        name: 'Aadhaar-Linked Bank Passbook',
        defaultStatus: 'Available',
        whereToGet: 'Your Bank Branch',
        note: 'For DBT release of sanctioned agricultural grants.',
      },
    ],
  },
  {
    id: 'birsa-munda-krishi-kranti',
    name: 'Birsa Munda Krishi Kranti Yojana',
    marathiName: 'बिरसा मुंडा कृषी क्रांती योजना',
    hindiName: 'बिरसा मुंडा कृषि क्रांति योजना',
    level: 'Maharashtra',
    category: 'Agriculture',
    benefit: 'Financial grant up to ₹4,00,000 for new well, plus subsidies for well repairs, farm pond lining, pump sets & pipes',
    summary:
      'Maharashtra Tribal & Agriculture Department scheme creating permanent irrigation and farm infrastructure for Scheduled Tribe (ST) farmers across TSP and OTSP regions.',
    eligibilityExplanation:
      'For Scheduled Tribe (ST) farmers in Maharashtra (priority to BPL and IFR landholders) with annual family income ≤ ₹1,50,000 and agricultural landholding between 0.20/0.40 ha and 6.00 ha.',
    applicationProcess:
      'Submit application online via MahaDBT Farmer Portal (mahadbt.maharashtra.gov.in), attach ST Caste Certificate, Tehsildar Income Certificate, and 7/12 land record, and complete Zilla Parishad Agriculture Committee approval.',
    eligibilityRules: {
      minAge: 18,
      maxIncome: 150000,
      occupations: ['Farmer'],
      gender: 'Any',
      requiresAdditionalVerification: true,
      verificationNote:
        'Matches farmer occupation and income limit (≤ ₹1.5 Lakh); requires ST caste certificate and eligible agricultural landholding (7/12 or IFR patta) verification.',
    },
    officialUrl: 'https://mahadbt.maharashtra.gov.in/',
    officialPortalName: 'MahaDBT Farmer Portal',
    verifiedDate: 'December 2026',
    documents: [
      {
        id: 'aadhaar',
        name: 'Aadhaar Card',
        defaultStatus: 'Available',
        whereToGet: 'UIDAI Portal',
        note: 'Required for MahaDBT registration and DBT.',
      },
      {
        id: 'caste-cert',
        name: 'Scheduled Tribe (ST) Caste Certificate',
        defaultStatus: 'Required',
        whereToGet: 'Aaple Sarkar / SDO Office',
        note: 'Mandatory ST community proof.',
      },
      {
        id: 'income-cert',
        name: 'Annual Income Certificate (≤ ₹1,50,000)',
        defaultStatus: 'Missing',
        whereToGet: 'Tehsildar Office / Aaple Sarkar',
        note: 'Valid revenue income certificate.',
      },
      {
        id: '7-12-extract',
        name: '7/12 & 8A Land Extract (or IFR Patta)',
        defaultStatus: 'Missing',
        whereToGet: 'Mahabhulekh / Forest Rights Authority',
        note: 'Establishes cultivable land ownership in farmer name.',
      },
      {
        id: 'bank-passbook',
        name: 'Aadhaar-Seeded Bank Passbook',
        defaultStatus: 'Available',
        whereToGet: 'Your Bank Branch',
        note: 'For tranche-wise DBT release.',
      },
    ],
  },
  {
    id: 'smam-mechanization',
    name: 'Sub-Mission on Agricultural Mechanization',
    marathiName: 'कृषी यांत्रिकीकरण उप-अभियान (SMAM)',
    hindiName: 'कृषि यंत्रीकरण उप-मिशन (SMAM)',
    level: 'Central',
    category: 'Agriculture',
    benefit: '40% to 50% DBT subsidy on farm machinery, power tillers, tractors & Custom Hiring Centres',
    summary:
      'Central scheme promoting farm mechanization through purchase subsidies on tractors, implements, and Custom Hiring Centres for small and marginal farmers.',
    eligibilityExplanation:
      'Open to individual farmers (enhanced subsidy slabs for small/marginal, SC/ST, and women farmers), FPOs, and SHGs holding valid agricultural land records.',
    applicationProcess:
      'Apply online on the Agrimachinery Portal (agrimachinery.nic.in) or Maharashtra MahaDBT Farmer Portal (mahadbt.maharashtra.gov.in) under Agricultural Mechanization, upload 7/12 extract, and purchase approved machinery after sanction.',
    eligibilityRules: {
      minAge: 18,
      occupations: ['Farmer'],
      gender: 'Any',
    },
    officialUrl: 'https://agrimachinery.nic.in/',
    officialPortalName: 'agrimachinery.nic.in / MahaDBT',
    verifiedDate: 'December 2026',
    documents: [
      {
        id: 'aadhaar',
        name: 'Aadhaar Card',
        defaultStatus: 'Available',
        whereToGet: 'UIDAI Portal',
        note: 'Farmer identity and DBT authentication.',
      },
      {
        id: '7-12-extract',
        name: '7/12 & 8A Land Extract',
        defaultStatus: 'Missing',
        whereToGet: 'Mahabhulekh / Talathi Office',
        note: 'Verifies landholding category (small/marginal/other).',
      },
      {
        id: 'bank-passbook',
        name: 'Bank Passbook (Aadhaar-Seeded)',
        defaultStatus: 'Available',
        whereToGet: 'Your Bank Branch',
        note: 'Required for direct machinery subsidy credit.',
      },
      {
        id: 'caste-cert',
        name: 'Caste Certificate (if SC/ST)',
        defaultStatus: 'Required',
        whereToGet: 'Aaple Sarkar / SDO Office',
        note: 'Optional; applicable for higher SC/ST subsidy slab.',
      },
    ],
  },
  {
    id: 'pmfby-crop-insurance',
    name: 'Pradhan Mantri Fasal Bima Yojana',
    marathiName: 'प्रधानमंत्री पीक विमा योजना (PMFBY)',
    hindiName: 'प्रधानमंत्री फसल बीमा योजना (PMFBY)',
    level: 'Central',
    category: 'Agriculture',
    benefit: 'Comprehensive crop loss insurance at low farmer premium (2% Kharif, 1.5% Rabi, 5% commercial/horticultural)',
    summary:
      'Voluntary government-subsidized crop insurance protecting farmers against yield losses caused by drought, floods, hailstorms, pests, and post-harvest calamities.',
    eligibilityExplanation:
      'Open to all farmers—including loanee, non-loanee, sharecroppers, and tenant farmers—cultivating notified crops in notified Maharashtra / Indian talukas before seasonal cut-off dates.',
    applicationProcess:
      'Enroll online at pmfby.gov.in, via the Crop Insurance mobile app, or through your nearest CSC center, bank branch, or PACS before the seasonal Kharif/Rabi cut-off date.',
    eligibilityRules: {
      minAge: 18,
      occupations: ['Farmer'],
      gender: 'Any',
    },
    officialUrl: 'https://pmfby.gov.in/',
    officialPortalName: 'pmfby.gov.in',
    verifiedDate: 'December 2026',
    documents: [
      {
        id: 'aadhaar',
        name: 'Aadhaar Card',
        defaultStatus: 'Available',
        whereToGet: 'UIDAI Portal',
        note: 'Mandatory for NCIP portal enrollment.',
      },
      {
        id: '7-12-extract',
        name: '7/12 Land Extract / Lease Agreement',
        defaultStatus: 'Missing',
        whereToGet: 'Mahabhulekh / Talathi Office',
        note: 'Shows cultivated area or tenant farming agreement.',
      },
      {
        id: 'sowing-cert',
        name: 'Crop Sowing Certificate (Pik Pera)',
        defaultStatus: 'Required',
        whereToGet: 'Self-Declaration / E-Pik Pahani App',
        note: 'Confirms notified crop sown for the current season.',
      },
      {
        id: 'bank-passbook',
        name: 'Bank Passbook',
        defaultStatus: 'Available',
        whereToGet: 'Your Bank Branch',
        note: 'Claim payout is credited directly via DBT.',
      },
    ],
  },
  {
    id: 'midh-horticulture',
    name: 'Mission for Integrated Development of Horticulture',
    marathiName: 'एकात्मिक फलोत्पादन विकास अभियान (MIDH)',
    hindiName: 'एकीकृत बागवानी विकास मिशन (MIDH)',
    level: 'Central',
    category: 'Agriculture',
    benefit: 'Subsidies for new fruit/vegetable orchards, polyhouses, nurseries, cold storage & post-harvest units',
    summary:
      'Centrally sponsored mission supporting holistic horticulture cultivation—fruits, vegetables, flowers, spices, protected cultivation, and cold-chain infrastructure.',
    eligibilityExplanation:
      'Open to farmers, farmer groups, FPOs, SHGs, and rural agri-entrepreneurs owning or leasing land for horticulture cultivation. Subsidy caps vary by component and require MahaDBT / State Horticulture Mission verification.',
    applicationProcess:
      'Apply online through MahaDBT Farmer Portal (mahadbt.maharashtra.gov.in) under Horticulture component or check guidelines at midh.gov.in, attach 7/12 extract & project proposal, and obtain Taluka Agriculture Officer sanction.',
    eligibilityRules: {
      minAge: 18,
      occupations: ['Farmer', 'Self-Employed'],
      gender: 'Any',
    },
    officialUrl: 'https://midh.gov.in/',
    officialPortalName: 'midh.gov.in / MahaDBT',
    verifiedDate: 'December 2026',
    documents: [
      {
        id: 'aadhaar',
        name: 'Aadhaar Card',
        defaultStatus: 'Available',
        whereToGet: 'UIDAI Portal',
        note: 'Applicant verification for DBT release.',
      },
      {
        id: '7-12-extract',
        name: '7/12 & 8A Land Extract',
        defaultStatus: 'Missing',
        whereToGet: 'Mahabhulekh / Talathi Office',
        note: 'Confirms agricultural land available for horticulture unit.',
      },
      {
        id: 'bank-passbook',
        name: 'Bank Passbook',
        defaultStatus: 'Available',
        whereToGet: 'Your Bank Branch',
        note: 'Aadhaar-linked account for subsidy transfer.',
      },
    ],
  },

  // ============================================================================
  // 3. HEALTHCARE (5 Schemes)
  // ============================================================================
  {
    id: 'ayushman-bharat-pmjay',
    name: 'Ayushman Bharat – Pradhan Mantri Jan Arogya Yojana',
    marathiName: 'आयुष्मान भारत – प्रधानमंत्री जन आरोग्य योजना',
    hindiName: 'आयुष्मान भारत – प्रधानमंत्री जन आरोग्य योजना',
    level: 'Central',
    category: 'Healthcare',
    benefit: 'Up to ₹5,00,000 / family / year cashless secondary and tertiary hospitalization cover',
    summary:
      'National public health assurance mission offering cashless hospitalization across empaneled public and private hospitals across India.',
    eligibilityExplanation:
      'Covers eligible SECC 2011 deprived rural/urban families, NFSA Ration Card / state-integrated categories, and senior citizens aged 70+ under Ayushman Vaya Vandana (regardless of income). Verify exact family inclusion on beneficiary.nha.gov.in.',
    applicationProcess:
      'Check family eligibility on beneficiary.nha.gov.in or Ayushman App, complete Aadhaar e-KYC to generate your Ayushman Card, and present it at the Ayushman Mitra desk of any empaneled hospital.',
    eligibilityRules: {
      minAge: 0,
      maxIncome: 500000,
      gender: 'Any',
      requiresAdditionalVerification: true,
      verificationNote:
        'Subject to SECC / Ration Card beneficiary verification on beneficiary.nha.gov.in (citizens aged 70+ are eligible under Ayushman Vaya Vandana regardless of income).',
    },
    officialUrl: 'https://pmjay.gov.in/',
    officialPortalName: 'pmjay.gov.in',
    verifiedDate: 'December 2026',
    documents: [
      {
        id: 'aadhaar',
        name: 'Aadhaar Card',
        defaultStatus: 'Available',
        whereToGet: 'UIDAI Portal',
        note: 'Mandatory for Ayushman Card e-KYC generation.',
      },
      {
        id: 'ration-card',
        name: 'Ration Card / PM-JAY Family ID',
        defaultStatus: 'Available',
        whereToGet: 'Food & Civil Supplies Dept / NHA Portal',
        note: 'Verifies family linkage in the beneficiary database.',
      },
      {
        id: 'ayushman-card',
        name: 'Ayushman Golden Card (e-Card)',
        defaultStatus: 'Required',
        whereToGet: 'beneficiary.nha.gov.in / CSC / Hospital Desk',
        note: 'Generated free after e-KYC verification.',
      },
    ],
  },
  {
    id: 'mjpjay',
    name: 'Mahatma Jyotirao Phule Jan Arogya Yojana (Maharashtra)',
    marathiName: 'महात्मा ज्योतिराव फुले जन आरोग्य योजना',
    hindiName: 'महात्मा ज्योतिराव फुले जन आरोग्य योजना',
    level: 'Maharashtra',
    category: 'Healthcare',
    benefit: 'Up to ₹5,00,000 cashless hospitalization cover per family / year',
    summary:
      'Comprehensive cashless secondary and tertiary medical treatment across empaneled government and private hospitals in Maharashtra, integrated with Ayushman Bharat PM-JAY.',
    eligibilityExplanation:
      'Covers Maharashtra families holding Yellow, Orange, Antyodaya, Annapurna, or eligible White Ration Cards / Maharashtra Domicile proof under the integrated MJPJAY–AB-PMJAY scheme.',
    applicationProcess:
      'Visit any empaneled hospital with Ration Card / Domicile proof and Aadhaar, meet the Arogyamitra desk for e-KYC and pre-authorization, and avail cashless inpatient treatment.',
    eligibilityRules: {
      minAge: 0,
      maxIncome: 500000,
      gender: 'Any',
      requiresAdditionalVerification: true,
      verificationNote:
        'Available to Maharashtra residents with valid Ration Card or Maharashtra Domicile certificate; verify empaneled hospital & package coverage at jeevandayee.gov.in.',
    },
    officialUrl: 'https://www.jeevandayee.gov.in/',
    officialPortalName: 'jeevandayee.gov.in',
    verifiedDate: 'December 2026',
    documents: [
      {
        id: 'aadhaar',
        name: 'Aadhaar Card',
        defaultStatus: 'Available',
        whereToGet: 'UIDAI Portal',
        note: 'Required for patient identity verification at hospital desk.',
      },
      {
        id: 'ration-card',
        name: 'Ration Card (Yellow / Orange / White)',
        defaultStatus: 'Available',
        whereToGet: 'Food & Civil Supplies Dept / Aaple Sarkar',
        note: 'Establishes family unit for Maharashtra health cover.',
      },
      {
        id: 'domicile',
        name: 'Domicile Certificate',
        defaultStatus: 'Missing',
        whereToGet: 'Aaple Sarkar / MahaOnline Portal',
        note: 'Confirms Maharashtra residency when Ration Card is unavailable.',
      },
    ],
  },
  {
    id: 'janani-suraksha-yojana',
    name: 'Janani Suraksha Yojana',
    marathiName: 'जननी सुरक्षा योजना (JSY)',
    hindiName: 'जननी सुरक्षा योजना (JSY)',
    level: 'Central',
    category: 'Healthcare',
    benefit: 'Cash assistance of ₹700 (rural) / ₹600 (urban) in Maharashtra (HPS) for institutional delivery',
    summary:
      'Safe motherhood intervention under the National Health Mission providing cash assistance to pregnant women from low-income and SC/ST families for delivering at government or accredited health facilities.',
    eligibilityExplanation:
      'For pregnant women belonging to BPL, Scheduled Caste (SC), or Scheduled Tribe (ST) families opting for institutional delivery at a government or accredited private hospital (in High Performing States like Maharashtra).',
    applicationProcess:
      'Register pregnancy early with your local ASHA worker, ANM, or Primary Health Centre (PHC) to obtain an MCP Card, deliver at a government or accredited health facility, and receive DBT cash assistance.',
    eligibilityRules: {
      minAge: 18,
      maxAge: 49,
      maxIncome: 250000,
      gender: 'Female',
      requiresAdditionalVerification: true,
      verificationNote:
        'Matches female reproductive age and low-income range; requires active pregnancy registration (MCP Card), BPL or SC/ST proof, and institutional delivery.',
    },
    officialUrl: 'https://www.myscheme.gov.in/schemes/jsy',
    officialPortalName: 'myScheme / NHM India',
    verifiedDate: 'December 2026',
    documents: [
      {
        id: 'aadhaar',
        name: 'Aadhaar Card',
        defaultStatus: 'Available',
        whereToGet: 'UIDAI Portal',
        note: 'Mother identity proof linked with bank account.',
      },
      {
        id: 'mcp-card',
        name: 'Mother & Child Protection (MCP) Card',
        defaultStatus: 'Required',
        whereToGet: 'Anganwadi Centre / PHC / ASHA Worker',
        note: 'Records antenatal checkups and pregnancy registration.',
      },
      {
        id: 'bpl-caste-proof',
        name: 'BPL Ration Card or SC/ST Caste Certificate',
        defaultStatus: 'Required',
        whereToGet: 'Food & Civil Supplies Dept / SDO Office',
        note: 'Verifies eligible category in Maharashtra.',
      },
      {
        id: 'bank-passbook',
        name: 'Bank / Post Office Passbook',
        defaultStatus: 'Available',
        whereToGet: 'Your Bank Branch / Post Office',
        note: 'Aadhaar-seeded account for DBT payout after delivery.',
      },
    ],
  },
  {
    id: 'pm-matru-vandana-yojana',
    name: 'Pradhan Mantri Matru Vandana Yojana',
    marathiName: 'प्रधानमंत्री मातृ वंदना योजना (PMMVY)',
    hindiName: 'प्रधानमंत्री मातृ वंदना योजना (PMMVY)',
    level: 'Central',
    category: 'Healthcare',
    benefit: '₹5,000 maternity benefit for first child (in 2 installments) + ₹6,000 for second child if a girl',
    summary:
      'Centrally sponsored maternity benefit scheme compensating partial wage loss and promoting nutrition and safe delivery for pregnant women and lactating mothers.',
    eligibilityExplanation:
      'For pregnant women and lactating mothers aged 19+ from socially/economically disadvantaged categories (annual family income ≤ ₹8,00,000 or BPL/SC/ST/PM-JAY/MGNREGA/e-Shram/Kisan beneficiaries), excluding regular government employees.',
    applicationProcess:
      'Apply online at pmmvy.wcd.gov.in or through your nearest Anganwadi Centre / ASHA worker using MCP Card, Aadhaar, eligible category proof, and Aadhaar-seeded bank passbook.',
    eligibilityRules: {
      minAge: 19,
      maxAge: 49,
      maxIncome: 800000,
      gender: 'Female',
      requiresAdditionalVerification: true,
      verificationNote:
        'Matches female age (19+) and income threshold (≤ ₹8 Lakh); requires pregnancy/lactating mother status (1st child or 2nd girl child) and MCP Card.',
    },
    officialUrl: 'https://pmmvy.wcd.gov.in/',
    officialPortalName: 'pmmvy.wcd.gov.in',
    verifiedDate: 'December 2026',
    documents: [
      {
        id: 'aadhaar',
        name: 'Aadhaar Card',
        defaultStatus: 'Available',
        whereToGet: 'UIDAI Portal',
        note: 'Applicant Aadhaar seeded with bank account for DBT.',
      },
      {
        id: 'mcp-card',
        name: 'Mother & Child Protection (MCP) Card',
        defaultStatus: 'Required',
        whereToGet: 'Anganwadi Centre / PHC / ASHA Worker',
        note: 'Shows LMP date, ANC checkups, and child immunization milestones.',
      },
      {
        id: 'income-cert',
        name: 'Eligibility Proof (Income ≤ ₹8L / BPL / SC-ST / PM-JAY / e-Shram)',
        defaultStatus: 'Required',
        whereToGet: 'Tehsildar / Concerned Dept',
        note: 'Any one approved socio-economic eligibility document under PMMVY 2.0.',
      },
      {
        id: 'bank-passbook',
        name: 'Aadhaar-Seeded Bank / Post Office Passbook',
        defaultStatus: 'Available',
        whereToGet: 'Your Bank Branch / India Post',
        note: 'Direct transfer of ₹5,000 / ₹6,000 maternity installments.',
      },
    ],
  },
  {
    id: 'rashtriya-bal-swasthya-karyakram',
    name: 'Rashtriya Bal Swasthya Karyakram',
    marathiName: 'राष्ट्रीय बाल स्वास्थ्य कार्यक्रम (RBSK)',
    hindiName: 'राष्ट्रीय बाल स्वास्थ्य कार्यक्रम (RBSK)',
    level: 'Central',
    category: 'Healthcare',
    benefit: 'Free child health screening (4 Ds) and free treatment/surgeries including tertiary care via DEIC',
    summary:
      'National child health screening and early intervention programme detecting and treating 30+ birth defects, deficiencies, diseases, and developmental delays free of cost.',
    eligibilityExplanation:
      'Covers all children from birth up to 18 years of age—including newborns, children aged 0–6 at Anganwadi centres, and students in Classes 1–12 at Government and Government-aided schools—with no income limit.',
    applicationProcess:
      'Screening is conducted proactively by RBSK Mobile Health Teams at public delivery points, Anganwadi centres, and Government/aided schools. Parents can also approach the District Early Intervention Centre (DEIC) at District Civil Hospital with a referral slip.',
    eligibilityRules: {
      minAge: 0,
      maxAge: 18,
      gender: 'Any',
      requiresAdditionalVerification: true,
      verificationNote:
        'Matches child/adolescent age (0–18 years); services delivered via Anganwadi centres, Government/aided schools, and District Early Intervention Centres (DEIC).',
    },
    officialUrl: 'https://rbsk.mohfw.gov.in/',
    officialPortalName: 'rbsk.mohfw.gov.in',
    verifiedDate: 'December 2026',
    documents: [
      {
        id: 'school-enrollment',
        name: 'School ID / Anganwadi Registration Record',
        defaultStatus: 'Available',
        whereToGet: 'Anganwadi Centre / Govt or Aided School',
        note: 'Used during routine Mobile Health Team screening visits.',
      },
      {
        id: 'birth-cert',
        name: 'Birth Certificate or Child Aadhaar (if available)',
        defaultStatus: 'Required',
        whereToGet: 'Gram Panchayat / Municipal Corporation / UIDAI',
        note: 'Assists age recording for tertiary hospital referrals.',
      },
      {
        id: 'rbsk-referral',
        name: 'RBSK Screening & DEIC Referral Slip',
        defaultStatus: 'Required',
        whereToGet: 'RBSK Mobile Health Team / ASHA / PHC',
        note: 'Issued upon screening for free specialist treatment or surgery.',
      },
    ],
  },

  // ============================================================================
  // 4. WOMEN AND CHILD WELFARE (6 Schemes)
  // ============================================================================
  {
    id: 'ladki-bahin',
    name: 'Mukhyamantri Majhi Ladki Bahin Yojana',
    marathiName: 'मुख्यमंत्री माझी लाडकी बहीण योजना',
    hindiName: 'मुख्यमंत्री माझी लाड़की बहिन योजना',
    level: 'Maharashtra',
    category: 'Women and Child Welfare',
    benefit: '₹1,500 / month direct bank transfer for eligible women',
    summary:
      'Monthly financial independence support for women aged 21–65 in Maharashtra from families with annual income up to ₹2.5 Lakh.',
    eligibilityExplanation:
      'Eligible for women permanent residents of Maharashtra aged 21–65 with annual family income ≤ ₹2,50,000 who are not income-tax payers or regular government employees.',
    applicationProcess:
      'Apply online via ladakibahin.maharashtra.gov.in or Nari Shakti Doot App (or offline via Anganwadi Sevika / Setu Suvidha Kendra) with Aadhaar, residency proof, income/ration card, and Aadhaar-linked bank account.',
    eligibilityRules: {
      minAge: 21,
      maxAge: 65,
      maxIncome: 250000,
      gender: 'Female',
    },
    officialUrl: 'https://ladakibahin.maharashtra.gov.in/',
    officialPortalName: 'ladakibahin.maharashtra.gov.in',
    verifiedDate: 'December 2026',
    documents: [
      {
        id: 'aadhaar',
        name: 'Aadhaar Card',
        defaultStatus: 'Available',
        whereToGet: 'UIDAI Portal',
        note: 'Name must match bank passbook for DBT transfer.',
      },
      {
        id: 'domicile',
        name: 'Domicile Certificate / Birth Proof',
        defaultStatus: 'Missing',
        whereToGet: 'Aaple Sarkar Kendra / Tehsil Office',
        note: '15-year Maharashtra residency proof (or Ration Card / Voter ID).',
      },
      {
        id: 'income-cert',
        name: 'Income Certificate',
        defaultStatus: 'Missing',
        whereToGet: 'Aaple Sarkar / Setu Kendra',
        note: 'Family income ≤ ₹2.50 Lakh (exempt if holding Yellow/Orange Ration Card).',
      },
      {
        id: 'bank-passbook',
        name: 'Bank Passbook',
        defaultStatus: 'Available',
        whereToGet: 'Your Bank Branch',
        note: 'Aadhaar-linked personal savings account.',
      },
    ],
  },
  {
    id: 'lek-ladki-yojana',
    name: 'Lek Ladki Yojana (Maharashtra)',
    marathiName: 'लेक लाडकी योजना (महाराष्ट्र)',
    hindiName: 'लेक लाड़की योजना (महाराष्ट्र)',
    level: 'Maharashtra',
    category: 'Women and Child Welfare',
    benefit: '₹1,01,000 total conditional cash grant across 5 stages (birth to age 18)',
    summary:
      'Maharashtra Women & Child Development scheme empowering girl children born on or after April 1, 2023 in Yellow/Orange Ration Card families through milestone education grants.',
    eligibilityExplanation:
      'For girl children born on or after 1 April 2023 in Maharashtra families holding Yellow or Orange Ration Cards with annual family income ≤ ₹1,00,000 (applicable up to two daughters).',
    applicationProcess:
      'Submit prescribed Lek Ladki application form along with child birth certificate, Yellow/Orange Ration Card, and income proof through your local Anganwadi Sevika / Child Development Project Officer (CDPO) office.',
    eligibilityRules: {
      minAge: 0,
      maxAge: 18,
      maxIncome: 100000,
      gender: 'Female',
      requiresAdditionalVerification: true,
      verificationNote:
        'Matches female age (≤ 18) and income limit (≤ ₹1 Lakh); requires girl child born on or after 1 April 2023 and Yellow/Orange Maharashtra Ration Card.',
    },
    officialUrl: 'https://womenchild.maharashtra.gov.in/',
    officialPortalName: 'womenchild.maharashtra.gov.in',
    verifiedDate: 'December 2026',
    documents: [
      {
        id: 'birth-cert',
        name: 'Girl Child Birth Certificate',
        defaultStatus: 'Required',
        whereToGet: 'Gram Panchayat / Municipal Corporation',
        note: 'Must confirm date of birth on or after April 1, 2023.',
      },
      {
        id: 'ration-card',
        name: 'Yellow or Orange Ration Card',
        defaultStatus: 'Available',
        whereToGet: 'Food & Civil Supplies Dept',
        note: 'Mandatory Maharashtra family eligibility proof.',
      },
      {
        id: 'income-cert',
        name: 'Annual Income Certificate (≤ ₹1,00,000)',
        defaultStatus: 'Missing',
        whereToGet: 'Tehsildar / Aaple Sarkar',
        note: 'Confirms household income within ₹1 Lakh limit.',
      },
      {
        id: 'aadhaar',
        name: 'Parents & Child Aadhaar Card',
        defaultStatus: 'Available',
        whereToGet: 'UIDAI Portal',
        note: 'Required for identity and DBT verification.',
      },
      {
        id: 'bank-passbook',
        name: 'Bank Passbook (Mother / Joint Account)',
        defaultStatus: 'Available',
        whereToGet: 'Your Bank Branch',
        note: 'Aadhaar-seeded account for stage-wise installments.',
      },
    ],
  },
  {
    id: 'sukanya-samriddhi-yojana',
    name: 'Sukanya Samriddhi Yojana',
    marathiName: 'सुकन्या समृद्धी योजना (SSY)',
    hindiName: 'सुकन्या समृद्धि योजना (SSY)',
    level: 'Central',
    category: 'Women and Child Welfare',
    benefit: 'Government-backed high-interest small savings account with Section 80C tax exemption (matures at 21 years)',
    summary:
      'National girl-child small-deposit savings scheme under Beti Bachao Beti Padhao enabling parents to build a dedicated education and future corpus for daughters.',
    eligibilityExplanation:
      'Account can be opened by a parent or legal guardian in the name of a girl child below 10 years of age (maximum 2 accounts per family, with exceptions for twins/triplets). Minimum deposit ₹250/year, maximum ₹1.5 Lakh/year.',
    applicationProcess:
      'Visit any India Post office or authorized public/private bank branch with the SSY Account Opening Form, girl child birth certificate, and guardian KYC documents, and deposit minimum ₹250.',
    eligibilityRules: {
      minAge: 0,
      maxAge: 10,
      gender: 'Female',
      requiresAdditionalVerification: true,
      verificationNote:
        'Account must be opened by parent/guardian for a girl child below age 10 (interest rate is notified quarterly by Ministry of Finance).',
    },
    officialUrl: 'https://www.indiapost.gov.in/',
    officialPortalName: 'indiapost.gov.in / myScheme',
    verifiedDate: 'December 2026',
    documents: [
      {
        id: 'birth-cert',
        name: 'Girl Child Birth Certificate',
        defaultStatus: 'Required',
        whereToGet: 'Gram Panchayat / Municipal Corporation',
        note: 'Verifies girl child is under 10 years of age.',
      },
      {
        id: 'aadhaar',
        name: 'Parent / Guardian Aadhaar & PAN Card',
        defaultStatus: 'Available',
        whereToGet: 'UIDAI / Income Tax Dept',
        note: 'Mandatory KYC for account opening at Post Office or Bank.',
      },
      {
        id: 'address-proof',
        name: 'Parent / Guardian Address Proof',
        defaultStatus: 'Available',
        whereToGet: 'UIDAI / Utility Bill / Ration Card',
        note: 'Verifies residential address for small savings account.',
      },
    ],
  },
  {
    id: 'mission-shakti-one-stop-centre',
    name: 'Mission Shakti – One Stop Centre Scheme',
    marathiName: 'मिशन शक्ती – वन स्टॉप सेंटर (सखी) योजना',
    hindiName: 'मिशन शक्ति – वन स्टॉप सेंटर (सखी) योजना',
    level: 'Central',
    category: 'Women and Child Welfare',
    benefit: 'Free 24/7 integrated emergency medical aid, police facilitation, legal aid, psycho-social counseling & temporary shelter',
    summary:
      'Centrally sponsored Mission Shakti (Sambal) initiative providing integrated crisis support under one roof to women affected by violence in private or public spaces.',
    eligibilityExplanation:
      'Open to all women and girls (irrespective of age, income, caste, marital status, or religion) facing physical, emotional, domestic, or public violence or distress.',
    applicationProcess:
      'Call 24x7 Women Helpline 181 (or Emergency 112), visit the nearest District One Stop Centre (Sakhi) directly, or seek referral through police, hospital, or District Women & Child Development Officer.',
    eligibilityRules: {
      minAge: 0,
      gender: 'Female',
      requiresAdditionalVerification: true,
      verificationNote:
        'Available universally to any woman in distress or affected by violence, with no income limit; contact Helpline 181 or District Sakhi Centre.',
    },
    officialUrl: 'https://missionshakti.wcd.gov.in/',
    officialPortalName: 'missionshakti.wcd.gov.in',
    verifiedDate: 'December 2026',
    documents: [
      {
        id: 'aadhaar',
        name: 'Any Identity Proof (Optional in Emergencies)',
        defaultStatus: 'Available',
        whereToGet: 'UIDAI / Voter ID (not mandatory for immediate rescue)',
        note: 'Emergency shelter, medical care, and counseling are never denied for lack of documents.',
      },
    ],
  },
  {
    id: 'ujjawala-scheme-mwcd',
    name: 'Ujjawala Scheme',
    marathiName: 'उज्ज्वला योजना (तस्करी प्रतिबंध व पुनर्वसन – मिशन शक्ती)',
    hindiName: 'उज्ज्वला योजना (मानव तस्करी रोकथाम व पुनर्वास – मिशन शक्ति)',
    level: 'Central',
    category: 'Women and Child Welfare',
    benefit: 'Safe protective shelter (Shakti Sadan), nutrition, medical & psychological care, legal aid, and vocational training',
    summary:
      'Ministry of Women & Child Development scheme (now integrated under Mission Shakti – Shakti Sadan) for prevention of trafficking and rescue, rehabilitation, and reintegration of women and child victims.',
    eligibilityExplanation:
      'Covers women and children who are vulnerable to or rescued from human trafficking and commercial sexual exploitation, regardless of income or background.',
    applicationProcess:
      'Access support via Women Helpline 181, Childline 1098, local Police Anti-Human Trafficking Unit, District Women & Child Development Office, or recognized Shakti Sadan / Ujjawala rehabilitation homes.',
    eligibilityRules: {
      minAge: 0,
      gender: 'Female',
      requiresAdditionalVerification: true,
      verificationNote:
        'Protective rescue and rehabilitation scheme (integrated under Mission Shakti – Shakti Sadan) for vulnerable or rescued women and children; verify district centres via WCD / Helpline 181.',
    },
    officialUrl: 'https://www.myscheme.gov.in/schemes/ujjawala',
    officialPortalName: 'myScheme / MWCD Mission Shakti',
    verifiedDate: 'December 2026',
    documents: [
      {
        id: 'aadhaar',
        name: 'Identity Proof / Referral Note (If Available)',
        defaultStatus: 'Available',
        whereToGet: 'District WCD / Police / Child Welfare Committee',
        note: 'No documents required to receive immediate rescue, shelter, or protection.',
      },
    ],
  },
  {
    id: 'saksham-anganwadi-poshan-2',
    name: 'Saksham Anganwadi and POSHAN 2.0',
    marathiName: 'सक्षम अंगणवाडी आणि पोषण २.० योजना',
    hindiName: 'सक्षम आंगनवाड़ी एवं पोषण 2.0 योजना',
    level: 'Central',
    category: 'Women and Child Welfare',
    benefit: 'Free supplementary nutrition (Take-Home Ration / hot meals), growth monitoring, immunization support & pre-school care',
    summary:
      'Integrated national nutrition mission combining Anganwadi Services, POSHAN Abhiyan, and Scheme for Adolescent Girls to address malnutrition and anemia.',
    eligibilityExplanation:
      'Covers children aged 0–6 years, pregnant women, lactating mothers, and adolescent girls (14–18 years in aspirational/designated blocks) registered at local Anganwadi Centres.',
    applicationProcess:
      'Register in person with your nearest Anganwadi Centre / Anganwadi Worker (recorded on the Poshan Tracker portal) using Aadhaar and Mother & Child Protection (MCP) Card.',
    eligibilityRules: {
      minAge: 0,
      maxAge: 49,
      gender: 'Female',
      requiresAdditionalVerification: true,
      verificationNote:
        'Covers children aged 0–6 (all genders), adolescent girls (14–18 in designated blocks), and pregnant/lactating women; verify registration at your local Anganwadi Centre.',
    },
    officialUrl: 'https://poshantracker.in/',
    officialPortalName: 'poshantracker.in / MWCD',
    verifiedDate: 'December 2026',
    documents: [
      {
        id: 'aadhaar',
        name: 'Aadhaar Card (Beneficiary / Mother)',
        defaultStatus: 'Available',
        whereToGet: 'UIDAI Portal',
        note: 'Used for Poshan Tracker beneficiary registration.',
      },
      {
        id: 'mcp-card',
        name: 'Mother & Child Protection (MCP) Card',
        defaultStatus: 'Required',
        whereToGet: 'Local Anganwadi Centre / PHC',
        note: 'Tracks growth milestones and supplementary nutrition delivery.',
      },
    ],
  },
];
