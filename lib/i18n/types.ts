export type Locale = 'en' | 'am' | 'om' | 'ti';

export const DEFAULT_LOCALE: Locale = 'en';

export interface LocaleOption {
  code: Locale;
  shortLabel: string;
  nativeName: string;
}

export const LOCALE_OPTIONS: readonly LocaleOption[] = [
  { code: 'en', shortLabel: 'EN', nativeName: 'English' },
  { code: 'am', shortLabel: 'አማ', nativeName: 'አማርኛ' },
  { code: 'om', shortLabel: 'ORO', nativeName: 'Afaan Oromoo' },
  { code: 'ti', shortLabel: 'ትግ', nativeName: 'ትግርኛ' },
] as const;

export interface LocalizedServiceCopy {
  title: string;
  summary: string;
  deliverables: [string, string, string];
  estimatedDuration: string;
}

export interface LocalizedComingSoonCopy {
  title: string;
  subtitle: string;
  summary: string;
  expectedLaunch: string;
}

export interface LocalizedProductCopy {
  name: string;
  spec: string;
  categoryLabel: string;
  unit: string;
}

export interface LocalizedBlogCopy {
  title: string;
  category: string;
  publishedDate: string;
  readTime: string;
  excerpt: string;
  paragraphs: string[];
  author: string;
}

export interface LocalizedProjectCopy {
  name: string;
  scope: string;
  metric: string;
}

export interface LocalizedFaqItem {
  id: 'FAQ-01' | 'FAQ-02' | 'FAQ-03' | 'FAQ-04' | 'FAQ-05' | 'FAQ-06';
  number: string;
  topicLabel: string;
  question: string;
  answer: string;
}

export interface TranslationDictionary {
  meta: {
    title: string;
    description: string;
  };
  brand: {
    name: string;
    tagline: string;
    city: string;
    officeAddress: string;
    hours: string;
    mapTitle: string;
    mapNearby: string;
  };
  header: {
    navAriaLabel: string;
    mobileNavAriaLabel: string;
    home: string;
    services: string;
    about: string;
    shop: string;
    blog: string;
    cart: string;
    cartAriaLabel: (count: number) => string;
    bookNow: string;
    openMenu: string;
    closeMenu: string;
    contactLink: string;
    languageLabel: string;
  };
  hero: {
    eyebrow: string;
    headlineLine1: string;
    headlineLine2: string;
    subtext: string;
    primaryCta: string;
    secondaryCta: string;
    hotlineLabel: string;
    coverageNote: string;
    imageAlt: string;
    slideLabels: [string, string, string, string];
    stats: Array<{ value: string; label: string }>;
  };
  quickActions: {
    eyebrow: string;
    heading: string;
    items: [
      { id: 'QA-01'; title: string; subtitle: string },
      { id: 'QA-02'; title: string; subtitle: string },
      { id: 'QA-03'; title: string; subtitle: string },
      { id: 'QA-04'; title: string; subtitle: string }
    ];
  };
  realEstateProjects: {
    eyebrow: string;
    heading: string;
    description: string;
    items: [
      {
        id: 'RE-01';
        status: 'completed' | 'completing';
        statusLabel: string;
        name: string;
        scope: string;
      },
      {
        id: 'RE-02';
        status: 'completed' | 'completing';
        statusLabel: string;
        name: string;
        scope: string;
      },
      {
        id: 'RE-03';
        status: 'completed' | 'completing';
        statusLabel: string;
        name: string;
        scope: string;
      },
      {
        id: 'RE-04';
        status: 'completed' | 'completing';
        statusLabel: string;
        name: string;
        scope: string;
      }
    ];
  };
  trustBanner: {
    eyebrow: string;
    heading: string;
  };
  videoShowcase: {
    eyebrow: string;
    heading: string;
    description: string;
    nowPlayingLabel: string;
    selectVideoLabel: string;
    items: [
      {
        id: 'VID-01';
        category: string;
        title: string;
        duration: string;
        summary: string;
      },
      {
        id: 'VID-02';
        category: string;
        title: string;
        duration: string;
        summary: string;
      },
      {
        id: 'VID-03';
        category: string;
        title: string;
        duration: string;
        summary: string;
      }
    ];
  };
  contractor: {
    nav: {
      services: string;
      process: string;
      projects: string;
      maintenance: string;
      contact: string;
      quoteCta: string;
      navAriaLabel: string;
      mobileNavAriaLabel: string;
      languageLabel: string;
      openMenu: string;
      closeMenu: string;
    };
    hero: {
      eyebrow: string;
      headline: string;
      subcopy: string;
      primaryCta: string;
      secondaryCta: string;
      hotlineLabel: string;
      slideLabels: [string, string, string, string];
      trustStrip: [string, string, string, string];
    };
    aboutPillars: {
      eyebrow: string;
      headline: string;
      intro: string;
      pillars: [
        { title: string; description: string },
        { title: string; description: string },
        { title: string; description: string }
      ];
    };
    services: {
      eyebrow: string;
      headline: string;
      unifiedTitle: string;
      unifiedSummary: string;
      requestQuoteBtn: string;
      panelTitle: string;
      panelStages: [
        { step: string; label: string },
        { step: string; label: string },
        { step: string; label: string }
      ];
    };
    whyChooseUs: {
      eyebrow: string;
      headline: string;
      subcopy: string;
      items: [
        { number: '01'; title: string; description: string },
        { number: '02'; title: string; description: string },
        { number: '03'; title: string; description: string },
        { number: '04'; title: string; description: string },
        { number: '05'; title: string; description: string },
        { number: '06'; title: string; description: string }
      ];
    };
    process: {
      eyebrow: string;
      headline: string;
      subcopy: string;
      steps: [
        { number: '01'; title: string; description: string },
        { number: '02'; title: string; description: string },
        { number: '03'; title: string; description: string },
        { number: '04'; title: string; description: string }
      ];
    };
    projectsSection: {
      eyebrow: string;
      headline: string;
      subcopy: string;
      countLabel: (count: number) => string;
      filterAll: string;
      filterHandedOver: string;
      filterCompleting: string;
      statusHandedOver: string;
      statusCompletingSoon: string;
      certificatePrefix: string;
      viewDetailsBtn: string;
      requestSimilarBtn: string;
      closeModalAria: string;
      modalDeliverablesHeading: string;
      modalHandoverHeading: string;
      modalRequestInspectionBtn: string;
    };
    emergencyBanner: {
      eyebrow: string;
      headline: string;
      subcopy: string;
      callNowBtn: string;
      dispatchBtn: string;
    };
    storyBanner: {
      eyebrow: string;
      quoteHeadline: string;
      storyBody: string;
      quoteAttribution: string;
      highlightTitle: string;
      highlightItems: [
        { metric: string; label: string },
        { metric: string; label: string },
        { metric: string; label: string }
      ];
      highlightCta: string;
    };
    closingCta: {
      eyebrow: string;
      headline: string;
      subcopy: string;
      primaryBtn: string;
    };
    quoteForm: {
      serviceFieldLabel: string;
      similarProjectPrefix: string;
      emergencySubjectDefault: string;
      quoteSubjectPrefix: string;
      realEstateInquiryOption: string;
    };
    testimonials: {
      eyebrow: string;
      headline: string;
      subcopy: string;
      items: [
        {
          id: string;
          quote: string;
          clientRole: string;
          projectType: string;
          location: string;
        },
        {
          id: string;
          quote: string;
          clientRole: string;
          projectType: string;
          location: string;
        },
        {
          id: string;
          quote: string;
          clientRole: string;
          projectType: string;
          location: string;
        },
        {
          id: string;
          quote: string;
          clientRole: string;
          projectType: string;
          location: string;
        }
      ];
    };
    footer: {
      summary: string;
      hoursLabel: string;
      contactHeading: string;
      navigationHeading: string;
      socialHeading: string;
      socialSubcopy: string;
    };
  };
  preFooterCta: {
    eyebrow: string;
    heading: string;
    subtext: string;
    primaryBtn: string;
    secondaryBtn: string;
  };
  servicesSection: {
    eyebrow: string;
    heading: string;
    description: string;
    durationPrefix: string;
    bookServiceBtn: string;
    sectionCtaTitle: string;
    sectionCtaBookingBtn: string;
    sectionCtaContactBtn: string;
    items: Record<'SRV-01' | 'SRV-02' | 'SRV-03' | 'SRV-04' | 'SRV-05', LocalizedServiceCopy>;
    comingSoonEyebrow: string;
    comingSoonHeading: string;
    comingSoonDescription: string;
    comingSoonBadge: string;
    notifyMeBtn: string;
    comingSoonItems: Record<'CS-01' | 'CS-02', LocalizedComingSoonCopy>;
    notifyModal: {
      ariaPrefix: string;
      closeAriaLabel: string;
      successTitle: string;
      refLabel: string;
      successDetail: (phone: string) => string;
      backBtn: string;
      intro: string;
      fullNameLabel: string;
      fullNamePlaceholder: string;
      phoneLabel: string;
      phonePlaceholder: string;
      cancelBtn: string;
      submitBtn: string;
      submittingBtn: string;
      genericError: string;
      networkError: string;
    };
  };
  about: {
    eyebrow: string;
    heading: string;
    description: string;
    photo1Alt: string;
    photo2Alt: string;
    projectsHeading: string;
    projects: [LocalizedProjectCopy, LocalizedProjectCopy, LocalizedProjectCopy];
    sectionCtaTitle: string;
    sectionCtaBookingBtn: string;
    sectionCtaContactBtn: string;
  };
  shop: {
    eyebrow: string;
    heading: string;
    description: string;
    viewCartBtn: string;
    featuredHeading: string;
    featuredBadge: string;
    featuredSubtext: string;
    featuredTags: {
      pprPipe: string;
      boosterPump: string;
      mixer: string;
    };
    categoriesAriaLabel: string;
    categories: {
      ALL: string;
      PIPES: string;
      VALVES: string;
      PUMPS: string;
      SANITARY: string;
    };
    searchLabel: string;
    searchPlaceholder: string;
    emptyTitle: string;
    emptyHint: string;
    clearFilterBtn: string;
    sizeLabel: string;
    sizeAriaLabel: (productName: string, size: string) => string;
    sizeGroupAriaLabel: (productName: string) => string;
    inStockLabel: (count: number) => string;
    addToCartBtn: string;
    addedBtn: string;
    currencyLabel: string;
    products: Record<
      'PRD-101' | 'PRD-102' | 'PRD-103' | 'PRD-104' | 'PRD-105' | 'PRD-106',
      LocalizedProductCopy
    >;
    recentOrdersHeading: string;
    totalOrdersLabel: string;
    confirmedStatus: string;
    sizeTag: (size: string) => string;
    sectionCtaTitle: string;
    sectionCtaBookingBtn: string;
    sectionCtaContactBtn: string;
  };
  booking: {
    eyebrow: string;
    heading: string;
    description: string;
    confirmedTitle: string;
    addressPrefix: string;
    visitModeLabel: string;
    scheduledVisitBtn: string;
    scheduledVisitHint: string;
    emergencyVisitBtn: string;
    emergencyVisitHint: string;
    serviceTypeLabel: string;
    propertyTypeLabel: string;
    propertyTypes: {
      RESIDENTIAL: string;
      COMMERCIAL: string;
      INDUSTRIAL: string;
    };
    preferredDateLabel: string;
    timeSlotLabel: string;
    timeSlots: [string, string, string, string, string];
    fullNameLabel: string;
    fullNamePlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    addressBoxTitle: string;
    step1SubCity: string;
    step2Woreda: string;
    step3Neighborhood: string;
    specificLandmarkLabel: string;
    specificLandmarkPlaceholder: string;
    notesLabel: string;
    notesPlaceholder: string;
    submitBtn: string;
    submittingBtn: string;
    scheduledHeading: string;
    noBookings: string;
    scheduledStatus: string;
    clientPrefix: string;
    footerNote: string;
    sectionCtaTitle: string;
    sectionCtaContactBtn: string;
    genericError: string;
    networkError: string;
  };
  cart: {
    dialogAriaLabel: string;
    title: (count: number) => string;
    closeAriaLabel: string;
    orderConfirmedTitle: string;
    orderIdLabel: string;
    customerLabel: string;
    addressLabel: string;
    totalPaidLabel: string;
    backToShopBtn: string;
    emptyTitle: string;
    emptyHint: string;
    browseProductsBtn: string;
    freeDeliveryQualified: (thresholdFormatted: string) => string;
    freeDeliveryRemainingPrefix: string;
    freeDeliveryRemainingSuffix: string;
    sizeLabel: string;
    decreaseQtyAria: (name: string, size: string) => string;
    increaseQtyAria: (name: string, size: string) => string;
    removeItemAria: (name: string, size: string) => string;
    subtotalLabel: string;
    deliveryFeeLabel: string;
    freeLabel: string;
    totalLabel: string;
    checkoutHeading: string;
    fullNameLabel: string;
    fullNamePlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    deliveryAddressTitle: string;
    paymentMethodLabel: string;
    paymentMethods: {
      TELEBIRR: string;
      CBE_BIRR: string;
      CASH_ON_DELIVERY: string;
    };
    submittingBtn: string;
    confirmOrderBtn: (totalFormatted: string) => string;
    genericError: string;
    networkError: string;
  };
  blog: {
    eyebrow: string;
    heading: string;
    readMoreBtn: string;
    closeArticleAriaLabel: string;
    articles: Record<'BLG-01' | 'BLG-02' | 'BLG-03', LocalizedBlogCopy>;
    sectionCtaTitle: string;
    sectionCtaBookingBtn: string;
    sectionCtaContactBtn: string;
  };
  contact: {
    eyebrow: string;
    heading: string;
    description: string;
    phoneLabel: string;
    telegramLabel: string;
    officeLabel: string;
    emailLabel: string;
    hoursLabel: string;
    openGoogleMapsBtn: string;
    mapFallbackNotice: string;
    formTitle: string;
    successMessagePrefix: string;
    successMessageSuffix: string;
    fullNameLabel: string;
    fullNamePlaceholder: string;
    phoneInputLabel: string;
    phoneInputPlaceholder: string;
    subjectLabel: string;
    subjectPlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    sendBtn: string;
    sendingBtn: string;
    genericError: string;
    networkError: string;
    telegramNotConfiguredError: string;
    telegramDeliveryError: string;
  };
  faq: {
    eyebrow: string;
    heading: string;
    description: string;
    emergencyCardTitle: string;
    emergencyCardBody: string;
    askQuestionBtn: string;
    items: LocalizedFaqItem[];
  };
  insights: {
    eyebrow: string;
    heading: string;
    description: string;
    filterAriaLabel: string;
    filters: {
      all: string;
      materials: string;
      leaks: string;
      pumps: string;
    };
    checklistEyebrow: string;
    checklistHeading: string;
    checklistItems: [
      { id: 'TIP-01'; frequency: string; title: string; tip: string },
      { id: 'TIP-02'; frequency: string; title: string; tip: string },
      { id: 'TIP-03'; frequency: string; title: string; tip: string },
      { id: 'TIP-04'; frequency: string; title: string; tip: string }
    ];
    consultCtaBtn: string;
    footerLink: string;
  };
  footer: {
    bookingLink: string;
    faqLink: string;
    contactLink: string;
    copyright: (yearEth: string, brand: string, city: string) => string;
    builtByPrefix: string;
    developerName: string;
    developerUrl: string;
  };
  whatsapp: {
    buttonLabel: string;
    ariaLabel: string;
    prefillText: string;
  };
  maintenancePage: {
    eyebrow: string;
    headline: string;
    subcopy: string;
    backHomeLabel: string;
    tabClientLabel: string;
    tabTechnicianLabel: string;
    clientForm: {
      title: string;
      facilityTypeLabel: string;
      facilityTypes: [string, string, string, string];
      engagementTypeLabel: string;
      engagementTypes: [string, string];
      locationLabel: string;
      locationPlaceholder: string;
      contactNameLabel: string;
      contactNamePlaceholder: string;
      phoneLabel: string;
      phonePlaceholder: string;
      notesLabel: string;
      notesPlaceholder: string;
      submitBtn: string;
      submittingBtn: string;
      telegramBtn: string;
      whatsappBtn: string;
      callBtn: string;
      successTitle: string;
      successBody: string;
      refPrefix: string;
    };
    technicianForm: {
      title: string;
      fullNameLabel: string;
      fullNamePlaceholder: string;
      experienceLabel: string;
      experienceOptions: [string, string, string, string];
      specialtyLabel: string;
      specialtyPlaceholder: string;
      phoneLabel: string;
      phonePlaceholder: string;
      areaLabel: string;
      areaPlaceholder: string;
      submitBtn: string;
      submittingBtn: string;
      telegramBtn: string;
      whatsappBtn: string;
      callBtn: string;
      successTitle: string;
      successBody: string;
      refPrefix: string;
    };
    validation: {
      locationRequired: string;
      experienceRequired: string;
      specialtyRequired: string;
    };
  };
  validation: {
    cartEmpty: string;
    customerNameRequired: string;
    invalidPhone: string;
    subCityRequired: string;
    invalidWoreda: string;
    invalidNeighborhood: string;
    serviceRequired: string;
    invalidDate: string;
    pastDate: string;
    timeSlotRequired: string;
    subjectRequired: string;
    messageRequired: string;
    fillAllRequired: string;
    notifyServiceRequired: string;
  };
}
