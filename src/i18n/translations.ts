import type {
  DocumentStatus,
  SchemeCategory,
  SchemeLevel,
  SupportedLanguage,
} from '../data/schemes';

export type SidebarTabId =
  | 'Dashboard'
  | 'My Profile'
  | 'Find Schemes'
  | 'Maharashtra Schemes'
  | 'Central Schemes'
  | 'Document Checklist'
  | 'Saved Schemes'
  | 'Settings';

export type OccupationKey =
  | 'Farmer'
  | 'Student'
  | 'Self-Employed'
  | 'Job Seeker'
  | 'Senior Citizen'
  | 'Daily Wage'
  | 'Woman Entrepreneur'
  | 'Daily Wage Worker'
  | 'Construction Worker'
  | 'Small Business Owner'
  | 'Rural Household'
  | 'Person with Disability';

export type GenderKey = 'Male' | 'Female' | 'Other';

export type MatchStatusKey =
  | 'Eligible'
  | 'Possibly Eligible'
  | 'Not Eligible'
  | 'Likely Eligible';

export type VoiceStateKey = 'idle' | 'listening' | 'processing' | 'speaking' | 'error';

export interface LocalizedSchemeContent {
  displayName: string;
  benefit: string;
  summary: string;
  eligibilityExplanation: string;
  verifiedDate: string;
  portalLabel: string;
}

export interface LocalizedDocumentContent {
  name: string;
  whereToGet: string;
  note: string;
}

export interface TranslationDictionary {
  pageTitle: string;
  languageName: string;
  languageShort: string;
  nav: {
    home: string;
    howItWorks: string;
    findMyScheme: string;
    liveMatcher: string;
    categories: string;
    trustAndTransparency: string;
    faqs: string;
    openMenuAria: string;
    closeMenuAria: string;
    primaryNavAria: string;
    mobileNavAria: string;
    languageSwitcherAria: string;
  };
  hero: {
    badgeLanguages: string;
    badgeVoice: string;
    badgeVerified: string;
    headlineTop: string;
    headlineAccent: string;
    subtitle: string;
    ctaFindSchemes: string;
    ctaSchemeCategories: string;
    statQuestionsLabel: string;
    statLanguagesLabel: string;
    webglHint: string;
    webglCore: string;
  };
  dashboard: {
    sectionAria: string;
    voiceAccessTitle: string;
    voiceAccessSub: string;
    voiceAccessDesc: string;
    verifiedTitle: string;
    verifiedSub: string;
    verifiedDesc: string;
    sampleBadge: string;
    sidebarNavAria: string;
    sidebarLabels: Record<SidebarTabId, string>;
    sampleProfilesHeading: string;
    sampleProfileNames: Record<string, string>;
    sampleBannerSubtitle: string;
    openVoiceNavigator: string;
    vizAriaLabel: string;
    citizenProfile: string;
    edit: string;
    age: string;
    yearsSuffix: string;
    occupation: string;
    annualIncome: string;
    district: string;
    profileCompletion: string;
    aiVoiceAssistant: string;
    listeningStatus: string;
    processingStatus: string;
    voiceReadyStatus: string;
    speakInLangAria: string;
    stopListeningAria: string;
    sendAria: string;
    inputPlaceholder: string;
    initialGreeting: string;
    initialEnglishSummary?: string;
    switchGreeting: string;
    switchEnglishSummary?: string;
    micUnavailableMsg: string;
    assistantUnavailableMsg: string;
    networkErrorMsg: string;
    eligibleSchemes: string;
    matchedSuffix: string;
    viewDetails: string;
    documentChecklist: string;
    availableCountTemplate: string;
    editProfileTitle: string;
    backToDashboard: string;
    maharashtraDistrict: string;
    saveSchemeAria: string;
    removeSavedAria: string;
    noSavedSchemes: string;
    activeSchemeDocsPrefix: string;
    settingsTitle: string;
    settingsDesc: string;
    preferredLanguage: string;
  };
  howItWorks: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    stepPrefix: string;
    steps: {
      number: string;
      title: string;
      description: string;
    }[];
  };
  categories: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    exploreCta: string;
    names: Record<SchemeCategory, string>;
    details: Record<SchemeCategory, { description: string; examples: string }>;
  };
  checklist: {
    eyebrow: string;
    heading: string;
    description: string;
    selectLabel: string;
    readinessLabel: string;
    readySuffix: string;
    available: string;
    missing: string;
    required: string;
    clickToUpdate: string;
    obtainAt: string;
  };
  trustAndFaq: {
    trustEyebrow: string;
    trustHeading: string;
    trustSubtitle: string;
    pillars: {
      title: string;
      description: string;
    }[];
    portalsTitle: string;
    portalsSubtitle: string;
    portals: {
      label: string;
      url: string;
    }[];
    disclaimerLabel: string;
    disclaimerBody: string;
    faqEyebrow: string;
    faqHeading: string;
    faqs: {
      question: string;
      answer: string;
    }[];
  };
  footer: {
    ctaHeadlineStart: string;
    ctaHeadlineAccent: string;
    ctaSubtitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
    brandTagline: string;
    navHowItWorks: string;
    navFindScheme: string;
    navMatcher: string;
    navCategories: string;
    navFaqs: string;
  };
  modal: {
    closeAria: string;
    governmentLevel: Record<Exclude<SchemeLevel, never>, string>;
    verifiedPrefix: string;
    primaryBenefit: string;
    whyQualify: string;
    checklistTitle: string;
    clickToToggle: string;
    obtainFrom: string;
    officialPortalPrefix: string;
    disclaimerNote: string;
  };
  voiceCore: {
    idleLabel: string;
    listeningLabel: string;
    processingLabel: string;
    speakingLabel: string;
    errorLabel: string;
    stopListeningAria: string;
    activateMicAria: string;
    activate3dAria: string;
  };
  navigator: {
    backToHome: string;
    navStep1: string;
    navStep2: string;
    heroBadge: string;
    heroTitleStart: string;
    heroTitleAccent: string;
    heroSubtitle: string;
    voiceCoreTitle: string;
    muteOutputTitle: string;
    enableOutputTitle: string;
    speakButtonLabel: string;
    stopListeningLabel: string;
    processingLabel: string;
    stopSpeakingLabel: string;
    statusBadges: Record<VoiceStateKey, string>;
    readyDefaultDetail: string;
    readyForLangDetail: string;
    listeningDetail: string;
    speakingDetail: string;
    geminiAnalyzingDetail: string;
    micStoppedDetail: string;
    speechUnavailableError: string;
    micDeniedError: string;
    voiceCaptureError: string;
    micStartError: string;
    geminiConnectError: string;
    networkError: string;
    activeLanguagesPrefix: string;
    activeLanguageList: string;
    convTitle: string;
    convSubtitle: string;
    jumpToMatcher: string;
    citizenLabel: string;
    assistantLabel: string;
    inputPlaceholder: string;
    sendAria: string;
    matcherEyebrow: string;
    matcherHeading: string;
    matcherSubtitle: string;
    voiceAssistantBtn: string;
    ageLabel: string;
    occupationLabel: string;
    incomeLabel: string;
    districtLabel: string;
    genderLabel: string;
    allCategories: string;
    viewDetails: string;
    checkDocuments: string;
    sourceLabel: string;
    emptyTitle: string;
    emptySubtitle: string;
    resetFiltersTemplate: string;
  };
  domain: {
    levels: Record<SchemeLevel | 'All', string>;
    matchStatuses: Record<MatchStatusKey, string>;
    documentStatuses: Record<DocumentStatus, string>;
    occupations: Record<OccupationKey, string>;
    genders: Record<GenderKey, string>;
    districts: Record<string, string>;
    schemes: Record<string, LocalizedSchemeContent>;
    documents: Record<string, LocalizedDocumentContent>;
  };
}

export const TRANSLATIONS: Record<SupportedLanguage, TranslationDictionary> = {
  English: {
    pageTitle: 'Yojana Mitra — Find the Government Schemes You Deserve in Your Own Language',
    languageName: 'English',
    languageShort: 'EN',
    nav: {
      home: 'Home',
      howItWorks: 'How It Works',
      findMyScheme: 'Find My Scheme',
      liveMatcher: 'Live Eligibility Matcher',
      categories: 'Scheme Categories',
      trustAndTransparency: 'Features',
      faqs: 'FAQs',
      openMenuAria: 'Open menu',
      closeMenuAria: 'Close menu',
      primaryNavAria: 'Primary navigation',
      mobileNavAria: 'Mobile navigation',
      languageSwitcherAria: 'Select website language',
    },
    hero: {
      badgeLanguages: 'Marathi · Hindi · English',
      badgeVoice: 'AI Voice Assistant',
      badgeVerified: 'Verified Scheme Information',
      headlineTop: 'Find the Government Schemes You Deserve.',
      headlineAccent: 'In Your Own Language.',
      subtitle:
        'Discover eligible Maharashtra and Central Government welfare schemes through a simple AI-powered voice conversation in Marathi, Hindi, or English.',
      ctaFindSchemes: 'Find My Schemes',
      ctaSchemeCategories: 'Explore Scheme Categories',
      statQuestionsLabel: 'Simple Questions',
      statLanguagesLabel: 'Supported Languages',
      webglHint: 'Move cursor to interact in 3D',
      webglCore: 'Three.js WebGL Core',
    },
    dashboard: {
      sectionAria: '3D Glassmorphism Government Scheme Navigator dashboard',
      voiceAccessTitle: 'Voice-First Access',
      voiceAccessSub: 'Marathi, Hindi & English AI',
      voiceAccessDesc:
        'Speak naturally about age, occupation, and district with zero complex forms.',
      verifiedTitle: 'Verified Eligibility',
      verifiedSub: 'Maharashtra + Central',
      verifiedDesc:
        'Transparent rules paired with instant Available, Missing & Required checklists.',
      sampleBadge: 'Sample',
      sidebarNavAria: 'Dashboard navigation',
      sidebarLabels: {
        Dashboard: 'Dashboard',
        'My Profile': 'My Profile',
        'Find Schemes': 'Find Schemes',
        'Maharashtra Schemes': 'Maharashtra Schemes',
        'Central Schemes': 'Central Schemes',
        'Document Checklist': 'Document Checklist',
        'Saved Schemes': 'Saved Schemes',
        Settings: 'Settings',
      },
      sampleProfilesHeading: 'Sample Citizen Profiles',
      sampleProfileNames: {
        'Ramesh Deshmukh (Sample)': 'Ramesh Deshmukh (Sample)',
        'Sunita Patil (Sample)': 'Sunita Patil (Sample)',
        'Aarav Kulkarni (Sample)': 'Aarav Kulkarni (Sample)',
      },
      sampleBannerSubtitle: 'Sample Information · Illustrative demo data & verified rules',
      openVoiceNavigator: 'Open Voice Navigator',
      vizAriaLabel: '3D eligibility readiness ring',
      citizenProfile: 'Citizen Profile',
      edit: 'Edit',
      age: 'Age',
      yearsSuffix: 'years',
      occupation: 'Occupation',
      annualIncome: 'Annual Income',
      district: 'District',
      profileCompletion: 'Profile Completion',
      aiVoiceAssistant: 'AI Voice Assistant',
      listeningStatus: 'Listening (English)...',
      processingStatus: 'Processing with Gemini...',
      voiceReadyStatus: 'Voice Ready (English)',
      speakInLangAria: 'Speak in English',
      stopListeningAria: 'Stop listening',
      sendAria: 'Send message',
      inputPlaceholder: 'Type your question in English...',
      initialGreeting:
        'Hello! I am your scheme navigator. Tell me your age, occupation, or district.',
      switchGreeting:
        'English selected. Would you like to explore schemes for agriculture, education, or housing?',
      micUnavailableMsg:
        'Live microphone capture is unavailable in this browser—please type your question below.',
      assistantUnavailableMsg: 'Unable to connect to the AI assistant.',
      networkErrorMsg: 'Network error reaching the AI assistant. Please try again.',
      eligibleSchemes: 'Eligible Schemes',
      matchedSuffix: 'Matched',
      viewDetails: 'View Details',
      documentChecklist: 'Document Checklist',
      availableCountTemplate: '{ready} of {total} Available',
      editProfileTitle: 'Edit Citizen Profile (Session-Only)',
      backToDashboard: 'Back to Dashboard',
      maharashtraDistrict: 'Maharashtra District',
      saveSchemeAria: 'Save scheme',
      removeSavedAria: 'Remove from saved',
      noSavedSchemes: 'No schemes saved yet. Bookmark any scheme to review it here.',
      activeSchemeDocsPrefix: 'Active Scheme Documents',
      settingsTitle: 'Language & Privacy Preferences',
      settingsDesc:
        'Your citizen profile stays in browser memory only and is never permanently stored on any server.',
      preferredLanguage: 'Preferred Assistant Language:',
    },
    howItWorks: {
      eyebrow: 'How It Works',
      heading: 'Guided Discovery in Three Simple Steps',
      subtitle:
        'Turn complex welfare circulars into a clear, guided conversation with personalized results.',
      stepPrefix: 'Step',
      steps: [
        {
          number: '01',
          title: 'Answer 4–5 Simple Questions',
          description:
            'Share basic details like age, occupation, annual income, and district via Marathi, Hindi, or English voice or quick selection.',
        },
        {
          number: '02',
          title: 'AI Matches Relevant Government Schemes',
          description:
            'Gemini evaluates your profile against verified Maharashtra State and Central Government scheme eligibility rules.',
        },
        {
          number: '03',
          title: 'Receive Eligibility Results and Document Checklist',
          description:
            'Get matched eligible schemes, clear eligibility explanations, and a personalized document checklist.',
        },
      ],
    },
    categories: {
      eyebrow: 'Scheme Categories',
      heading: 'Explore 8 Core Welfare Domains',
      subtitle:
        'Select any category to jump straight into matching Maharashtra State and Central Government schemes.',
      exploreCta: 'Explore →',
      names: {
        Education: 'Education',
        Agriculture: 'Agriculture',
        Healthcare: 'Healthcare',
        'Women and Child Welfare': 'Women and Child Welfare',
        Employment: 'Employment',
        Housing: 'Housing',
        'Financial Assistance': 'Financial Assistance',
        'Social Welfare': 'Social Welfare',
      },
      details: {
        Education: {
          description:
            'Post-matric scholarships, tuition fee reimbursement, and skill stipends for students.',
          examples: 'MahaDBT Post-Matric, Rajarshi Shahu Scholarship',
        },
        Agriculture: {
          description:
            'Direct income support, crop insurance, and irrigation subsidies for farming families.',
          examples: 'Namo Shetkari Nidhi, PM-KISAN, PMFBY',
        },
        Healthcare: {
          description:
            'Cashless hospitalization, maternity support, and secondary-care coverage at empaneled hospitals.',
          examples: 'Mahatma Phule Jan Arogya, Ayushman Bharat',
        },
        'Women and Child Welfare': {
          description:
            'Monthly financial assistance, nutrition support, and maternal security programs.',
          examples: 'Mukhyamantri Majhi Ladki Bahin, PMMVY',
        },
        Employment: {
          description:
            'Paid apprenticeship stipends, youth skill training, and self-employment credit lines.',
          examples: 'Mukhyamantri Yuva Karya Prashikshan, PMEGP',
        },
        Housing: {
          description:
            'Subsidized pucca home construction and urban affordable housing interest support.',
          examples: 'PM Awas Yojana (Gramin & Urban), Ramai Awas',
        },
        'Financial Assistance': {
          description:
            'Collateral-free micro-loans, street vendor working capital, and artisan credit support.',
          examples: 'PM SVANidhi, PM Vishwakarma Yojana',
        },
        'Social Welfare': {
          description:
            'Monthly pensions for senior citizens, widows, and persons with disabilities.',
          examples: 'Sanjay Gandhi Niradhar Anudan, Shravanbal Seva',
        },
      },
    },
    checklist: {
      eyebrow: 'Personalized Document Checklist',
      heading: 'Exact Papers Required for Your Selected Scheme.',
      description:
        'Pick any Maharashtra or Central scheme to check Aadhaar Card, Income Certificate, Domicile Certificate, and Bank Passbook readiness.',
      selectLabel: 'Choose a scheme to preview its checklist',
      readinessLabel: 'Document Readiness',
      readySuffix: 'Ready',
      available: 'Available',
      missing: 'Missing',
      required: 'Required',
      clickToUpdate: 'Click any document to update status',
      obtainAt: 'Obtain at:',
    },
    trustAndFaq: {
      trustEyebrow: 'Trust and Transparency',
      trustHeading: 'Built on Official Sources & Zero Data Storage',
      trustSubtitle:
        'Every recommendation carries transparent eligibility criteria, verification dates, and direct links to official portals.',
      pillars: [
        {
          title: 'Official Government Source Links',
          description:
            'Every scheme card links directly to official Maharashtra (.maharashtra.gov.in / .mahait.org) and Central (.gov.in) portals.',
        },
        {
          title: 'Scheme Eligibility Explanations',
          description:
            'Understand exactly why a scheme matched—age bracket, annual income ceiling, occupation, or domicile criteria.',
        },
        {
          title: 'Source Verification Dates',
          description:
            'Rules and required document lists carry explicit verification timestamps (last verified November 2026).',
        },
        {
          title: 'Privacy-First Approach',
          description:
            'Designed around citizen dignity. Share only minimal details like age, occupation, income bracket, and district.',
        },
        {
          title: 'No Personal Data Storage',
          description:
            'Your citizen profile lives only in temporary browser memory for your current session and is never stored on disk.',
        },
      ],
      portalsTitle: 'Official Government Portals',
      portalsSubtitle: 'Submit final scheme applications only on verified government portals:',
      portals: [
        { label: 'MahaDBT Portal', url: 'https://mahadbt.maharashtra.gov.in/' },
        { label: 'Aaple Sarkar Maharashtra', url: 'https://aaplesarkar.mahaonline.gov.in/' },
        { label: 'PM-KISAN Portal', url: 'https://pmkisan.gov.in/' },
        { label: 'MyScheme India', url: 'https://www.myscheme.gov.in/' },
      ],
      disclaimerLabel: 'Disclaimer:',
      disclaimerBody:
        'Yojana Mitra provides informational guidance based on publicly available Maharashtra State and Central Government scheme rules to help citizens understand options and prepare documents. Final eligibility verification and benefit approval are determined solely by the relevant government authority.',
      faqEyebrow: 'FAQs',
      faqHeading: 'Common Questions',
      faqs: [
        {
          question: 'Which languages does the AI voice assistant support?',
          answer:
            'Yojana Mitra supports voice and text interaction across Marathi (मराठी), Hindi (हिन्दी), and English, and switches the entire interface to your chosen language.',
        },
        {
          question: 'Do I need to create an account or upload Aadhaar documents here?',
          answer:
            'No. You never upload documents or create a login. We only use your temporary session answers to match scheme eligibility and show which papers you need before visiting an official portal or CSC center.',
        },
        {
          question: 'How are Maharashtra and Central schemes kept accurate?',
          answer:
            'Scheme rules are structured directly from official department circulars and portals (such as MahaDBT, Aaple Sarkar, and PM-KISAN) with visible verification dates and direct portal links.',
        },
        {
          question: 'Does matching on Yojana Mitra guarantee scheme approval?',
          answer:
            'No. Yojana Mitra is an informational discovery and preparation tool. Final eligibility verification, document scrutiny, and benefit approval are determined solely by the respective government authority.',
        },
        {
          question: 'Can I apply for a government scheme directly through Yojana Mitra?',
          answer:
            'Yojana Mitra helps you discover relevant government schemes, understand eligibility criteria and prepare the required documents. To submit an application, follow the official application link provided for the scheme or contact the concerned government department. Application verification and approval are handled by the respective authorities.',
        },
        {
          question: 'What personal information should I share while using Yojana Mitra?',
          answer:
            'Provide only the basic details needed to check your scheme eligibility, such as age, district, occupation and income. Never share your OTP, password, full Aadhaar number or bank account credentials in the AI chat. If a scheme requires documents, submit them only through its verified official government application portal.',
        },
      ],
    },
    footer: {
      ctaHeadlineStart: 'Your Benefits Are Just a ',
      ctaHeadlineAccent: 'Conversation Away.',
      ctaSubtitle:
        'Answer a few simple questions and discover the Maharashtra and Central Government schemes that may be available to you.',
      ctaPrimary: 'Find My Scheme',
      ctaSecondary: 'Live Eligibility Matcher',
      brandTagline: 'Maharashtra & Central Welfare Navigator',
      navHowItWorks: 'How It Works',
      navFindScheme: 'Find My Scheme',
      navMatcher: 'Live Eligibility Matcher',
      navCategories: 'Categories',
      navFaqs: 'FAQs',
    },
    modal: {
      closeAria: 'Close scheme details',
      governmentLevel: {
        Maharashtra: 'Maharashtra Government',
        Central: 'Central Government',
      },
      verifiedPrefix: 'Verified',
      primaryBenefit: 'Primary Benefit',
      whyQualify: 'Why You Qualify (Eligibility Explanation)',
      checklistTitle: 'Personalized Document Checklist',
      clickToToggle: 'Click to toggle status',
      obtainFrom: 'Obtain from:',
      officialPortalPrefix: 'Official Portal',
      disclaimerNote: 'Final approval is determined by the government department.',
    },
    voiceCore: {
      idleLabel: 'Idle · Tap to Speak',
      listeningLabel: 'Listening...',
      processingLabel: 'Processing...',
      speakingLabel: 'Speaking...',
      errorLabel: 'Voice Input Unavailable · Type Below',
      stopListeningAria: 'Stop listening',
      activateMicAria: 'Activate voice assistant',
      activate3dAria: 'Activate 3D AI Voice Assistant microphone',
    },
    navigator: {
      backToHome: 'Back to Home',
      navStep1: '1. AI Voice Assistant',
      navStep2: '2. Live Eligibility Matcher',
      heroBadge: 'Find My Scheme · AI Voice Assistant',
      heroTitleStart: 'Government Assistance Should ',
      heroTitleAccent: 'Speak Your Language.',
      heroSubtitle:
        'Speak or type in Marathi, Hindi, or English to let Gemini understand your needs and surface matching Maharashtra & Central Government welfare schemes.',
      voiceCoreTitle: '3D AI Voice Core',
      muteOutputTitle: 'Mute spoken voice output',
      enableOutputTitle: 'Enable spoken voice output',
      speakButtonLabel: 'Speak in English',
      stopListeningLabel: 'Stop Listening',
      processingLabel: 'Processing...',
      stopSpeakingLabel: 'Stop Speaking',
      statusBadges: {
        idle: 'Idle · Ready',
        listening: 'Listening',
        processing: 'Processing',
        speaking: 'Speaking',
        error: 'Error',
      },
      readyDefaultDetail: 'Click the 3D mic to speak or type below',
      readyForLangDetail: 'Ready for English voice or text',
      listeningDetail: 'Listening in English...',
      speakingDetail: 'Speaking English response...',
      geminiAnalyzingDetail: 'Gemini analyzing your eligibility...',
      micStoppedDetail: 'Microphone stopped',
      speechUnavailableError:
        'Browser speech recognition is unavailable here—please type below.',
      micDeniedError: 'Microphone permission denied—type your question below.',
      voiceCaptureError: 'Could not capture voice input—please try again or type below.',
      micStartError: 'Could not start microphone—type your question below.',
      geminiConnectError: 'Could not reach the Gemini assistant.',
      networkError: 'Network error connecting to the AI assistant.',
      activeLanguagesPrefix: 'Active voice & AI languages:',
      activeLanguageList: 'Marathi, Hindi, and English.',
      convTitle: 'Conversational Scheme Guidance (English)',
      convSubtitle:
        'Share your age, district, occupation, or income—Gemini updates your matched schemes automatically below.',
      jumpToMatcher: 'Jump to Matcher',
      citizenLabel: 'Citizen (English)',
      assistantLabel: 'Yojana Mitra Gemini AI',
      inputPlaceholder: 'Type your question here (e.g. age, district, income)...',
      sendAria: 'Send message to AI assistant',
      matcherEyebrow: 'Live Eligibility Matcher',
      matcherHeading: 'Maharashtra & Central Welfare Scheme Results',
      matcherSubtitle:
        'Adjust 4–5 simple details below or speak to the AI assistant above to update eligible schemes live.',
      voiceAssistantBtn: 'Voice Assistant',
      ageLabel: 'Age',
      occupationLabel: 'Occupation',
      incomeLabel: 'Income (₹/yr)',
      districtLabel: 'District',
      genderLabel: 'Gender',
      allCategories: 'All Categories',
      viewDetails: 'View Details',
      checkDocuments: 'Check Documents',
      sourceLabel: 'Source',
      emptyTitle: 'No schemes matched this exact filter combination.',
      emptySubtitle:
        'Try resetting category or adjusting income and occupation above.',
      resetFiltersTemplate: 'Reset Filters ({count} Schemes)',
    },
    domain: {
      levels: {
        All: 'All',
        Maharashtra: 'Maharashtra',
        Central: 'Central',
      },
      matchStatuses: {
        Eligible: 'Eligible',
        'Possibly Eligible': 'Possibly Eligible',
        'Not Eligible': 'Not Eligible',
        'Likely Eligible': 'Possibly Eligible',
      },
      documentStatuses: {
        Available: 'Available',
        Missing: 'Missing',
        Required: 'Required',
      },
      occupations: {
        Farmer: 'Farmer',
        Student: 'Student',
        'Self-Employed': 'Self-Employed',
        'Job Seeker': 'Job Seeker',
        'Senior Citizen': 'Senior Citizen',
        'Daily Wage': 'Daily Wage',
        'Woman Entrepreneur': 'Woman Entrepreneur',
        'Daily Wage Worker': 'Daily Wage Worker',
        'Construction Worker': 'Construction Worker',
        'Small Business Owner': 'Small Business Owner',
        'Rural Household': 'Rural Household',
        'Person with Disability': 'Person with Disability',
      },
      genders: {
        Male: 'Male',
        Female: 'Female',
        Other: 'Other',
      },
      districts: {
        Pune: 'Pune',
        Mumbai: 'Mumbai',
        Nagpur: 'Nagpur',
        Nashik: 'Nashik',
        'Chhatrapati Sambhajinagar': 'Chhatrapati Sambhajinagar',
        Kolhapur: 'Kolhapur',
        Solapur: 'Solapur',
        Thane: 'Thane',
        Satara: 'Satara',
        Amravati: 'Amravati',
        Jalgaon: 'Jalgaon',
        Ahilyanagar: 'Ahilyanagar',
      },
      schemes: {
        'namo-shetkari': {
          displayName: 'Namo Shetkari Mahasanman Nidhi Yojana',
          benefit: '₹6,000 / year direct benefit transfer (in 3 installments)',
          summary:
            'Provides additional annual financial support to landholding farmer families in Maharashtra over and above PM-KISAN.',
          eligibilityExplanation:
            'Available to Maharashtra residents actively registered under PM-KISAN with valid agricultural land records (7/12 extract).',
          verifiedDate: 'November 2026',
          portalLabel: 'MahaIT NSMNY Portal',
        },
        'pm-kisan': {
          displayName: 'PM-KISAN Samman Nidhi',
          benefit: '₹6,000 / year in 3 equal ₹2,000 installments',
          summary:
            'Central income support scheme helping small and marginal landholding farmer families cover agricultural input expenses.',
          eligibilityExplanation:
            'Applies to landholding farmer families across India who are not institutional landholders or income-tax payers.',
          verifiedDate: 'November 2026',
          portalLabel: 'pmkisan.gov.in',
        },
        mjpjay: {
          displayName: 'Mahatma Jyotirao Phule Jan Arogya Yojana',
          benefit: 'Up to ₹5,00,000 cashless hospitalization cover per family/year',
          summary:
            'Comprehensive cashless tertiary and secondary medical care across empaneled government and private hospitals in Maharashtra.',
          eligibilityExplanation:
            'Covers Maharashtra families holding Ration Cards or Domicile proof, integrated with Ayushman Bharat PM-JAY.',
          verifiedDate: 'November 2026',
          portalLabel: 'jeevandayee.gov.in',
        },
        'ladki-bahin': {
          displayName: 'Mukhyamantri Majhi Ladki Bahin Yojana',
          benefit: '₹1,500 / month direct bank transfer for eligible women',
          summary:
            'Monthly financial independence support for women aged 21–65 in Maharashtra from families with annual income up to ₹2.5 Lakh.',
          eligibilityExplanation:
            'Eligible for women residents of Maharashtra aged 21–65 with annual family income ≤ ₹2,50,000.',
          verifiedDate: 'November 2026',
          portalLabel: 'ladakibahin.maharashtra.gov.in',
        },
        'mahadbt-rajarshi': {
          displayName: 'Rajarshi Chhatrapati Shahu Maharaj Shikshan Shulkh Shishyavritti',
          benefit: '50% to 100% tuition and exam fee reimbursement',
          summary:
            'Fee reimbursement scholarship for Maharashtra students enrolled in professional and higher education courses via MahaDBT.',
          eligibilityExplanation:
            'For Maharashtra domicile students admitted via CAP rounds with family income ≤ ₹8,00,000.',
          verifiedDate: 'November 2026',
          portalLabel: 'MahaDBT Portal',
        },
        'yuva-karya-prashikshan': {
          displayName: 'Mukhyamantri Yuva Karya Prashikshan Yojana',
          benefit: '₹6,000 to ₹10,000 / month paid internship stipend for 6 months',
          summary:
            'Connects young job-seekers (aged 18–35) in Maharashtra with industry and government workplace internships.',
          eligibilityExplanation:
            'Open to Maharashtra youth aged 18–35 with 12th pass, ITI, Diploma, Graduate, or Postgraduate qualifications.',
          verifiedDate: 'November 2026',
          portalLabel: 'Mahaswayam Portal',
        },
        'pm-awas-yojana': {
          displayName: 'Pradhan Mantri Awas Yojana (PMAY-G & PMAY-U)',
          benefit: '₹1,20,000–₹2,50,000 housing assistance or interest subsidy',
          summary:
            'Financial assistance for eligible homeless or kutcha-house families to construct or upgrade a pucca home.',
          eligibilityExplanation:
            'Available to households without a pucca house anywhere in India meeting EWS/LIG income norms.',
          verifiedDate: 'November 2026',
          portalLabel: 'pmaymis.gov.in',
        },
        'pm-vishwakarma': {
          displayName: 'PM Vishwakarma Yojana',
          benefit: '₹15,000 toolkit grant + up to ₹3,00,000 collateral-free credit at 5%',
          summary:
            'Supports traditional artisans and craftspeople (carpenters, tailors, potters, goldsmiths, cobblers) with skill training and low-interest loans.',
          eligibilityExplanation:
            'For self-employed artisans aged 18+ working in 18 recognized traditional trades.',
          verifiedDate: 'November 2026',
          portalLabel: 'pmvishwakarma.gov.in',
        },
        'sanjay-gandhi-niradhar': {
          displayName: 'Sanjay Gandhi Niradhar Anudan Yojana',
          benefit: '₹1,500 / month social security pension',
          summary:
            'Monthly financial support for destitute persons, widows, orphans, and persons with severe disabilities in Maharashtra.',
          eligibilityExplanation:
            'For Maharashtra residents (15+ years domicile) with annual family income ≤ ₹21,000 (or priority destitute categories).',
          verifiedDate: 'November 2026',
          portalLabel: 'Aaple Sarkar Portal',
        },
      },
      documents: {
        aadhaar: {
          name: 'Aadhaar Card',
          whereToGet: 'UIDAI / MyAadhaar Portal',
          note: 'Must be linked with mobile number and bank account (DBT seeded).',
        },
        'bank-passbook': {
          name: 'Bank Passbook',
          whereToGet: 'Your Bank Branch',
          note: 'Active savings account with NPCI Aadhaar seeding enabled.',
        },
        '7-12-extract': {
          name: '7/12 & 8A Land Extract',
          whereToGet: 'Mahabhulekh / Aaple Sarkar Kendra',
          note: 'Digitally signed Satbara extract showing cultivable land ownership.',
        },
        'pmkisan-reg': {
          name: 'PM-KISAN Registration ID',
          whereToGet: 'pmkisan.gov.in / CSC Center',
          note: 'Verified farmer beneficiary ID with e-KYC completed.',
        },
        'ration-card': {
          name: 'Ration Card (Yellow / Orange / White)',
          whereToGet: 'Food & Civil Supplies Dept / Aaple Sarkar',
          note: 'Verifies family unit for welfare and health coverage.',
        },
        domicile: {
          name: 'Domicile Certificate',
          whereToGet: 'Aaple Sarkar Kendra / Tehsil Office',
          note: 'Proof of Maharashtra state residency (15 years where applicable).',
        },
        'income-cert': {
          name: 'Income Certificate',
          whereToGet: 'Tehsildar / Aaple Sarkar Kendra',
          note: 'Official annual family income certificate from revenue authority.',
        },
        bonafide: {
          name: 'College Bonafide & Fee Receipt',
          whereToGet: 'College / University Admin Office',
          note: 'Current academic year admission and CAP allotment proof.',
        },
        'edu-cert': {
          name: 'Educational Qualification Certificate',
          whereToGet: 'School / College / Board',
          note: '12th / ITI / Diploma / Degree marksheet.',
        },
        'no-pucca-affidavit': {
          name: 'Self-Declaration (No Pucca House)',
          whereToGet: 'Gram Panchayat / ULB Ward Office',
          note: 'Confirms family does not own an existing pucca home.',
        },
      },
    },
  },

  Hindi: {
    pageTitle: 'योजना मित्र (Yojana Mitra) — अपनी भाषा में सही सरकारी योजनाएँ खोजें',
    languageName: 'हिन्दी',
    languageShort: 'हिन्दी',
    nav: {
      home: 'होम',
      howItWorks: 'यह कैसे काम करता है',
      findMyScheme: 'मेरी योजना खोजें',
      liveMatcher: 'लाइव पात्रता जाँच',
      categories: 'योजना श्रेणियाँ',
      trustAndTransparency: 'विशेषताएँ',
      faqs: 'सामान्य प्रश्न',
      openMenuAria: 'मेनू खोलें',
      closeMenuAria: 'मेनू बंद करें',
      primaryNavAria: 'मुख्य नेविगेशन',
      mobileNavAria: 'मोबाइल नेविगेशन',
      languageSwitcherAria: 'वेबसाइट की भाषा चुनें',
    },
    hero: {
      badgeLanguages: 'मराठी · हिन्दी · English',
      badgeVoice: 'AI वॉइस असिस्टेंट',
      badgeVerified: 'सत्यापित योजना जानकारी',
      headlineTop: 'अपने हक़ की सरकारी योजनाएँ पाएँ।',
      headlineAccent: 'अपनी ही भाषा में।',
      subtitle:
        'मराठी, हिन्दी या English में सरल AI वॉइस बातचीत के ज़रिए महाराष्ट्र राज्य और केंद्र सरकार की पात्र कल्याणकारी योजनाओं की जानकारी पाएँ।',
      ctaFindSchemes: 'मेरी योजनाएँ खोजें',
      ctaSchemeCategories: 'योजना श्रेणियाँ देखें',
      statQuestionsLabel: 'सरल प्रश्न',
      statLanguagesLabel: 'समर्थित भाषाएँ',
      webglHint: '3D में देखने के लिए कर्सर घुमाएँ',
      webglCore: 'Three.js WebGL कोर',
    },
    dashboard: {
      sectionAria: '3D ग्लासमॉर्फ़िज़्म सरकारी योजना नेविगेटर डैशबोर्ड',
      voiceAccessTitle: 'वॉइस-फर्स्ट सुविधा',
      voiceAccessSub: 'मराठी, हिन्दी और English AI',
      voiceAccessDesc:
        'बिना किसी जटिल फ़ॉर्म के उम्र, व्यवसाय और ज़िले के बारे में बोलकर पूछें।',
      verifiedTitle: 'सत्यापित पात्रता',
      verifiedSub: 'महाराष्ट्र + केंद्र सरकार',
      verifiedDesc:
        'स्पष्ट नियमों के साथ उपलब्ध, अनुपलब्ध और आवश्यक दस्तावेज़ों की तुरंत सूची।',
      sampleBadge: 'नमूना',
      sidebarNavAria: 'डैशबोर्ड नेविगेशन',
      sidebarLabels: {
        Dashboard: 'डैशबोर्ड',
        'My Profile': 'मेरा प्रोफ़ाइल',
        'Find Schemes': 'योजनाएँ खोजें',
        'Maharashtra Schemes': 'महाराष्ट्र योजनाएँ',
        'Central Schemes': 'केंद्र सरकार योजनाएँ',
        'Document Checklist': 'दस्तावेज़ चेकलिस्ट',
        'Saved Schemes': 'सहेजी गई योजनाएँ',
        Settings: 'सेटिंग्स',
      },
      sampleProfilesHeading: 'नमूना नागरिक प्रोफ़ाइल',
      sampleProfileNames: {
        'Ramesh Deshmukh (Sample)': 'रमेश देशमुख (नमूना)',
        'Sunita Patil (Sample)': 'सुनीता पाटिल (नमूना)',
        'Aarav Kulkarni (Sample)': 'आरव कुलकर्णी (नमूना)',
      },
      sampleBannerSubtitle: 'नमूना जानकारी · उदाहरण डेटा और सत्यापित सरकारी नियम',
      openVoiceNavigator: 'वॉइस नेविगेटर खोलें',
      vizAriaLabel: '3D पात्रता तैयारी चक्र',
      citizenProfile: 'नागरिक प्रोफ़ाइल',
      edit: 'बदलें',
      age: 'आयु',
      yearsSuffix: 'वर्ष',
      occupation: 'व्यवसाय',
      annualIncome: 'वार्षिक आय',
      district: 'ज़िला',
      profileCompletion: 'प्रोफ़ाइल पूर्णता',
      aiVoiceAssistant: 'AI वॉइस असिस्टेंट',
      listeningStatus: 'सुन रहा है (हिन्दी)...',
      processingStatus: 'Gemini से विश्लेषण जारी...',
      voiceReadyStatus: 'वॉइस तैयार (हिन्दी)',
      speakInLangAria: 'हिन्दी में बोलें',
      stopListeningAria: 'सुनना रोकें',
      sendAria: 'संदेश भेजें',
      inputPlaceholder: 'हिन्दी या English में लिखें...',
      initialGreeting:
        'नमस्ते! मैं आपका योजना सहायक हूँ। अपनी उम्र, व्यवसाय या ज़िले के बारे में बताएं।',
      initialEnglishSummary:
        'Hello! I am your scheme navigator. Tell me your age, occupation, or district.',
      switchGreeting:
        'आपने हिन्दी चुनी है। क्या आप कृषि, शिक्षा या आवास से जुड़ी योजनाएँ देखना चाहते हैं?',
      switchEnglishSummary:
        'Hindi selected. Would you like to explore agriculture, education, or housing schemes?',
      micUnavailableMsg:
        'आपके ब्राउज़र में लाइव माइक उपलब्ध नहीं है—नीचे बॉक्स में हिन्दी या English में टाइप करें।',
      assistantUnavailableMsg: 'AI सहायक से संपर्क नहीं हो सका। कृपया पुनः प्रयास करें।',
      networkErrorMsg: 'AI सहायक से जुड़ने में नेटवर्क त्रुटि हुई। कृपया फिर कोशिश करें।',
      eligibleSchemes: 'पात्र योजनाएँ',
      matchedSuffix: 'उपयुक्त',
      viewDetails: 'विवरण देखें',
      documentChecklist: 'दस्तावेज़ चेकलिस्ट',
      availableCountTemplate: '{total} में से {ready} उपलब्ध',
      editProfileTitle: 'नागरिक प्रोफ़ाइल बदलें (केवल इस सत्र के लिए)',
      backToDashboard: 'डैशबोर्ड पर वापस जाएँ',
      maharashtraDistrict: 'महाराष्ट्र का ज़िला',
      saveSchemeAria: 'योजना सहेजें',
      removeSavedAria: 'सहेजी सूची से हटाएँ',
      noSavedSchemes:
        'अभी कोई योजना सहेजी नहीं गई है। बाद में देखने के लिए किसी योजना को बुकमार्क करें।',
      activeSchemeDocsPrefix: 'चयनित योजना के दस्तावेज़',
      settingsTitle: 'भाषा और गोपनीयता सेटिंग्स',
      settingsDesc:
        'आपकी नागरिक जानकारी केवल आपके ब्राउज़र की अस्थायी मेमोरी में रहती है और किसी सर्वर पर स्थायी रूप से सहेजी नहीं जाती।',
      preferredLanguage: 'पसंदीदा सहायक भाषा:',
    },
    howItWorks: {
      eyebrow: 'यह कैसे काम करता है',
      heading: 'तीन आसान चरणों में सही योजना की खोज',
      subtitle:
        'जटिल सरकारी परिपत्रों को एक सरल बातचीत में बदलकर आपकी पात्रता के अनुसार परिणाम पाएँ।',
      stepPrefix: 'चरण',
      steps: [
        {
          number: '01',
          title: '4–5 सरल प्रश्नों के उत्तर दें',
          description:
            'मराठी, हिन्दी या English में बोलकर या चुनकर अपनी आयु, व्यवसाय, वार्षिक आय और ज़िले की जानकारी साझा करें।',
        },
        {
          number: '02',
          title: 'AI उपयुक्त सरकारी योजनाओं का मिलान करता है',
          description:
            'Gemini आपकी प्रोफ़ाइल का महाराष्ट्र राज्य और केंद्र सरकार की सत्यापित योजनाओं के नियमों से मिलान करता है।',
        },
        {
          number: '03',
          title: 'पात्रता परिणाम और दस्तावेज़ सूची पाएँ',
          description:
            'उपयुक्त योजनाएँ, पात्रता का स्पष्ट कारण और आवेदन के लिए आवश्यक दस्तावेज़ों की व्यक्तिगत चेकलिस्ट प्राप्त करें।',
        },
      ],
    },
    categories: {
      eyebrow: 'योजना श्रेणियाँ',
      heading: '8 प्रमुख जनकल्याण क्षेत्रों को जानें',
      subtitle:
        'महाराष्ट्र राज्य और केंद्र सरकार की उपयुक्त योजनाओं को तुरंत देखने के लिए किसी भी श्रेणी को चुनें।',
      exploreCta: 'देखें →',
      names: {
        Education: 'शिक्षा (Education)',
        Agriculture: 'कृषि (Agriculture)',
        Healthcare: 'स्वास्थ्य सेवा (Healthcare)',
        'Women and Child Welfare': 'महिला एवं बाल कल्याण',
        Employment: 'रोज़गार एवं कौशल (Employment)',
        Housing: 'आवास (Housing)',
        'Financial Assistance': 'वित्तीय सहायता',
        'Social Welfare': 'सामाजिक कल्याण एवं पेंशन',
      },
      details: {
        Education: {
          description:
            'छात्रों के लिए पोस्ट-मैट्रिक छात्रवृत्ति, ट्यूशन शुल्क प्रतिपूर्ति और कौशल प्रशिक्षण स्टाइपेंड।',
          examples: 'MahaDBT Post-Matric, Rajarshi Shahu Scholarship',
        },
        Agriculture: {
          description:
            'किसान परिवारों के लिए प्रत्यक्ष आय सहायता, फसल बीमा और सिंचाई अनुदान।',
          examples: 'Namo Shetkari Nidhi, PM-KISAN, PMFBY',
        },
        Healthcare: {
          description:
            'सूचीबद्ध अस्पतालों में कैशलेस भर्ती, मातृत्व सहायता और उपचार सुरक्षा।',
          examples: 'Mahatma Phule Jan Arogya, Ayushman Bharat',
        },
        'Women and Child Welfare': {
          description:
            'महिलाओं के लिए मासिक आर्थिक सहायता, पोषण और मातृत्व सुरक्षा योजनाएँ।',
          examples: 'Mukhyamantri Majhi Ladki Bahin, PMMVY',
        },
        Employment: {
          description:
            'सवेतन इंटर्नशिप भत्ता, युवा कौशल प्रशिक्षण और स्व-रोज़गार ऋण सुविधा।',
          examples: 'Mukhyamantri Yuva Karya Prashikshan, PMEGP',
        },
        Housing: {
          description:
            'पक्के घर के निर्माण के लिए अनुदान और शहरी आवास ब्याज सब्सिडी सहायता।',
          examples: 'PM Awas Yojana (Gramin & Urban), Ramai Awas',
        },
        'Financial Assistance': {
          description:
            'बिना गारंटी सूक्ष्म ऋण, स्ट्रीट वेंडर कार्यशील पूँजी और कारीगर सहायता।',
          examples: 'PM SVANidhi, PM Vishwakarma Yojana',
        },
        'Social Welfare': {
          description:
            'वरिष्ठ नागरिकों, विधवाओं और दिव्यांगजनों के लिए मासिक सामाजिक सुरक्षा पेंशन।',
          examples: 'Sanjay Gandhi Niradhar Anudan, Shravanbal Seva',
        },
      },
    },
    checklist: {
      eyebrow: 'व्यक्तिगत दस्तावेज़ चेकलिस्ट',
      heading: 'आपकी चुनी गई योजना के लिए आवश्यक कागज़ात।',
      description:
        'Aadhaar Card, Income Certificate, Domicile Certificate और Bank Passbook की तैयारी जाँचने के लिए महाराष्ट्र या केंद्र की कोई भी योजना चुनें।',
      selectLabel: 'दस्तावेज़ सूची देखने के लिए योजना चुनें',
      readinessLabel: 'दस्तावेज़ तैयारी',
      readySuffix: 'तैयार',
      available: 'उपलब्ध (Available)',
      missing: 'उपलब्ध नहीं (Missing)',
      required: 'आवश्यक (Required)',
      clickToUpdate: 'स्थिति बदलने के लिए किसी भी दस्तावेज़ पर क्लिक करें',
      obtainAt: 'कहाँ से प्राप्त करें:',
    },
    trustAndFaq: {
      trustEyebrow: 'विश्वास और पारदर्शिता',
      trustHeading: 'आधिकारिक स्रोतों पर आधारित और शून्य डेटा संग्रहण',
      trustSubtitle:
        'प्रत्येक सुझाव के साथ स्पष्ट पात्रता नियम, सत्यापन तिथि और आधिकारिक सरकारी पोर्टल का सीधा लिंक दिया गया है।',
      pillars: [
        {
          title: 'आधिकारिक सरकारी पोर्टल लिंक',
          description:
            'हर योजना कार्ड सीधे महाराष्ट्र (.maharashtra.gov.in / .mahait.org) और केंद्र सरकार (.gov.in) के आधिकारिक पोर्टल से जुड़ा है।',
        },
        {
          title: 'पात्रता का स्पष्ट विवरण',
          description:
            'आयु सीमा, वार्षिक आय सीमा, व्यवसाय या निवास शर्तों के आधार पर जानें कि कोई योजना आपके लिए क्यों उपयुक्त है।',
        },
        {
          title: 'सत्यापन तिथि की जानकारी',
          description:
            'योजना के नियमों और आवश्यक दस्तावेज़ों की सूची पर स्पष्ट सत्यापन तिथि (नवंबर 2026) अंकित है।',
        },
        {
          title: 'गोपनीयता-प्रथम डिज़ाइन',
          description:
            'केवल आयु, व्यवसाय, आय वर्ग और ज़िले जैसी न्यूनतम जानकारी के आधार पर योजना मिलान किया जाता है।',
        },
        {
          title: 'कोई व्यक्तिगत डेटा संग्रह नहीं',
          description:
            'आपकी जानकारी केवल वर्तमान सत्र के लिए ब्राउज़र मेमोरी में रहती है और कहीं स्थायी रूप से सहेजी नहीं जाती।',
        },
      ],
      portalsTitle: 'आधिकारिक सरकारी पोर्टल',
      portalsSubtitle: 'अंतिम आवेदन केवल सत्यापित सरकारी पोर्टल पर ही जमा करें:',
      portals: [
        { label: 'MahaDBT Portal', url: 'https://mahadbt.maharashtra.gov.in/' },
        { label: 'Aaple Sarkar Maharashtra', url: 'https://aaplesarkar.mahaonline.gov.in/' },
        { label: 'PM-KISAN Portal', url: 'https://pmkisan.gov.in/' },
        { label: 'MyScheme India', url: 'https://www.myscheme.gov.in/' },
      ],
      disclaimerLabel: 'अस्वीकरण (Disclaimer):',
      disclaimerBody:
        'Yojana Mitra नागरिकों को योजनाओं को समझने और दस्तावेज़ तैयार करने में मदद करने के लिए महाराष्ट्र राज्य और केंद्र सरकार के सार्वजनिक नियमों पर आधारित जानकारी प्रदान करता है। अंतिम पात्रता जाँच और लाभ स्वीकृति का अधिकार केवल संबंधित सरकारी विभाग के पास होता है।',
      faqEyebrow: 'सामान्य प्रश्न (FAQs)',
      faqHeading: 'अक्सर पूछे जाने वाले सवाल',
      faqs: [
        {
          question: 'AI वॉइस असिस्टेंट किन भाषाओं का समर्थन करता है?',
          answer:
            'Yojana Mitra मराठी (मराठी), हिन्दी (हिन्दी) और English तीनों भाषाओं में वॉइस तथा टेक्स्ट संवाद का समर्थन करता है और पूरी वेबसाइट को आपकी चुनी हुई भाषा में दिखाता है।',
        },
        {
          question: 'क्या मुझे यहाँ खाता बनाना होगा या Aadhaar दस्तावेज़ अपलोड करने होंगे?',
          answer:
            'नहीं। आपको यहाँ कोई लॉगिन नहीं बनाना है और न ही कोई दस्तावेज़ अपलोड करना है। आधिकारिक पोर्टल या CSC केंद्र जाने से पहले आवश्यक कागज़ात जानने के लिए केवल आपके अस्थायी सत्र के उत्तरों का उपयोग होता है।',
        },
        {
          question: 'महाराष्ट्र और केंद्र की योजनाओं की जानकारी सटीक कैसे रखी जाती है?',
          answer:
            'योजना नियम सीधे आधिकारिक विभागीय परिपत्रों और पोर्टल (जैसे MahaDBT, Aaple Sarkar और PM-KISAN) से सत्यापित तिथि और सीधे लिंक के साथ तैयार किए गए हैं।',
        },
        {
          question: 'क्या Yojana Mitra पर मिलान होने से योजना की मंज़ूरी की गारंटी मिलती है?',
          answer:
            'नहीं। Yojana Mitra जानकारी खोजने और तैयारी करने का एक मार्गदर्शक उपकरण है। अंतिम पात्रता सत्यापन, दस्तावेज़ जाँच और लाभ स्वीकृति संबंधित सरकारी प्राधिकरण द्वारा ही की जाती है।',
        },
        {
          question: 'क्या मैं Yojana Mitra के माध्यम से सीधे किसी सरकारी योजना के लिए आवेदन कर सकता/सकती हूँ?',
          answer:
            'Yojana Mitra आपको उपयुक्त सरकारी योजनाएँ खोजने, पात्रता मानदंड समझने और आवश्यक दस्तावेज़ तैयार करने में मदद करता है। आवेदन जमा करने के लिए योजना के साथ दिए गए आधिकारिक आवेदन लिंक का उपयोग करें या संबंधित सरकारी विभाग से संपर्क करें। आवेदन का सत्यापन और स्वीकृति संबंधित प्राधिकरण द्वारा की जाती है।',
        },
        {
          question: 'Yojana Mitra का उपयोग करते समय मुझे कौन-सी व्यक्तिगत जानकारी साझा करनी चाहिए?',
          answer:
            'केवल अपनी योजना पात्रता जाँचने के लिए आवश्यक बुनियादी विवरण साझा करें, जैसे आयु, जिला, व्यवसाय और आय। AI चैट में कभी भी अपना OTP, पासवर्ड, पूरा आधार नंबर या बैंक खाते की जानकारी साझा न करें। यदि किसी योजना के लिए दस्तावेज़ आवश्यक हों, तो उन्हें केवल उसके सत्यापित आधिकारिक सरकारी आवेदन पोर्टल के माध्यम से ही जमा करें।',
        },
      ],
    },
    footer: {
      ctaHeadlineStart: 'आपका सरकारी लाभ बस एक ',
      ctaHeadlineAccent: 'बातचीत की दूरी पर है।',
      ctaSubtitle:
        'कुछ आसान सवालों के जवाब दें और जानें कि महाराष्ट्र व केंद्र सरकार की कौन-सी योजनाएँ आपके लिए उपलब्ध हैं।',
      ctaPrimary: 'मेरी योजना खोजें',
      ctaSecondary: 'लाइव पात्रता जाँच',
      brandTagline: 'महाराष्ट्र एवं केंद्रीय जनकल्याण योजना नेविगेटर',
      navHowItWorks: 'यह कैसे काम करता है',
      navFindScheme: 'मेरी योजना खोजें',
      navMatcher: 'लाइव पात्रता जाँच',
      navCategories: 'श्रेणियाँ',
      navFaqs: 'सामान्य प्रश्न',
    },
    modal: {
      closeAria: 'योजना विवरण बंद करें',
      governmentLevel: {
        Maharashtra: 'महाराष्ट्र सरकार',
        Central: 'केंद्र सरकार',
      },
      verifiedPrefix: 'सत्यापित:',
      primaryBenefit: 'मुख्य लाभ',
      whyQualify: 'आप पात्र क्यों हैं (पात्रता स्पष्टीकरण)',
      checklistTitle: 'व्यक्तिगत दस्तावेज़ चेकलिस्ट',
      clickToToggle: 'स्थिति बदलने के लिए क्लिक करें',
      obtainFrom: 'प्राप्ति स्थान:',
      officialPortalPrefix: 'आधिकारिक पोर्टल',
      disclaimerNote: 'अंतिम स्वीकृति संबंधित सरकारी विभाग द्वारा की जाती है।',
    },
    voiceCore: {
      idleLabel: 'तैयार · बोलने के लिए टैप करें',
      listeningLabel: 'सुन रहा है...',
      processingLabel: 'विश्लेषण जारी...',
      speakingLabel: 'बोल रहा है...',
      errorLabel: 'वॉइस इनपुट उपलब्ध नहीं · नीचे टाइप करें',
      stopListeningAria: 'सुनना रोकें',
      activateMicAria: 'वॉइस असिस्टेंट शुरू करें',
      activate3dAria: '3D AI वॉइस असिस्टेंट माइक्रोफ़ोन शुरू करें',
    },
    navigator: {
      backToHome: 'होम पर वापस जाएँ',
      navStep1: '1. AI वॉइस असिस्टेंट',
      navStep2: '2. लाइव पात्रता जाँच',
      heroBadge: 'मेरी योजना खोजें · AI वॉइस असिस्टेंट',
      heroTitleStart: 'सरकारी सहायता को ',
      heroTitleAccent: 'आपकी भाषा में बात करनी चाहिए।',
      heroSubtitle:
        'मराठी, हिन्दी या English में बोलें या लिखें ताकि Gemini आपकी ज़रूरत समझकर महाराष्ट्र और केंद्र सरकार की उपयुक्त कल्याणकारी योजनाएँ दिखा सके।',
      voiceCoreTitle: '3D AI वॉइस कोर',
      muteOutputTitle: 'बोलकर उत्तर बंद करें',
      enableOutputTitle: 'बोलकर उत्तर चालू करें',
      speakButtonLabel: 'हिन्दी में बोलें',
      stopListeningLabel: 'सुनना रोकें',
      processingLabel: 'विश्लेषण जारी...',
      stopSpeakingLabel: 'बोलना रोकें',
      statusBadges: {
        idle: 'तैयार',
        listening: 'सुन रहा है',
        processing: 'प्रक्रिया जारी',
        speaking: 'बोल रहा है',
        error: 'त्रुटि',
      },
      readyDefaultDetail: 'बोलने के लिए 3D माइक पर क्लिक करें या नीचे लिखें',
      readyForLangDetail: 'हिन्दी में बोलने या लिखने के लिए तैयार',
      listeningDetail: 'हिन्दी में सुन रहा है...',
      speakingDetail: 'हिन्दी में उत्तर सुनाया जा रहा है...',
      geminiAnalyzingDetail: 'Gemini आपकी पात्रता का विश्लेषण कर रहा है...',
      micStoppedDetail: 'माइक्रोफ़ोन बंद किया गया',
      speechUnavailableError:
        'इस ब्राउज़र में वॉइस पहचान उपलब्ध नहीं है—कृपया नीचे टाइप करें।',
      micDeniedError: 'माइक्रोफ़ोन की अनुमति नहीं मिली—नीचे अपना प्रश्न लिखें।',
      voiceCaptureError: 'आवाज़ रिकॉर्ड नहीं हो सकी—कृपया फिर कोशिश करें या नीचे लिखें।',
      micStartError: 'माइक्रोफ़ोन शुरू नहीं हो सका—नीचे अपना प्रश्न लिखें।',
      geminiConnectError: 'Gemini सहायक से संपर्क नहीं हो सका।',
      networkError: 'AI सहायक से जुड़ने में नेटवर्क त्रुटि हुई।',
      activeLanguagesPrefix: 'सक्रिय वॉइस एवं AI भाषाएँ:',
      activeLanguageList: 'मराठी, हिन्दी और English।',
      convTitle: 'संवादात्मक योजना मार्गदर्शन (हिन्दी)',
      convSubtitle:
        'अपनी आयु, ज़िला, व्यवसाय या आय बताएं—Gemini नीचे उपयुक्त योजनाओं को अपने आप अपडेट कर देगा।',
      jumpToMatcher: 'पात्रता सूची पर जाएँ',
      citizenLabel: 'नागरिक (हिन्दी)',
      assistantLabel: 'Yojana Mitra Gemini AI',
      inputPlaceholder: 'अपना सवाल यहाँ टाइप करें (जैसे उम्र, ज़िला, आय)...',
      sendAria: 'AI सहायक को संदेश भेजें',
      matcherEyebrow: 'लाइव पात्रता जाँच',
      matcherHeading: 'महाराष्ट्र एवं केंद्र सरकार की उपयुक्त योजनाएँ',
      matcherSubtitle:
        'पात्र योजनाओं को तुरंत अपडेट करने के लिए नीचे 4–5 विवरण बदलें या ऊपर AI सहायक से बोलें।',
      voiceAssistantBtn: 'वॉइस असिस्टेंट',
      ageLabel: 'आयु',
      occupationLabel: 'व्यवसाय',
      incomeLabel: 'वार्षिक आय (₹)',
      districtLabel: 'ज़िला',
      genderLabel: 'लिंग',
      allCategories: 'सभी श्रेणियाँ',
      viewDetails: 'विवरण देखें',
      checkDocuments: 'दस्तावेज़ देखें',
      sourceLabel: 'स्रोत',
      emptyTitle: 'इस फ़िल्टर के अनुसार कोई योजना नहीं मिली।',
      emptySubtitle:
        'कृपया श्रेणी रीसेट करें या ऊपर आय व व्यवसाय में बदलाव करके देखें।',
      resetFiltersTemplate: 'फ़िल्टर रीसेट करें ({count} योजनाएँ)',
    },
    domain: {
      levels: {
        All: 'सभी',
        Maharashtra: 'महाराष्ट्र',
        Central: 'केंद्र',
      },
      matchStatuses: {
        Eligible: 'पात्र (Eligible)',
        'Possibly Eligible': 'संभावित पात्र (Possibly Eligible)',
        'Not Eligible': 'अपात्र (Not Eligible)',
        'Likely Eligible': 'संभावित पात्र',
      },
      documentStatuses: {
        Available: 'उपलब्ध',
        Missing: 'उपलब्ध नहीं',
        Required: 'आवश्यक',
      },
      occupations: {
        Farmer: 'किसान (Farmer)',
        Student: 'विद्यार्थी (Student)',
        'Self-Employed': 'स्व-रोज़गार (Self-Employed)',
        'Job Seeker': 'नौकरी की तलाश (Job Seeker)',
        'Senior Citizen': 'वरिष्ठ नागरिक (Senior Citizen)',
        'Daily Wage': 'दैनिक मज़दूर (Daily Wage)',
        'Woman Entrepreneur': 'महिला उद्यमी (Woman Entrepreneur)',
        'Daily Wage Worker': 'दैनिक मज़दूर (Daily Wage Worker)',
        'Construction Worker': 'निर्माण श्रमिक (Construction Worker)',
        'Small Business Owner': 'लघु व्यवसायी (Small Business Owner)',
        'Rural Household': 'ग्रामीण परिवार (Rural Household)',
        'Person with Disability': 'दिव्यांग व्यक्ति (Person with Disability)',
      },
      genders: {
        Male: 'पुरुष (Male)',
        Female: 'महिला (Female)',
        Other: 'अन्य (Other)',
      },
      districts: {
        Pune: 'पुणे (Pune)',
        Mumbai: 'मुंबई (Mumbai)',
        Nagpur: 'नागपुर (Nagpur)',
        Nashik: 'नाशिक (Nashik)',
        'Chhatrapati Sambhajinagar': 'छत्रपति संभाजीनगर',
        Kolhapur: 'कोल्हापुर (Kolhapur)',
        Solapur: 'सोलापुर (Solapur)',
        Thane: 'ठाणे (Thane)',
        Satara: 'सातारा (Satara)',
        Amravati: 'अमरावती (Amravati)',
        Jalgaon: 'जलगांव (Jalgaon)',
        Ahilyanagar: 'अहिल्यानगर (Ahilyanagar)',
      },
      schemes: {
        'namo-shetkari': {
          displayName: 'नमो शेतकरी महासम्मान निधि योजना (Namo Shetkari Mahasanman Nidhi)',
          benefit: '₹6,000 / वर्ष प्रत्यक्ष बैंक लाभ (3 किस्तों में)',
          summary:
            'महाराष्ट्र के भूमिधारक किसान परिवारों को PM-KISAN के अतिरिक्त वार्षिक ₹6,000 की आर्थिक सहायता प्रदान करती है।',
          eligibilityExplanation:
            'PM-KISAN के तहत सक्रिय रूप से पंजीकृत महाराष्ट्र निवासी किसान जिनके पास वैध कृषि भूमि अभिलेख (7/12 Extract) है।',
          verifiedDate: 'नवंबर 2026',
          portalLabel: 'MahaIT NSMNY Portal',
        },
        'pm-kisan': {
          displayName: 'पीएम-किसान सम्मान निधि (PM-KISAN Samman Nidhi)',
          benefit: '₹6,000 / वर्ष (₹2,000 की 3 समान किस्तों में)',
          summary:
            'छोटे और सीमांत भूमिधारक किसान परिवारों को खेती की लागत पूरी करने के लिए केंद्रीय प्रत्यक्ष आय सहायता योजना।',
          eligibilityExplanation:
            'भारत भर के वे भूमिधारक किसान परिवार पात्र हैं जो संस्थागत भूमिधारक या आयकरदाता नहीं हैं।',
          verifiedDate: 'नवंबर 2026',
          portalLabel: 'pmkisan.gov.in',
        },
        mjpjay: {
          displayName: 'महात्मा ज्योतिराव फुले जन आरोग्य योजना (MJPJAY)',
          benefit: 'प्रति परिवार ₹5,00,000 प्रति वर्ष तक कैशलेस अस्पताल उपचार',
          summary:
            'महाराष्ट्र के सूचीबद्ध सरकारी और निजी अस्पतालों में गंभीर बीमारियों के लिए कैशलेस चिकित्सा सुविधा।',
          eligibilityExplanation:
            'Ayushman Bharat PM-JAY के साथ एकीकृत, Ration Card या Domicile प्रमाण रखने वाले महाराष्ट्र के परिवारों के लिए लागू।',
          verifiedDate: 'नवंबर 2026',
          portalLabel: 'jeevandayee.gov.in',
        },
        'ladki-bahin': {
          displayName: 'मुख्यमंत्री माझी लाड़की बहिन योजना (Mukhyamantri Majhi Ladki Bahin)',
          benefit: 'पात्र महिलाओं को ₹1,500 / माह प्रत्यक्ष बैंक हस्तांतरण',
          summary:
            '₹2.5 लाख तक की वार्षिक पारिवारिक आय वाले परिवारों की 21–65 वर्ष की महाराष्ट्र की महिलाओं को मासिक आर्थिक सहायता।',
          eligibilityExplanation:
            '21–65 वर्ष की महाराष्ट्र निवासी महिलाएँ जिनकी वार्षिक पारिवारिक आय ₹2,50,000 या उससे कम है।',
          verifiedDate: 'नवंबर 2026',
          portalLabel: 'ladakibahin.maharashtra.gov.in',
        },
        'mahadbt-rajarshi': {
          displayName: 'राजर्षि छत्रपति शाहू महाराज शिक्षण शुल्क छात्रवृत्ति (MahaDBT)',
          benefit: '50% से 100% ट्यूशन और परीक्षा शुल्क की प्रतिपूर्ति',
          summary:
            'MahaDBT पोर्टल के माध्यम से उच्च एवं व्यावसायिक पाठ्यक्रमों में प्रवेशित महाराष्ट्र के छात्रों के लिए शुल्क छात्रवृत्ति।',
          eligibilityExplanation:
            'CAP राउंड से प्रवेश पाने वाले महाराष्ट्र निवासी छात्र जिनकी पारिवारिक वार्षिक आय ₹8,00,000 तक है।',
          verifiedDate: 'नवंबर 2026',
          portalLabel: 'MahaDBT Portal',
        },
        'yuva-karya-prashikshan': {
          displayName: 'मुख्यमंत्री युवा कार्य प्रशिक्षण योजना (Yuva Karya Prashikshan)',
          benefit: '6 महीने के लिए ₹6,000 से ₹10,000 / माह सवेतन इंटर्नशिप भत्ता',
          summary:
            'महाराष्ट्र के 18–35 वर्ष के युवाओं को उद्योग और सरकारी कार्यालयों में कार्य अनुभव व इंटर्नशिप से जोड़ती है।',
          eligibilityExplanation:
            '12वीं पास, ITI, डिप्लोमा, स्नातक या स्नातकोत्तर योग्यता वाले 18–35 वर्ष के महाराष्ट्र के युवा पात्र हैं।',
          verifiedDate: 'नवंबर 2026',
          portalLabel: 'Mahaswayam Portal',
        },
        'pm-awas-yojana': {
          displayName: 'प्रधानमंत्री आवास योजना (PMAY-G & PMAY-U)',
          benefit: '₹1,20,000–₹2,50,000 आवास सहायता या ब्याज सब्सिडी',
          summary:
            'बेघर या कच्चे मकान वाले पात्र परिवारों को पक्का घर बनाने या खरीदने के लिए वित्तीय सहायता।',
          eligibilityExplanation:
            'EWS/LIG आय मानदंड पूरा करने वाले वे परिवार जिनके पास भारत में कहीं भी पक्का मकान नहीं है।',
          verifiedDate: 'नवंबर 2026',
          portalLabel: 'pmaymis.gov.in',
        },
        'pm-vishwakarma': {
          displayName: 'पीएम विश्वकर्मा योजना (PM Vishwakarma Yojana)',
          benefit: '₹15,000 टूलकिट अनुदान + 5% ब्याज पर ₹3,00,000 तक बिना गारंटी ऋण',
          summary:
            'पारंपरिक कारीगरों (बढ़ई, दर्जी, कुम्हार, सुनार, मोची आदि) को प्रशिक्षण, टूलकिट और सस्ता ऋण प्रदान करती है।',
          eligibilityExplanation:
            '18 मान्यता प्राप्त पारंपरिक व्यवसायों में कार्यरत 18 वर्ष से अधिक आयु के स्व-रोज़गार कारीगरों के लिए।',
          verifiedDate: 'नवंबर 2026',
          portalLabel: 'pmvishwakarma.gov.in',
        },
        'sanjay-gandhi-niradhar': {
          displayName: 'संजय गांधी निराधार अनुदान योजना (Sanjay Gandhi Niradhar Anudan)',
          benefit: '₹1,500 / माह सामाजिक सुरक्षा पेंशन',
          summary:
            'महाराष्ट्र में निराधार व्यक्तियों, विधवाओं, अनाथों और गंभीर दिव्यांग नागरिकों के लिए मासिक आर्थिक सहायता।',
          eligibilityExplanation:
            'कम से कम 15 वर्षों से महाराष्ट्र निवासी पात्र नागरिक जिनकी पारिवारिक आय निर्धारित सीमा (₹21,000 / प्राथमिकता श्रेणी) के भीतर हो।',
          verifiedDate: 'नवंबर 2026',
          portalLabel: 'Aaple Sarkar Portal',
        },
      },
      documents: {
        aadhaar: {
          name: 'आधार कार्ड (Aadhaar Card)',
          whereToGet: 'UIDAI / MyAadhaar Portal',
          note: 'मोबाइल नंबर और बैंक खाते (DBT सीडिंग) से लिंक होना आवश्यक है।',
        },
        'bank-passbook': {
          name: 'बैंक पासबुक (Bank Passbook)',
          whereToGet: 'आपकी बैंक शाखा',
          note: 'NPCI Aadhaar सीडिंग वाला सक्रिय बचत बैंक खाता।',
        },
        '7-12-extract': {
          name: '7/12 व 8A भूमि उतारा (7/12 & 8A Extract)',
          whereToGet: 'Mahabhulekh / Aaple Sarkar Kendra',
          note: 'कृषि भूमि स्वामित्व दर्शाने वाला डिजिटल हस्ताक्षरित सातबारा उतारा।',
        },
        'pmkisan-reg': {
          name: 'PM-KISAN पंजीकरण आईडी (PM-KISAN Registration ID)',
          whereToGet: 'pmkisan.gov.in / CSC Center',
          note: 'e-KYC पूर्ण किया हुआ सत्यापित किसान लाभार्थी आईडी।',
        },
        'ration-card': {
          name: 'राशन कार्ड (Ration Card - पीला / केसरिया / सफेद)',
          whereToGet: 'खाद्य एवं नागरिक आपूर्ति विभाग / Aaple Sarkar',
          note: 'कल्याण और स्वास्थ्य सुरक्षा योजनाओं के लिए परिवार इकाई की पुष्टि करता है।',
        },
        domicile: {
          name: 'निवास प्रमाण पत्र (Domicile Certificate)',
          whereToGet: 'Aaple Sarkar Kendra / तहसील कार्यालय',
          note: 'महाराष्ट्र राज्य में निवास (आवश्यक होने पर 15 वर्ष) का प्रमाण।',
        },
        'income-cert': {
          name: 'आय प्रमाण पत्र (Income Certificate)',
          whereToGet: 'तहसीलदार / Aaple Sarkar Kendra',
          note: 'राजस्व विभाग द्वारा जारी आधिकारिक वार्षिक पारिवारिक आय प्रमाण पत्र।',
        },
        bonafide: {
          name: 'कॉलेज बोनाफाइड एवं शुल्क रसीद (College Bonafide & Fee Receipt)',
          whereToGet: 'कॉलेज / विश्वविद्यालय प्रशासन कार्यालय',
          note: 'वर्तमान शैक्षणिक वर्ष के प्रवेश और CAP आवंटन का प्रमाण।',
        },
        'edu-cert': {
          name: 'शैक्षणिक योग्यता प्रमाण पत्र (Educational Certificate)',
          whereToGet: 'स्कूल / कॉलेज / बोर्ड',
          note: '12वीं / ITI / डिप्लोमा / डिग्री की अंकतालिका।',
        },
        'no-pucca-affidavit': {
          name: 'स्व-घोषणा पत्र - पक्का मकान न होने का (Self-Declaration)',
          whereToGet: 'ग्राम पंचायत / नगर निकाय वार्ड कार्यालय',
          note: 'यह पुष्टि करता है कि परिवार के पास पहले से कोई पक्का मकान नहीं है।',
        },
      },
    },
  },

  Marathi: {
    pageTitle: 'योजना मित्र (Yojana Mitra) — तुमच्या हक्काच्या सरकारी योजना तुमच्या भाषेत शोधा',
    languageName: 'मराठी',
    languageShort: 'मराठी',
    nav: {
      home: 'मुख्यपृष्ठ',
      howItWorks: 'हे कसे कार्य करते',
      findMyScheme: 'माझी योजना शोधा',
      liveMatcher: 'थेट पात्रता तपासणी',
      categories: 'योजना विभाग',
      trustAndTransparency: 'वैशिष्ट्ये',
      faqs: 'नेहमीचे प्रश्न',
      openMenuAria: 'मेनू उघडा',
      closeMenuAria: 'मेनू बंद करा',
      primaryNavAria: 'मुख्य नेव्हिगेशन',
      mobileNavAria: 'मोबाईल नेव्हिगेशन',
      languageSwitcherAria: 'वेबसाइटची भाषा निवडा',
    },
    hero: {
      badgeLanguages: 'मराठी · हिन्दी · English',
      badgeVoice: 'AI व्हॉइस असिस्टंट',
      badgeVerified: 'सत्यापित योजना माहिती',
      headlineTop: 'तुमच्या हक्काच्या सरकारी योजना शोधा.',
      headlineAccent: 'तुमच्याच भाषेत.',
      subtitle:
        'मराठी, हिन्दी किंवा English मधील सोप्या AI व्हॉइस संवादाद्वारे महाराष्ट्र राज्य आणि केंद्र सरकारच्या पात्र कल्याणकारी योजनांची माहिती मिळवा.',
      ctaFindSchemes: 'माझ्या योजना शोधा',
      ctaSchemeCategories: 'योजना विभाग पहा',
      statQuestionsLabel: 'सोपे प्रश्न',
      statLanguagesLabel: 'समर्थित भाषा',
      webglHint: '3D मध्ये पाहण्यासाठी कर्सर फिरवा',
      webglCore: 'Three.js WebGL कोअर',
    },
    dashboard: {
      sectionAria: '3D ग्लासमॉर्फिझम सरकारी योजना नेव्हिगेटर डॅशबोर्ड',
      voiceAccessTitle: 'व्हॉइस-फर्स्ट सुविधा',
      voiceAccessSub: 'मराठी, हिन्दी आणि English AI',
      voiceAccessDesc:
        'कोणत्याही किचकट फॉर्मशिवाय वय, व्यवसाय आणि जिल्ह्याबद्दल बोलून विचारा.',
      verifiedTitle: 'सत्यापित पात्रता',
      verifiedSub: 'महाराष्ट्र + केंद्र सरकार',
      verifiedDesc:
        'स्पष्ट नियमांसह उपलब्ध, गहाळ आणि आवश्यक कागदपत्रांची झटपट यादी.',
      sampleBadge: 'नमुना',
      sidebarNavAria: 'डॅशबोर्ड नेव्हिगेशन',
      sidebarLabels: {
        Dashboard: 'डॅशबोर्ड',
        'My Profile': 'माझी प्रोफाइल',
        'Find Schemes': 'योजना शोधा',
        'Maharashtra Schemes': 'महाराष्ट्र योजना',
        'Central Schemes': 'केंद्र सरकार योजना',
        'Document Checklist': 'कागदपत्र यादी',
        'Saved Schemes': 'जतन केलेल्या योजना',
        Settings: 'सेटिंग्ज',
      },
      sampleProfilesHeading: 'नमुना नागरिक प्रोफाइल',
      sampleProfileNames: {
        'Ramesh Deshmukh (Sample)': 'रमेश देशमुख (नमुना)',
        'Sunita Patil (Sample)': 'सुनीता पाटील (नमुना)',
        'Aarav Kulkarni (Sample)': 'आरव कुलकर्णी (नमुना)',
      },
      sampleBannerSubtitle: 'नमुना माहिती · उदाहरण डेटा आणि सत्यापित शासकीय नियम',
      openVoiceNavigator: 'व्हॉइस नेव्हिगेटर उघडा',
      vizAriaLabel: '3D पात्रता तयारी रिंग',
      citizenProfile: 'नागरिक प्रोफाइल',
      edit: 'बदला',
      age: 'वय',
      yearsSuffix: 'वर्षे',
      occupation: 'व्यवसाय',
      annualIncome: 'वार्षिक उत्पन्न',
      district: 'जिल्हा',
      profileCompletion: 'प्रोफाइल पूर्णता',
      aiVoiceAssistant: 'AI व्हॉइस असिस्टंट',
      listeningStatus: 'ऐकत आहे (मराठी)...',
      processingStatus: 'Gemini द्वारे तपासणी सुरू...',
      voiceReadyStatus: 'व्हॉइस तयार (मराठी)',
      speakInLangAria: 'मराठीत बोला',
      stopListeningAria: 'ऐकणे थांबवा',
      sendAria: 'संदेश पाठवा',
      inputPlaceholder: 'मराठी किंवा English मध्ये टाइप करा...',
      initialGreeting:
        'नमस्कार! मी तुमचा योजना मदतनीस आहे. तुमचे वय, व्यवसाय किंवा जिल्ह्याबद्दल सांगा.',
      initialEnglishSummary:
        'Hello! I am your scheme navigator. Tell me your age, occupation, or district.',
      switchGreeting:
        'तुम्ही मराठी निवडली आहे. तुम्हाला शेती, शिक्षण किंवा घरासाठी योजना हवी आहे का?',
      switchEnglishSummary:
        'Marathi selected. Would you like schemes for agriculture, education, or housing?',
      micUnavailableMsg:
        'तुमच्या ब्राउझरमध्ये थेट माइक उपलब्ध नाही—खालील बॉक्समध्ये मराठी किंवा English मध्ये टाइप करा.',
      assistantUnavailableMsg: 'AI मदतनीसाशी संपर्क होऊ शकला नाही. कृपया पुन्हा प्रयत्न करा.',
      networkErrorMsg: 'AI मदतनीसाशी जोडताना नेटवर्क त्रुटी आली. कृपया पुन्हा प्रयत्न करा.',
      eligibleSchemes: 'पात्र योजना',
      matchedSuffix: 'जुळणाऱ्या',
      viewDetails: 'तपशील पहा',
      documentChecklist: 'कागदपत्र यादी',
      availableCountTemplate: '{total} पैकी {ready} उपलब्ध',
      editProfileTitle: 'नागरिक प्रोफाइल बदला (फक्त या सत्रासाठी)',
      backToDashboard: 'डॅशबोर्डवर परत जा',
      maharashtraDistrict: 'महाराष्ट्रातील जिल्हा',
      saveSchemeAria: 'योजना जतन करा',
      removeSavedAria: 'जतन सूचीतून काढा',
      noSavedSchemes:
        'अद्याप कोणतीही योजना जतन केलेली नाही. नंतर पाहण्यासाठी योजना बुकमार्क करा.',
      activeSchemeDocsPrefix: 'निवडलेल्या योजनेची कागदपत्रे',
      settingsTitle: 'भाषा आणि गोपनीयता प्राधान्ये',
      settingsDesc:
        'तुमची नागरिक माहिती फक्त ब्राउझर मेमरीमध्ये राहते आणि कोणत्याही सर्व्हरवर कायमस्वरूपी जतन केली जात नाही.',
      preferredLanguage: 'पसंतीची सहाय्यक भाषा:',
    },
    howItWorks: {
      eyebrow: 'हे कसे कार्य करते',
      heading: 'तीन सोप्या टप्प्यांत अचूक योजना मार्गदर्शन',
      subtitle:
        'किचकट सरकारी परिपत्रके सोप्या संवादात रूपांतरित करून तुमच्या पात्रतेनुसार वैयक्तिक माहिती मिळवा.',
      stepPrefix: 'टप्पा',
      steps: [
        {
          number: '01',
          title: '४–५ सोप्या प्रश्नांची उत्तरे द्या',
          description:
            'मराठी, हिन्दी किंवा English मध्ये बोलून किंवा निवडून तुमचे वय, व्यवसाय, वार्षिक उत्पन्न आणि जिल्हा सांगा.',
        },
        {
          number: '02',
          title: 'AI योग्य सरकारी योजनांची जुळवणी करते',
          description:
            'Gemini तुमच्या प्रोफाइलची महाराष्ट्र राज्य आणि केंद्र सरकारच्या सत्यापित योजनांच्या नियमांशी पडताळणी करते.',
        },
        {
          number: '03',
          title: 'पात्रता निकाल आणि कागदपत्र यादी मिळवा',
          description:
            'पात्र योजना, पात्रतेचे स्पष्ट कारण आणि अर्जासाठी लागणाऱ्या कागदपत्रांची वैयक्तिक चेकलिस्ट मिळवा.',
        },
      ],
    },
    categories: {
      eyebrow: 'योजना विभाग',
      heading: '८ प्रमुख कल्याणकारी क्षेत्रे पहा',
      subtitle:
        'महाराष्ट्र राज्य आणि केंद्र सरकारच्या पात्र योजना थेट पाहण्यासाठी कोणताही विभाग निवडा.',
      exploreCta: 'पहा →',
      names: {
        Education: 'शिक्षण (Education)',
        Agriculture: 'शेती व कृषी (Agriculture)',
        Healthcare: 'आरोग्य सेवा (Healthcare)',
        'Women and Child Welfare': 'महिला व बाल कल्याण',
        Employment: 'रोजगार व कौशल्य (Employment)',
        Housing: 'घरकुल व आवास (Housing)',
        'Financial Assistance': 'आर्थिक सहाय्य',
        'Social Welfare': 'सामाजिक कल्याण व पेन्शन',
      },
      details: {
        Education: {
          description:
            'विद्यार्थ्यांसाठी पोस्ट-मॅट्रिक शिष्यवृत्ती, शिक्षण शुल्क प्रतिपूर्ती आणि कौशल्य प्रशिक्षण विद्यावेतन.',
          examples: 'MahaDBT Post-Matric, Rajarshi Shahu Scholarship',
        },
        Agriculture: {
          description:
            'शेतकरी कुटुंबांसाठी थेट आर्थिक मदत, पीक विमा आणि सिंचन अनुदान.',
          examples: 'Namo Shetkari Nidhi, PM-KISAN, PMFBY',
        },
        Healthcare: {
          description:
            'नोंदणीकृत रुग्णालयांमध्ये मोफत उपचार, मातृत्व सहाय्य आणि आरोग्य विमा कवच.',
          examples: 'Mahatma Phule Jan Arogya, Ayushman Bharat',
        },
        'Women and Child Welfare': {
          description:
            'महिलांसाठी मासिक आर्थिक मदत, पोषण आहार आणि मातृत्व सुरक्षा कार्यक्रम.',
          examples: 'Mukhyamantri Majhi Ladki Bahin, PMMVY',
        },
        Employment: {
          description:
            'सवेतन कार्य प्रशिक्षण विद्यावेतन, युवा कौशल्य विकास आणि स्वयंरोजगार कर्ज सहाय्य.',
          examples: 'Mukhyamantri Yuva Karya Prashikshan, PMEGP',
        },
        Housing: {
          description:
            'पक्क्या घराच्या बांधकामासाठी अनुदान आणि शहरी गृहनिर्माण व्याज सवलत.',
          examples: 'PM Awas Yojana (Gramin & Urban), Ramai Awas',
        },
        'Financial Assistance': {
          description:
            'तारणमुक्त सूक्ष्म कर्ज, पथविक्रेता भांडवल आणि पारंपरिक कारागिरांसाठी अर्थसहाय्य.',
          examples: 'PM SVANidhi, PM Vishwakarma Yojana',
        },
        'Social Welfare': {
          description:
            'ज्येष्ठ नागरिक, विधवा आणि दिव्यांग व्यक्तींसाठी मासिक सामाजिक सुरक्षा पेन्शन.',
          examples: 'Sanjay Gandhi Niradhar Anudan, Shravanbal Seva',
        },
      },
    },
    checklist: {
      eyebrow: 'वैयक्तिक कागदपत्र यादी',
      heading: 'तुमच्या निवडलेल्या योजनेसाठी लागणारी अचूक कागदपत्रे.',
      description:
        'Aadhaar Card, Income Certificate, Domicile Certificate आणि Bank Passbook ची तयारी तपासण्यासाठी महाराष्ट्र किंवा केंद्राची कोणतीही योजना निवडा.',
      selectLabel: 'कागदपत्र यादी पाहण्यासाठी योजना निवडा',
      readinessLabel: 'कागदपत्र तयारी',
      readySuffix: 'तयार',
      available: 'उपलब्ध (Available)',
      missing: 'गहाळ / नाही (Missing)',
      required: 'आवश्यक (Required)',
      clickToUpdate: 'स्थिती बदलण्यासाठी कोणत्याही कागदपत्रावर क्लिक करा',
      obtainAt: 'कुठून मिळवावे:',
    },
    trustAndFaq: {
      trustEyebrow: 'विश्वास आणि पारदर्शकता',
      trustHeading: 'अधिकृत शासकीय स्रोतांवर आधारित व शून्य डेटा संकलन',
      trustSubtitle:
        'प्रत्येक शिफारसीसोबत स्पष्ट पात्रता निकष, पडताळणी दिनांक आणि अधिकृत पोर्टलच्या थेट लिंक्स दिल्या आहेत.',
      pillars: [
        {
          title: 'अधिकृत सरकारी पोर्टल लिंक्स',
          description:
            'प्रत्येक योजना कार्ड थेट महाराष्ट्र (.maharashtra.gov.in / .mahait.org) आणि केंद्र सरकारच्या (.gov.in) अधिकृत पोर्टलशी जोडलेले आहे.',
        },
        {
          title: 'पात्रतेचे स्पष्ट स्पष्टीकरण',
          description:
            'वय मर्यादा, वार्षिक उत्पन्न, व्यवसाय किंवा रहिवासी निकषांवरून योजना का लागू होते ते सोप्या भाषेत समजून घ्या.',
        },
        {
          title: 'स्रोत पडताळणी दिनांक',
          description:
            'नियम आणि आवश्यक कागदपत्रांच्या यादीवर स्पष्ट पडताळणी दिनांक (नोव्हेंबर २०२६) दर्शवलेला आहे.',
        },
        {
          title: 'गोपनीयता-प्रथम दृष्टिकोन',
          description:
            'नागरिकांच्या सन्मानाचा विचार करून केवळ वय, व्यवसाय, उत्पन्न गट आणि जिल्हा इतकीच किमान माहिती वापरली जाते.',
        },
        {
          title: 'कोणताही वैयक्तिक डेटा साठवला जात नाही',
          description:
            'तुमची माहिती फक्त सध्याच्या सत्रापुरती ब्राउझर मेमरीमध्ये राहते आणि कुठेही कायमस्वरूपी जतन केली जात नाही.',
        },
      ],
      portalsTitle: 'अधिकृत सरकारी पोर्टल',
      portalsSubtitle: 'अंतिम योजना अर्ज फक्त सत्यापित सरकारी पोर्टलवरच सादर करा:',
      portals: [
        { label: 'MahaDBT Portal', url: 'https://mahadbt.maharashtra.gov.in/' },
        { label: 'Aaple Sarkar Maharashtra', url: 'https://aaplesarkar.mahaonline.gov.in/' },
        { label: 'PM-KISAN Portal', url: 'https://pmkisan.gov.in/' },
        { label: 'MyScheme India', url: 'https://www.myscheme.gov.in/' },
      ],
      disclaimerLabel: 'अस्वीकरण (Disclaimer):',
      disclaimerBody:
        'Yojana Mitra नागरिकांना योजना समजून घेण्यासाठी आणि कागदपत्रांची तयारी करण्यासाठी महाराष्ट्र राज्य व केंद्र सरकारच्या उपलब्ध नियमांवर आधारित माहितीपूर्ण मार्गदर्शन देते. अंतिम पात्रता पडताळणी आणि लाभाची मंजुरी केवळ संबंधित सरकारी विभागामार्फतच केली जाते.',
      faqEyebrow: 'नेहमीचे प्रश्न (FAQs)',
      faqHeading: 'सर्वसाधारण शंका आणि उत्तरे',
      faqs: [
        {
          question: 'AI व्हॉइस असिस्टंट कोणत्या भाषांना समर्थन देतो?',
          answer:
            'Yojana Mitra मराठी (मराठी), हिन्दी (हिन्दी) आणि English या तिन्ही भाषांमध्ये व्हॉइस व मजकूर संवादास समर्थन देते आणि संपूर्ण वेबसाइट तुमच्या निवडलेल्या भाषेत बदलते.',
        },
        {
          question: 'मला येथे खाते तयार करावे लागेल किंवा Aadhaar कागदपत्रे अपलोड करावी लागतील का?',
          answer:
            'नाही. तुम्हाला कोणतेही लॉगिन तयार करायचे नाही किंवा कागदपत्रे अपलोड करायची नाहीत. अधिकृत पोर्टल किंवा CSC केंद्रात जाण्यापूर्वी लागणारी कागदपत्रे समजून घेण्यासाठी फक्त तुमच्या तात्पुरत्या उत्तरांचा वापर केला जातो.',
        },
        {
          question: 'महाराष्ट्र आणि केंद्र सरकारच्या योजनांची माहिती अचूक कशी ठेवली जाते?',
          answer:
            'योजनांचे नियम थेट अधिकृत शासकीय शासन निर्णय आणि पोर्टल्सवरून (जसे की MahaDBT, Aaple Sarkar आणि PM-KISAN) पडताळणी दिनांक व थेट लिंक्ससह तयार केले आहेत.',
        },
        {
          question: 'Yojana Mitra वर पात्रता जुळल्यास योजना मंजुरीची खात्री मिळते का?',
          answer:
            'नाही. Yojana Mitra हे माहिती शोधण्याचे व तयारी करण्याचे मार्गदर्शक साधन आहे. अंतिम पात्रता पडताळणी, कागदपत्रांची तपासणी आणि लाभाची मंजुरी केवळ संबंधित सरकारी प्राधिकरणाकडूनच केली जाते.',
        },
        {
          question: 'मी Yojana Mitra द्वारे थेट सरकारी योजनेसाठी अर्ज करू शकतो का?',
          answer:
            'Yojana Mitra तुम्हाला योग्य सरकारी योजना शोधण्यासाठी, पात्रतेचे निकष समजून घेण्यासाठी आणि आवश्यक कागदपत्रे तयार करण्यासाठी मदत करते. अर्ज सादर करण्यासाठी योजनेसाठी दिलेल्या अधिकृत अर्ज लिंकचा वापर करा किंवा संबंधित शासकीय विभागाशी संपर्क साधा. अर्जाची पडताळणी आणि मंजुरी संबंधित प्राधिकरणाकडून केली जाते.',
        },
        {
          question: 'Yojana Mitra वापरताना मी कोणती वैयक्तिक माहिती शेअर करावी?',
          answer:
            'तुमची योजना पात्रता तपासण्यासाठी आवश्यक असलेली फक्त मूलभूत माहिती द्या, जसे की वय, जिल्हा, व्यवसाय आणि उत्पन्न. AI चॅटमध्ये तुमचा OTP, पासवर्ड, पूर्ण आधार क्रमांक किंवा बँक खात्याची माहिती कधीही शेअर करू नका. एखाद्या योजनेसाठी कागदपत्रे आवश्यक असल्यास, ती केवळ तिच्या पडताळलेल्या अधिकृत सरकारी अर्ज पोर्टलवरूनच सादर करा.',
        },
      ],
    },
    footer: {
      ctaHeadlineStart: 'तुमचा शासकीय लाभ फक्त एका ',
      ctaHeadlineAccent: 'संवादाच्या अंतरावर आहे.',
      ctaSubtitle:
        'काही सोप्या प्रश्नांची उत्तरे द्या आणि महाराष्ट्र व केंद्र सरकारच्या कोणत्या योजना तुमच्यासाठी उपलब्ध आहेत ते जाणून घ्या.',
      ctaPrimary: 'माझी योजना शोधा',
      ctaSecondary: 'थेट पात्रता तपासणी',
      brandTagline: 'महाराष्ट्र आणि केंद्रीय कल्याणकारी योजना नेव्हिगेटर',
      navHowItWorks: 'हे कसे कार्य करते',
      navFindScheme: 'माझी योजना शोधा',
      navMatcher: 'थेट पात्रता तपासणी',
      navCategories: 'योजना विभाग',
      navFaqs: 'नेहमीचे प्रश्न',
    },
    modal: {
      closeAria: 'योजनेचा तपशील बंद करा',
      governmentLevel: {
        Maharashtra: 'महाराष्ट्र शासन',
        Central: 'केंद्र सरकार',
      },
      verifiedPrefix: 'पडताळणी:',
      primaryBenefit: 'मुख्य लाभ',
      whyQualify: 'तुम्ही पात्र का आहात (पात्रता स्पष्टीकरण)',
      checklistTitle: 'वैयक्तिक कागदपत्र यादी',
      clickToToggle: 'स्थिती बदलण्यासाठी क्लिक करा',
      obtainFrom: 'कुठून मिळवावे:',
      officialPortalPrefix: 'अधिकृत पोर्टल',
      disclaimerNote: 'अंतिम मंजुरी संबंधित शासकीय विभागामार्फत दिली जाते.',
    },
    voiceCore: {
      idleLabel: 'तयार · बोलण्यासाठी टॅप करा',
      listeningLabel: 'ऐकत आहे...',
      processingLabel: 'तपासणी सुरू...',
      speakingLabel: 'बोलत आहे...',
      errorLabel: 'व्हॉइस इनपुट उपलब्ध नाही · खाली टाइप करा',
      stopListeningAria: 'ऐकणे थांबवा',
      activateMicAria: 'व्हॉइस असिस्टंट सुरू करा',
      activate3dAria: '3D AI व्हॉइस असिस्टंट माइक सुरू करा',
    },
    navigator: {
      backToHome: 'मुख्यपृष्ठावर परत जा',
      navStep1: '१. AI व्हॉइस असिस्टंट',
      navStep2: '२. थेट पात्रता तपासणी',
      heroBadge: 'माझी योजना शोधा · AI व्हॉइस असिस्टंट',
      heroTitleStart: 'शासकीय मदत ',
      heroTitleAccent: 'तुमच्या भाषेत मिळायला हवी.',
      heroSubtitle:
        'मराठी, हिन्दी किंवा English मध्ये बोला किंवा टाइप करा, जेणेकरून Gemini तुमची गरज समजून महाराष्ट्र व केंद्र सरकारच्या योग्य कल्याणकारी योजना दाखवेल.',
      voiceCoreTitle: '3D AI व्हॉइस कोअर',
      muteOutputTitle: 'बोलून उत्तर बंद करा',
      enableOutputTitle: 'बोलून उत्तर सुरू करा',
      speakButtonLabel: 'मराठीत बोला',
      stopListeningLabel: 'ऐकणे थांबवा',
      processingLabel: 'तपासणी सुरू...',
      stopSpeakingLabel: 'बोलणे थांबवा',
      statusBadges: {
        idle: 'तयार',
        listening: 'ऐकत आहे',
        processing: 'तपासणी सुरू',
        speaking: 'बोलत आहे',
        error: 'त्रुटी',
      },
      readyDefaultDetail: 'बोलण्यासाठी 3D माइकवर क्लिक करा किंवा खाली टाइप करा',
      readyForLangDetail: 'मराठीत बोलण्यासाठी किंवा टाइप करण्यासाठी तयार',
      listeningDetail: 'मराठीत ऐकत आहे...',
      speakingDetail: 'मराठीत उत्तर वाचून दाखवत आहे...',
      geminiAnalyzingDetail: 'Gemini तुमच्या पात्रतेचे विश्लेषण करत आहे...',
      micStoppedDetail: 'माइक्रोफोन थांबवला',
      speechUnavailableError:
        'या ब्राउझरमध्ये थेट आवाज ओळख उपलब्ध नाही—कृपया खाली टाइप करा.',
      micDeniedError: 'माइक्रोफोनची परवानगी नाकारली आहे—कृपया खाली प्रश्न टाइप करा.',
      voiceCaptureError: 'आवाज पकडता आला नाही—कृपया पुन्हा प्रयत्न करा किंवा खाली टाइप करा.',
      micStartError: 'माइक्रोफोन सुरू करता आला नाही—कृपया खाली प्रश्न टाइप करा.',
      geminiConnectError: 'Gemini मदतनीसाशी संपर्क होऊ शकला नाही.',
      networkError: 'AI मदतनीसाशी जोडताना नेटवर्क त्रुटी आली.',
      activeLanguagesPrefix: 'सक्रिय व्हॉइस आणि AI भाषा:',
      activeLanguageList: 'मराठी, हिन्दी आणि English.',
      convTitle: 'संवादात्मक योजना मार्गदर्शन (मराठी)',
      convSubtitle:
        'तुमचे वय, जिल्हा, व्यवसाय किंवा उत्पन्न सांगा—Gemini खालील पात्र योजना आपोआप अद्ययावत करेल.',
      jumpToMatcher: 'पात्रता यादीकडे जा',
      citizenLabel: 'नागरिक (मराठी)',
      assistantLabel: 'Yojana Mitra Gemini AI',
      inputPlaceholder: 'तुमचा प्रश्न येथे टाइप करा (उदा. वय, जिल्हा, उत्पन्न)...',
      sendAria: 'AI मदतनीसाला संदेश पाठवा',
      matcherEyebrow: 'थेट पात्रता तपासणी',
      matcherHeading: 'महाराष्ट्र आणि केंद्र सरकारच्या पात्र योजना',
      matcherSubtitle:
        'पात्र योजना त्वरित अद्ययावत करण्यासाठी खालील ४–५ तपशील बदला किंवा वरील AI मदतनीसाशी बोला.',
      voiceAssistantBtn: 'व्हॉइस असिस्टंट',
      ageLabel: 'वय',
      occupationLabel: 'व्यवसाय',
      incomeLabel: 'वार्षिक उत्पन्न (₹)',
      districtLabel: 'जिल्हा',
      genderLabel: 'लिंग',
      allCategories: 'सर्व विभाग',
      viewDetails: 'तपशील पहा',
      checkDocuments: 'कागदपत्रे पहा',
      sourceLabel: 'स्रोत',
      emptyTitle: 'या निवडलेल्या अटींनुसार कोणतीही योजना जुळली नाही.',
      emptySubtitle:
        'कृपया विभाग रीसेट करा किंवा वरील उत्पन्न व व्यवसायात बदल करून पहा.',
      resetFiltersTemplate: 'फिल्टर रीसेट करा ({count} योजना)',
    },
    domain: {
      levels: {
        All: 'सर्व',
        Maharashtra: 'महाराष्ट्र',
        Central: 'केंद्र',
      },
      matchStatuses: {
        Eligible: 'पात्र (Eligible)',
        'Possibly Eligible': 'संभाव्य पात्र (Possibly Eligible)',
        'Not Eligible': 'अपात्र (Not Eligible)',
        'Likely Eligible': 'संभाव्य पात्र',
      },
      documentStatuses: {
        Available: 'उपलब्ध',
        Missing: 'नाही / गहाळ',
        Required: 'आवश्यक',
      },
      occupations: {
        Farmer: 'शेतकरी (Farmer)',
        Student: 'विद्यार्थी (Student)',
        'Self-Employed': 'स्वयंरोजगार (Self-Employed)',
        'Job Seeker': 'नोकरी शोधणारा (Job Seeker)',
        'Senior Citizen': 'ज्येष्ठ नागरिक (Senior Citizen)',
        'Daily Wage': 'रोजंदारी कामगार (Daily Wage)',
        'Woman Entrepreneur': 'महिला उद्योजिका (Woman Entrepreneur)',
        'Daily Wage Worker': 'रोजंदारी कामगार (Daily Wage Worker)',
        'Construction Worker': 'बांधकाम कामगार (Construction Worker)',
        'Small Business Owner': 'लघु व्यावसायिक (Small Business Owner)',
        'Rural Household': 'ग्रामीण कुटुंब (Rural Household)',
        'Person with Disability': 'दिव्यांग व्यक्ती (Person with Disability)',
      },
      genders: {
        Male: 'पुरुष (Male)',
        Female: 'महिला (Female)',
        Other: 'इतर (Other)',
      },
      districts: {
        Pune: 'पुणे (Pune)',
        Mumbai: 'मुंबई (Mumbai)',
        Nagpur: 'नागपूर (Nagpur)',
        Nashik: 'नाशिक (Nashik)',
        'Chhatrapati Sambhajinagar': 'छत्रपती संभाजीनगर',
        Kolhapur: 'कोल्हापूर (Kolhapur)',
        Solapur: 'सोलापूर (Solapur)',
        Thane: 'ठाणे (Thane)',
        Satara: 'सातारा (Satara)',
        Amravati: 'अमरावती (Amravati)',
        Jalgaon: 'जळगाव (Jalgaon)',
        Ahilyanagar: 'अहिल्यानगर (Ahilyanagar)',
      },
      schemes: {
        'namo-shetkari': {
          displayName: 'नमो शेतकरी महासन्मान निधी योजना (Namo Shetkari Mahasanman Nidhi)',
          benefit: '₹६,००० / वर्ष थेट बँक लाभ (३ हप्त्यांत)',
          summary:
            'महाराष्ट्रातील जमीनधारक शेतकरी कुटुंबांना PM-KISAN व्यतिरिक्त दरवर्षी ₹६,००० अतिरिक्त आर्थिक मदत देते.',
          eligibilityExplanation:
            'PM-KISAN अंतर्गत सक्रिय नोंदणीकृत महाराष्ट्रातील शेतकरी ज्यांच्याकडे वैध शेतजमीन उतारा (7/12 Extract) आहे.',
          verifiedDate: 'नोव्हेंबर २०२६',
          portalLabel: 'MahaIT NSMNY Portal',
        },
        'pm-kisan': {
          displayName: 'पीएम-किसान सन्मान निधी (PM-KISAN Samman Nidhi)',
          benefit: '₹६,००० / वर्ष (₹२,००० च्या ३ समान हप्त्यांत)',
          summary:
            'लहान व अल्पभूधारक शेतकरी कुटुंबांना शेतीच्या खर्चासाठी केंद्र सरकारची थेट उत्पन्न सहाय्य योजना.',
          eligibilityExplanation:
            'संस्थात्मक जमीनधारक किंवा आयकरदाते नसलेले देशभरातील सर्व जमीनधारक शेतकरी कुटुंबे पात्र आहेत.',
          verifiedDate: 'नोव्हेंबर २०२६',
          portalLabel: 'pmkisan.gov.in',
        },
        mjpjay: {
          displayName: 'महात्मा ज्योतिराव फुले जन आरोग्य योजना (MJPJAY)',
          benefit: 'प्रति कुटुंब ₹५,००,००० प्रति वर्ष पर्यंत मोफत रुग्णालय उपचार',
          summary:
            'महाराष्ट्रातील नोंदणीकृत सरकारी व खाजगी रुग्णालयांमध्ये गंभीर आजारांवर मोफत (कॅशलेस) वैद्यकीय उपचार.',
          eligibilityExplanation:
            'Ayushman Bharat PM-JAY सोबत संलग्न, Ration Card किंवा Domicile पुरावा असलेल्या महाराष्ट्रातील कुटुंबांसाठी लागू.',
          verifiedDate: 'नोव्हेंबर २०२६',
          portalLabel: 'jeevandayee.gov.in',
        },
        'ladki-bahin': {
          displayName: 'मुख्यमंत्री माझी लाडकी बहीण योजना (Mukhyamantri Majhi Ladki Bahin)',
          benefit: 'पात्र महिलांना दरमहा ₹१,५०० थेट बँक खात्यात',
          summary:
            '₹२.५ लाखांपर्यंत वार्षिक कौटुंबिक उत्पन्न असलेल्या महाराष्ट्रातील २१–६५ वयोगटातील महिलांना आर्थिक स्वावलंबनासाठी मदत.',
          eligibilityExplanation:
            '२१–६५ वयोगटातील महाराष्ट्रातील रहिवासी महिला ज्यांचे वार्षिक कौटुंबिक उत्पन्न ₹२,५०,००० किंवा त्यापेक्षा कमी आहे.',
          verifiedDate: 'नोव्हेंबर २०२६',
          portalLabel: 'ladakibahin.maharashtra.gov.in',
        },
        'mahadbt-rajarshi': {
          displayName: 'राजर्षी छत्रपती शाहू महाराज शिक्षण शुल्क शिष्यवृत्ती (MahaDBT)',
          benefit: '५०% ते १००% शिक्षण व परीक्षा शुल्क प्रतिपूर्ती',
          summary:
            'MahaDBT पोर्टलद्वारे उच्च व व्यावसायिक अभ्यासक्रमांना प्रवेश घेतलेल्या महाराष्ट्रातील विद्यार्थ्यांसाठी शुल्क शिष्यवृत्ती.',
          eligibilityExplanation:
            'CAP फेरीद्वारे प्रवेश घेतलेले महाराष्ट्राचे रहिवासी विद्यार्थी ज्यांचे कौटुंबिक उत्पन्न ₹८,००,००० पर्यंत आहे.',
          verifiedDate: 'नोव्हेंबर २०२६',
          portalLabel: 'MahaDBT Portal',
        },
        'yuva-karya-prashikshan': {
          displayName: 'मुख्यमंत्री युवा कार्य प्रशिक्षण योजना (Yuva Karya Prashikshan)',
          benefit: '६ महिन्यांसाठी दरमहा ₹६,००० ते ₹१०,००० सवेतन प्रशिक्षण विद्यावेतन',
          summary:
            'महाराष्ट्रातील १८–३५ वयोगटातील तरुणांना उद्योग व शासकीय कार्यालयांमध्ये प्रत्यक्ष कार्य प्रशिक्षणाची संधी देते.',
          eligibilityExplanation:
            '१२वी उत्तीर्ण, ITI, डिप्लोमा, पदवी किंवा पदव्युत्तर शिक्षण पूर्ण केलेल्या १८–३५ वयोगटातील महाराष्ट्रातील तरुणांसाठी.',
          verifiedDate: 'नोव्हेंबर २०२६',
          portalLabel: 'Mahaswayam Portal',
        },
        'pm-awas-yojana': {
          displayName: 'प्रधानमंत्री आवास योजना (PMAY-G & PMAY-U)',
          benefit: '₹१,२०,०००–₹२,५०,००० घरकुल अनुदान किंवा व्याज सवलत',
          summary:
            'बेघर किंवा कच्च्या घरात राहणाऱ्या पात्र कुटुंबांना पक्के घर बांधण्यासाठी केंद्र सरकारचे आर्थिक सहाय्य.',
          eligibilityExplanation:
            'EWS/LIG उत्पन्न मर्यादेत येणारी कुटुंबे ज्यांच्या नावावर भारतात कुठेही पक्के घर नाही.',
          verifiedDate: 'नोव्हेंबर २०२६',
          portalLabel: 'pmaymis.gov.in',
        },
        'pm-vishwakarma': {
          displayName: 'पीएम विश्वकर्मा योजना (PM Vishwakarma Yojana)',
          benefit: '₹१५,००० टूलकिट अनुदान + ५% व्याजदरात ₹३,००,००० पर्यंत तारणमुक्त कर्ज',
          summary:
            'पारंपरिक कारागिरांना (सुतार, शिंपी, कुंभार, सोनार, चर्मकार इ.) कौशल्य प्रशिक्षण, साहित्य व सवलतीचे कर्ज देते.',
          eligibilityExplanation:
            '१८ मान्यताप्राप्त पारंपरिक व्यवसायांत काम करणाऱ्या १८+ वयोगटातील स्वयंरोजगार कारागिरांसाठी.',
          verifiedDate: 'नोव्हेंबर २०२६',
          portalLabel: 'pmvishwakarma.gov.in',
        },
        'sanjay-gandhi-niradhar': {
          displayName: 'संजय गांधी निराधार अनुदान योजना (Sanjay Gandhi Niradhar Anudan)',
          benefit: 'दरमहा ₹१,५०० सामाजिक सुरक्षा निवृत्तीवेतन',
          summary:
            'महाराष्ट्रातील निराधार व्यक्ती, विधवा, अनाथ आणि गंभीर दिव्यांग नागरिकांसाठी मासिक आर्थिक सहाय्य.',
          eligibilityExplanation:
            'महाराष्ट्रात किमान १५ वर्षे वास्तव्य असलेले पात्र नागरिक ज्यांचे कौटुंबिक उत्पन्न विहित मर्यादेत (₹२१,००० / प्राधान्य श्रेणी) आहे.',
          verifiedDate: 'नोव्हेंबर २०२६',
          portalLabel: 'Aaple Sarkar Portal',
        },
      },
      documents: {
        aadhaar: {
          name: 'आधार कार्ड (Aadhaar Card)',
          whereToGet: 'UIDAI / MyAadhaar Portal',
          note: 'मोबाईल क्रमांक आणि बँक खात्याशी (DBT सीडिंग) जोडलेले असणे आवश्यक आहे.',
        },
        'bank-passbook': {
          name: 'बँक पासबुक (Bank Passbook)',
          whereToGet: 'तुमची बँक शाखा',
          note: 'NPCI Aadhaar सीडिंग असलेले सक्रिय बचत बँक खाते.',
        },
        '7-12-extract': {
          name: '७/१२ व ८अ उतारा (7/12 & 8A Land Extract)',
          whereToGet: 'Mahabhulekh / Aaple Sarkar Kendra',
          note: 'शेतजमिनीची मालकी दर्शवणारा डिजिटल स्वाक्षरीकृत सातबारा उतारा.',
        },
        'pmkisan-reg': {
          name: 'PM-KISAN नोंदणी क्रमांक (PM-KISAN Registration ID)',
          whereToGet: 'pmkisan.gov.in / CSC Center',
          note: 'e-KYC पूर्ण झालेला सत्यापित शेतकरी लाभार्थी क्रमांक.',
        },
        'ration-card': {
          name: 'रेशन कार्ड (Ration Card - पिवळे / केशरी / पांढरे)',
          whereToGet: 'अन्न व नागरी पुरवठा विभाग / Aaple Sarkar',
          note: 'कल्याणकारी व आरोग्य योजनांसाठी कुटुंब घटकाची खात्री करते.',
        },
        domicile: {
          name: 'रहिवासी दाखला (Domicile Certificate)',
          whereToGet: 'Aaple Sarkar Kendra / तहसील कार्यालय',
          note: 'महाराष्ट्र राज्यातील वास्तव्याचा (आवश्यक तिथे १५ वर्षे) अधिकृत पुरावा.',
        },
        'income-cert': {
          name: 'उत्पन्नाचा दाखला (Income Certificate)',
          whereToGet: 'तहसीलदार / Aaple Sarkar Kendra',
          note: 'महसूल विभागाने दिलेला अधिकृत वार्षिक कौटुंबिक उत्पन्नाचा दाखला.',
        },
        bonafide: {
          name: 'महाविद्यालयीन बोनाफाईड व शुल्क पावती (College Bonafide & Fee Receipt)',
          whereToGet: 'महाविद्यालय / विद्यापीठ प्रशासन कार्यालय',
          note: 'चालू शैक्षणिक वर्षातील प्रवेश आणि CAP वाटपाचा पुरावा.',
        },
        'edu-cert': {
          name: 'शैक्षणिक पात्रता प्रमाणपत्र (Educational Certificate)',
          whereToGet: 'शाळा / महाविद्यालय / मंडळ',
          note: '१२वी / ITI / डिप्लोमा / पदवी गुणपत्रिका.',
        },
        'no-pucca-affidavit': {
          name: 'स्वयं-घोषणापत्र - पक्के घर नसल्याबाबत (Self-Declaration)',
          whereToGet: 'ग्रामपंचायत / नगरपालिका प्रभाग कार्यालय',
          note: 'कुटुंबाकडे स्वतःचे पक्के घर नसल्याची खात्री करते.',
        },
      },
    },
  },
};
