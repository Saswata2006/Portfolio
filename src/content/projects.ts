import type { Project, ProjectCategory } from '@/types/portfolio'

export const projectCategories = [
  'Data Science',
  'Machine Learning',
  'Artificial Intelligence',
  'Full-Stack Engineering',
  'Data Analytics',
  'Client Work',
] as const satisfies readonly ProjectCategory[]

/** Public case studies contain only details supported by reviewed repositories. */
export const projects: readonly Project[] = [
  {
    slug: 'fraud-risk-intelligence',
    title: 'Fraud Risk Intelligence',
    summary:
      'An explainable credit-card fraud research prototype that pairs calibrated risk scores with a review dashboard.',
    category: 'Machine Learning',
    categories: [
      'Data Science',
      'Machine Learning',
      'Artificial Intelligence',
      'Data Analytics',
    ],
    stack: ['Python', 'scikit-learn', 'XGBoost', 'SHAP', 'DuckDB', 'Streamlit'],
    status: 'Research prototype',
    tone: 'lavender',
    mark: 'FR / 01',
    featured: true,
    images: [],
    links: [
      {
        label: 'GitHub repository',
        href: 'https://github.com/Saswata2006/Fraud-Risk-Intelligence',
      },
    ],
    caseStudy: {
      overview:
        'The repository studies how to flag rare fraudulent transactions for human review while keeping model behavior inspectable. It combines model comparison, probability calibration, explanations, and an interactive Streamlit interface.',
      problem:
        'Fraud cases are rare. A useful review queue needs a ranking that handles class imbalance and gives context for each score.',
      objectives: [
        'Compare candidate classifiers on chronological data partitions.',
        'Calibrate the selected model’s probabilities and choose a review threshold on validation data.',
        'Present review scores and explanations in a Streamlit dashboard.',
      ],
      architecture: [
        'Anonymized transaction CSV → schema checks and DuckDB exploration → chronological training, validation, and final test partitions.',
        'Model comparison and calibration → validation threshold selection → one recorded evaluation on the held-out final test partition.',
        'A saved model and compact validation data support the Streamlit review interface.',
      ],
      implementation: [
        'The repository compares Logistic Regression, Random Forest, and XGBoost; the selected model is a calibrated Random Forest.',
        'The dashboard includes data exploration, model performance, individual prediction, and batch screening views.',
      ],
      challenges: [
        {
          challenge:
            'The positive class is rare, making accuracy alone a weak model-selection signal.',
          solution:
            'The evaluation emphasizes average precision and reports precision and recall at a validation-selected review threshold.',
        },
        {
          challenge:
            'A risk score needs an explanation without implying the explanation is the calibrated probability.',
          solution:
            'TreeSHAP contributions explain the underlying Random Forest output; the repository distinguishes them from the displayed calibrated score.',
        },
      ],
      results: [
        {
          label: 'Final test average precision',
          value: '0.7917',
          context:
            'Repository-reported on a held-out chronological test partition of 56,962 transactions, including 75 fraud cases; not independently reproduced for this portfolio.',
        },
      ],
      machineLearning: {
        dataset:
          'ULB Credit Card Fraud Detection dataset with anonymized transaction features; the original CSV is excluded from the project repository.',
        preprocessing: [
          'Chronological training, validation, and final test partitions.',
          'Robust scaling of Time and log1p transformation plus robust scaling of Amount; V1–V28 pass through.',
        ],
        modelSelection:
          'Logistic Regression, Random Forest, and XGBoost are compared; a calibrated Random Forest is selected on validation data.',
        evaluation:
          'Average precision is the primary ranking metric. The final test report also records precision, recall, F1, ROC-AUC, calibration, and a confusion matrix.',
        calibration:
          'The selected Random Forest uses sigmoid calibration on a disjoint fit/calibration split. The review threshold is chosen on validation data.',
        explainability:
          'TreeSHAP explains the uncalibrated Random Forest output; its contributions do not sum to the displayed calibrated probability.',
        comparisons:
          'Logistic Regression and XGBoost are documented benchmark models rather than the selected final model.',
        limitations: [
          'The dataset covers a short time window and has few positive cases in the held-out partition.',
          'No external validation, production monitoring, or payment decision integration is claimed.',
        ],
      },
      lessons: [
        'For rare-event classification, average precision and the confusion matrix reveal tradeoffs that accuracy can hide.',
        'Validation-selected thresholds and calibrated scores need clear separation from explanations of the underlying model.',
      ],
      futureImprovements: [
        'Evaluate on a later, independent transaction period before making claims about generalization.',
        'Study drift monitoring and review capacity under different alert thresholds.',
      ],
    },
  },
  {
    slug: 'khoj',
    title: 'Khoj',
    summary:
      'A privacy-conscious community marketplace and Lost & Found application for searchable listings and controlled contact sharing.',
    category: 'Full-Stack Engineering',
    categories: ['Full-Stack Engineering'],
    stack: ['Next.js', 'TypeScript', 'PostgreSQL', 'Prisma', 'Tailwind CSS'],
    status: 'Release hardening',
    tone: 'mint',
    mark: 'K / 02',
    featured: true,
    images: [],
    links: [
      {
        label: 'GitHub repository',
        href: 'https://github.com/Saswata2006/Khoj',
      },
    ],
    caseStudy: {
      overview:
        'Khoj combines pre-owned goods listings and Lost & Found workflows in one application. The local repository documents privacy controls around ownership evidence and contact sharing.',
      problem:
        'Listings and recovery reports can become fragmented across chats and posts, while ownership claims and personal contact details need careful handling.',
      objectives: [
        'Make marketplace and Lost & Found listings searchable.',
        'Keep claim evidence private and reveal contact details only through controlled workflows.',
        'Enforce sensitive decisions on the server and in the database.',
      ],
      architecture: [
        'Next.js App Router pages and route handlers call server-only services.',
        'Prisma and PostgreSQL manage relational data and transactional constraints.',
        'Sensitive workflows are guarded by validation, authorization, rate limits, and application-level encryption.',
      ],
      implementation: [
        'The repository contains marketplace listings, Lost & Found reports, private ownership claims, contact requests, and moderation workflows.',
        'Current release documentation describes the application as locally implemented with hosted verification still pending.',
      ],
      fullStack: {
        applicationArchitecture:
          'Next.js App Router with server-only services behind route handlers.',
        authentication:
          'Passwordless email one-time codes and database-backed sessions are documented in the local repository.',
        database:
          'PostgreSQL with Prisma and database constraints for sensitive lifecycle rules.',
        api: 'Route handlers validate and authorize resource-specific requests before calling services.',
        security:
          'The repository documents server-side authorization, encrypted sensitive fields, and consent-based contact disclosure.',
        testing:
          'The local README records an automated test baseline; this portfolio has not rerun that project suite.',
        deployment:
          'A public production deployment is not claimed; the local release checklist marks hosted QA and release gates as pending.',
      },
      lessons: [
        'Sensitive claim and contact flows are clearer when authorization rules sit in server services and database constraints.',
      ],
      futureImprovements: [
        'Complete hosted accessibility, security, and release checks before claiming production readiness.',
      ],
    },
  },
  {
    slug: 'advocate-portfolio',
    title: 'Advocate Portfolio',
    summary:
      'A responsive editorial portfolio prototype for presenting a legal professional’s information with clarity and restraint.',
    category: 'Client Work',
    categories: ['Client Work'],
    stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Motion'],
    status: 'Review prototype',
    tone: 'peach',
    mark: 'AP / 03',
    featured: true,
    images: [],
    caseStudy: {
      overview:
        'The local codebase is an editorial professional-profile prototype. It centralizes content in typed configuration and uses responsive layouts, optimized images, and accessible navigation.',
      problem:
        'Professional information needs a readable presentation across screen sizes without publishing unapproved client details.',
      objectives: [
        'Organize approved profile information into clear, responsive sections.',
        'Keep professional facts in a typed content source for review.',
        'Support keyboard navigation and reduced-motion preferences.',
      ],
      implementation: [
        'The repository uses Next.js App Router, React, TypeScript, Tailwind CSS, and subtle Motion reveals.',
        'The prototype includes responsive navigation, optimized portrait rendering, and a review-first publication stance.',
      ],
      fullStack: {
        applicationArchitecture:
          'A static, server-rendered Next.js presentation with typed profile configuration and small interactive components.',
        deployment:
          'The local README describes a review prototype; no public client deployment is claimed.',
      },
      lessons: [
        'Typed content makes a confidential professional profile easier to review without publishing unapproved details.',
      ],
      futureImprovements: [
        'Add approved client imagery and content only after privacy review.',
      ],
    },
  },
]
