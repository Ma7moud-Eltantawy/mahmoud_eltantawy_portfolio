/* ============================================================
   CV CONTENT — single source of truth for the whole site.
   Everything here mirrors Mahmoud_Eltantawy.pdf.
   ============================================================ */

export const PROFILE = {
  name: "Mahmoud Eltantawy",
  firstName: "Mahmoud",
  headline: "Software Engineer",
  titles: "Software Engineer | Flutter Mobile Developer | API Gateway & System Integration Engineer",
  location: "Al Khobar, Saudi Arabia",
  availability: "Open to Flutter, API Gateway and System Integration roles",
  phone: "+966 57 582 0045",
  phoneHref: "tel:+966575820045",
  email: "mahmoudeltantawy2019@gmail.com",
  linkedin: "https://www.linkedin.com/in/mahmoud-eltantawy-dev/",
  linkedinLabel: "linkedin.com/in/mahmoud-eltantawy-dev/",
  github: "https://github.com/ma7moud-eltantawy",
  githubLabel: "github.com/ma7moud-eltantawy",
  portfolio: "https://ma7moud-eltantawy.github.io/mahmoud_eltantawy_portfolio/",
  cv: "Mahmoud_Eltantawy.pdf",
  photo: "imgs/profile.webp",
  current: { role: "Software Engineer", company: "Dolf Technologies" },
  languages: ["Arabic", "English"],
};

export const SUMMARY =
  "I build cross-platform Flutter apps and integrate backend services through API gateways. My work spans multi-tenant ERP and commerce, offline-first mobile workflows, and centralized routing and authentication using Apache APISIX and Keycloak.";

export const PILLARS = [
  {
    key: "mobile",
    eyebrow: "Mobile",
    title: "Flutter apps, built for production.",
    body: "Multi-tenant ERP, restaurant POS, HR, and fintech payment apps, with Clean Architecture, BLoC/GetX, offline-first sync, and releases shipped through Shorebird, Fastlane, and GitHub Actions.",
    chips: ["Flutter", "Dart", "BLoC", "GetX", "Offline Sync", "WebSockets"],
  },
  {
    key: "gateway",
    eyebrow: "API Gateway",
    title: "Secure gateways for microservices.",
    body: "API routing, request/response transformation, and gateway-level security with Apache APISIX and Keycloak, from requirements and design through documentation.",
    chips: ["Apache APISIX", "Keycloak", "IAM", "Rate Limiting", "CORS", "OpenAPI"],
  },
];

export const SKILLS = [
  {
    key: "mobile", icon: "phone", title: "Mobile Development", wide: true,
    items: ["Flutter", "Dart", "Clean Architecture", "BLoC", "GetX", "Offline Sync", "Android", "iOS"],
  },
  {
    key: "gateway", icon: "gateway", title: "API Gateway", wide: true,
    items: ["Apache APISIX", "Keycloak", "API Gateway", "API Routing", "Request Transformation", "OIDC", "Rate Limiting", "CORS"],
  },
  {
    key: "integration", icon: "link", title: "System Integration",
    items: ["System Integration", "REST APIs", "Microservices", "WebSockets", "Swagger/OpenAPI", "Multi-Tenant Applications"],
  },
  {
    key: "devops", icon: "infinity", title: "Delivery & Diagnostics",
    items: ["GitHub Actions", "Fastlane", "Shorebird", "Postman", "Grafana", "Loki"],
  },
];

export const EXPERIENCE = [
  {
    role: "Software Engineer (API Gateway & Mobile)",
    company: "Dolf Technologies",
    location: "Saudi Arabia",
    start: "Feb 2026",
    end: "Present",
    current: true,
    tags: ["Apache APISIX", "Keycloak", "Swagger/OpenAPI", "SDLC"],
    bullets: [
      "Build and manage the API Gateway layer using Apache APISIX, configuring API routing, request/response transformation, and integration with backend services.",
      "Integrate authentication, authorization, and access control at the gateway level with Keycloak and enforce API security policies.",
      "Contribute to system analysis, requirements analysis, API design, and technical solution design across the software development lifecycle (SDLC).",
      "Prepare technical documentation, architecture diagrams, and API specifications using Swagger/OpenAPI.",
    ],
  },
  {
    role: "Flutter Developer",
    company: "TebaLink",
    companyUrl: "https://tebalink.com/",
    location: "Giza, Egypt",
    start: "Feb 2024",
    end: "Jan 2026",
    tags: ["Flutter", "Clean Architecture", "BLoC/GetX", "Offline Sync", "REST APIs"],
    bullets: [
      "Developed and maintained cross-platform Flutter applications for accounting, ERP, and enterprise management systems.",
      "Delivered multi-tenant ERP features, including online/offline data synchronization, financial reports, invoice calculations, and PDF generation and printing.",
      "Implemented reusable UI components with Clean Architecture and BLoC/GetX state management, and integrated REST APIs.",
      "Restructured parts of the application flow for performance optimization and stability, and participated in requirements analysis, debugging, and testing.",
    ],
  },
  {
    role: "Flutter Developer",
    company: "Dar Alsaaed",
    note: "Held concurrently with TebaLink during the overlapping months.",
    companyUrl: "https://www.darsaaed.com/",
    location: "Riyadh, Saudi Arabia",
    start: "Dec 2023",
    end: "Jun 2024",
    tags: ["Flutter", "Fintech", "POS", "WebSockets", "Firebase"],
    bullets: [
      "Developed Flutter applications for digital payments, point of sale (POS), and commercial operations, including the native-to-Flutter migration of Saaed Pay.",
      "Built the Saaed POS order management module: retrieved products via RESTful APIs, sent orders over WebSockets for real-time updates, and generated invoices instantly on quantity changes.",
      "Integrated RESTful APIs and Firebase services and built responsive, user-friendly interfaces.",
      "Worked with business and technical teams to analyze requirements, resolve issues, and support software testing.",
    ],
  },
];

/* category: used by the segmented filter
   links: store / code links; `app` names the published app when a project ships more than one */
export const PROJECTS = [
  {
    id: "qiyasi",
    title: "Multi-Platform API Gateway",
    subtitle: "From Direct Microservice Calls to a Single Entry Point",
    caseStudy: [
      ["The challenge", "Company platforms called microservices directly and synchronously. Clients needed to know individual service endpoints, while routing, authentication and API documentation were handled across integrations."],
      ["The transformation", "Qiyasi was the company’s first gateway migration. I contributed to introducing a single entry point with Apache APISIX and Keycloak, then extending the same model to other company platforms."],
      ["Impact", "Company platforms can use a shared entry point with common routing, identity checks and OpenAPI contracts. New platforms can follow the same onboarding model."],
    ],
    category: "gateway",
    image: "imgs/proj_qiyasi.webp",
    tech: ["Apache APISIX", "Keycloak", "Microservices", "Swagger/OpenAPI"],
    bullets: [
      "Contributed to the analysis, design, and implementation of the API Gateway layer for a microservices-based platform using Apache APISIX.",
      "Designed API routing strategies, request/response transformation, and service communication between the API Gateway and backend microservices.",
      "Implemented authentication, authorization, and access control with Keycloak and Apache APISIX, including gateway-level API security policies.",
      "Produced technical documentation, architecture diagrams, and API specifications using Swagger/OpenAPI.",
    ],
  },
  {
    id: "taqeem",
    title: "Taqeem",
    subtitle: "Software Testing & API Quality Assurance",
    role: "Software Tester",
    category: "qa",
    image: "imgs/proj_taqeem_qa.webp",
    tech: ["Postman", "Swagger/OpenAPI", "Jira"],
    bullets: [
      "Performed functional, integration, and API testing of RESTful APIs using Postman and Swagger/OpenAPI.",
      "Tested end-to-end payment workflows across different payment scenarios and transaction outcomes.",
      "Validated multi-tenant functionality, including tenant isolation, access control, and data segregation.",
      "Logged and tracked defects in Jira, performed regression testing, and worked with developers and business teams to verify fixes.",
    ],
  },
  {
    id: "ezee-erp",
    title: "Multi-Tenant ERP System",
    subtitle: "Ezee Manager Pro & Tebalink ERP",
    caseStudy: [
      ["The challenge", "Businesses needed a mobile ERP that kept their data separate and supported day-to-day work through unstable connectivity."],
      ["Mobile implementation", "I contributed Flutter features for offline data synchronization, reporting, invoice calculations and PDF and receipt printing. The ERP supports isolated business environments with automatic synchronization."],
      ["Impact", "Users can work online and offline in the mobile ERP. Tebalink ERP and Ezee Manager Pro are linked below."],
    ],
    category: "mobile",
    image: "imgs/proj_ezee_erp.webp",
    tech: ["Flutter", "Dart", "Offline Sync", "PDF Generation"],
    links: [
      { kind: "play", app: "Tebalink ERP", url: "https://play.google.com/store/apps/details?id=com.tebalink.ezee_click_reports" },
      { kind: "appstore", app: "Tebalink ERP", url: "https://apps.apple.com/sa/app/tebalink-erp/id1543597521" },
      { kind: "play", app: "Ezee Manager Pro", url: "https://play.google.com/store/apps/details?id=com.tebalink.ezee_manager_app" },
      { kind: "appstore", app: "Ezee Manager Pro", url: "https://apps.apple.com/us/app/ezee-manager-pro-app/id1570118455" },
    ],
    bullets: [
      "Enhanced a Flutter multi-tenant ERP in which each business runs in an isolated environment with secure data separation, supporting online and offline operation with automatic synchronization.",
      "Built printing and PDF modules, added financial reports, updated invoice calculations, and refined UI/UX and workflows.",
    ],
  },
  {
    id: "saaed-pay",
    title: "Saaed Pay",
    subtitle: "Fintech Mobile Application",
    category: "mobile",
    image: "imgs/proj_saaed_pay.webp",
    tech: ["Flutter", "Dart", "NFC Payments", "NearPay"],
    links: [{ kind: "play", url: "https://play.google.com/store/apps/details?id=sa.saaedpay.app.google" }],
    bullets: [
      "Contributed to migrating the company's payment application from native development to cross-platform Flutter.",
      "Worked on secure digital payments, NFC payments (NearPay integration), wallet management, bill payments, money transfers, and transaction history.",
      "Implemented Arabic and English localization.",
    ],
  },
  {
    id: "ezee-restaurant",
    title: "Ezee Restaurant",
    subtitle: "POS & Restaurant Management System",
    category: "mobile",
    image: "imgs/proj_ezee_pos.webp",
    tech: ["Flutter", "Dart", "SQL Server"],
    links: [{ kind: "play", url: "https://play.google.com/store/apps/details?id=com.tebalink.ezee_resturant&hl=en-US" }],
    bullets: [
      "Built a local restaurant POS system from scratch in Flutter, connected directly to SQL Server without an API layer.",
      "Implemented order processing, billing, table management, and real-time synchronization between kitchen, cashier, and waiter sections.",
      "Added inventory management, receipt printing, data tracking, and offline operation.",
    ],
  },
  {
    id: "ezee-hr",
    title: "Ezee HR",
    subtitle: "Human Resources Management System",
    status: "Testing Phase",
    category: "mobile",
    image: "imgs/proj_ezee_hr.webp",
    tech: ["Flutter", "Dart", "RESTful APIs"],
    links: [{ kind: "github", url: "https://github.com/Ma7moud-Eltantawy/ezee_hr" }],
    bullets: [
      "Built an HR mobile application from scratch in Flutter, using RESTful APIs for real-time data synchronization.",
      "Implemented QR code-based check-in/out, leave requests, attendance reports, employee records, and role-based access control.",
    ],
  },
  {
    id: "ecommerce",
    title: "Multi-Tenant SaaS E-commerce",
    subtitle: "One Mobile Platform, Customized per Client",
    caseStudy: [
      ["The challenge", "Each client needed a mobile storefront with its own identity and layout. Separate implementations would repeat shared commerce work."],
      ["The transformation", "This was the company’s first SaaS model for mobile. I contributed to a shared Flutter foundation and implemented backend-driven customization on the mobile side. The client dashboard manages layout and settings alongside products, orders and payments."],
      ["Impact", "The shared foundation supports client-specific storefronts. Jory Care is a published client app linked below."],
    ],
    category: "mobile",
    image: "imgs/proj_ecommerce.webp",
    tech: ["Flutter", "Dart", "Payment Integration"],
    links: [
      { kind: "play", app: "Jory Care", url: "https://play.google.com/store/apps/details?id=com.jorycare.commercial" },
      { kind: "appstore", app: "Jory Care", url: "https://apps.apple.com/sa/app/jory-care/id6778858095" },
    ],
    bullets: [
      "Built a Flutter multi-tenant e-commerce app in which each client receives a customized version publishable on the app stores, with a private dashboard for products, orders, payments, layout, and settings; Jory Care is a live client app built on the platform.",
      "Integrated secure payments, real-time notifications, smart search, and API syncing, with Arabic and English support.",
    ],
  },
  {
    id: "alfakhra",
    title: "ALFAKHRA",
    subtitle: "Native-to-Flutter migration",
    category: "mobile",
    image: "imgs/proj_alfakhra.webp",
    tech: ["Flutter", "Dart", "Migration"],
    links: [{ kind: "appstore", url: "https://apps.apple.com/sa/app/alfakhera/id1317763515" }],
    bullets: ["First phase of a native-to-Flutter migration for a Saudi men's tailoring company app."],
  },
];

export const OTHER_PROJECTS = [
  {
    title: "Ezee Customer",
    status: "Development Phase",
    desc: "Flutter mobile portal giving client companies' end users real-time account statements and inventory.",
  },
  {
    title: "Illuminate",
    status: "Graduation Project",
    desc: "Flutter app with separate teacher (volunteer) and student versions to help illiterate adults learn reading and writing.",
    links: [{ kind: "github", url: "https://github.com/Ma7moud-Eltantawy/illuminate" }],
  },
  {
    title: "Negozio Store",
    desc: "Flutter e-commerce app using Provider, Google Maps, Firebase Cloud Messaging, and the Alan AI voice assistant.",
    links: [{ kind: "github", url: "https://github.com/Ma7moud-Eltantawy/Negozio-store" }],
  },
];

export const PROJECT_FILTERS = [
  { key: "all", label: "All" },
  { key: "mobile", label: "Mobile" },
  { key: "gateway", label: "API Gateway" },
  { key: "qa", label: "Testing & QA" },
];

export const SPECIALIZATION = {
  title: "Software Development Lifecycle (SDLC) Specialization",
  issuer: "University of Minnesota",
  platform: "Coursera",
  logo: "imgs/logos/umn.png",
  date: "Oct 2026",
  url: "https://www.coursera.org/account/accomplishments/specialization/6FNUY48NQSUY",
  courses: [
    { title: "Software Development Processes and Methodologies", url: "https://www.coursera.org/account/accomplishments/certificate/BNDEGYPNFCAA" },
    { title: "Agile Software Development", url: "https://www.coursera.org/account/accomplishments/certificate/LK8JXJ9EY7HA" },
    { title: "Lean Software Development", url: "https://www.coursera.org/account/accomplishments/certificate/RTXYW99GOBDD" },
    { title: "Engineering Practices for Building Quality Software", url: "https://www.coursera.org/account/accomplishments/records/028M4DVP78GJ" },
  ],
};

export const CERTIFICATIONS = [
  { title: "API Gateway Getting Started", issuer: "AWS Training & Certification", date: "Aug 2026", mark: "AWS", tone: "orange", logo: "imgs/logos/aws.png", url: "https://drive.google.com/file/d/1qsq-gitqQIje4glt2hQfHWQD3onMBW-k/view?usp=sharing" },
  { title: "Foundations of Project Management", issuer: "Google, Coursera", date: "Aug 2023", mark: "G", tone: "blue", logo: "imgs/logos/google.png", url: "https://www.coursera.org/account/accomplishments/verify/AW2G88RPWUBG" },
  { title: "Flutter Clean Architecture (In Arabic)", issuer: "Udemy", date: "May 2023", mark: "U", tone: "purple", logo: "imgs/logos/udemy.png", url: "https://www.udemy.com/certificate/UC-2076ada3-2d25-4dc6-a7f1-655e31e33805/" },
  { title: "The Complete 2022 Flutter & Dart Development Course [Arabic]", issuer: "Udemy", date: "Jul 2022", mark: "U", tone: "purple", logo: "imgs/logos/udemy.png", url: "https://www.udemy.com/certificate/UC-b6fa0c24-4166-4664-a9ba-f9aff3dc830d/" },
  { title: "The Complete Node.js Course (RESTful Web Services with Node.js, Express, and MongoDB)", issuer: "Maharatech", mark: "M", tone: "green", logo: "imgs/logos/maharatech.png" },
  { title: "Introduction to Flutter Development Using Dart", issuer: "The App Brewery", date: "Aug 2020", mark: "AB", tone: "pink", logo: "imgs/logos/appbrewery.png", url: "https://drive.google.com/file/d/1_YxLbZWNSWaBFBSzoT7zFmPmth4G8Kq6/view?usp=sharing" },
];

export const EDUCATION = {
  degree: "Bachelor of Computer Science",
  grade: "Very Good",
  school: "Misr Higher Institute For Commerce & Computers",
  location: "Mansoura, Egypt",
  years: "Oct 2018 – Jul 2022",
};

export const NAV = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "certifications", label: "Certifications" },
  { id: "contact", label: "Contact" },
];
