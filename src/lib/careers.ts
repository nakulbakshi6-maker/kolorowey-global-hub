export interface CareerSection {
  title: string;
  paragraphs?: string[];
  items?: string[];
}

export interface CareerRole {
  slug: string;
  title: string;
  location?: string;
  workingModel?: string;
  engagement?: string;
  experience?: string;
  summary: string;
  responsibilities: string[];
  requirements: string[];
  tagline?: string;
  introSections?: CareerSection[];
  additionalSections?: CareerSection[];
  requirementNote?: string;
  applySubject: string;
  metaTitle: string;
  metaDescription: string;
}

export const CAREERS_EMAIL = "people@kolorowey.com";

export const careerRoles: CareerRole[] = [
  {
    slug: "account-executive-publisher-development-supply-partnerships",
    title: "Account Executive – Publisher Development & Supply Partnerships",
    location: "India, New Delhi",
    workingModel: "Remote",
    engagement: "Full time",
    experience: "1–4 years",
    tagline: "Build Partnerships. Unlock Publisher Revenue. Drive the Next Phase of AdTech Growth.",
    summary:
      "Own publisher partnerships across India and international markets — from prospecting and pitching monetisation solutions to negotiating commercials, closing partnerships and growing accounts.",
    introSections: [
      {
        title: "About Kolorowey",
        paragraphs: [
          "Kolorowey Media is a growing AdTech and programmatic advertising company building a global publisher monetisation and advertising ecosystem. We work with publishers, digital media companies, apps and content platforms to unlock revenue through programmatic advertising, display, video, CTV and other emerging advertising formats.",
          "We are expanding our global supply network and looking for an ambitious, commercially driven professional who can represent Kolorowey confidently, acquire new publisher partnerships and build a strong, sustainable business pipeline.",
        ],
      },
      {
        title: "The Opportunity",
        paragraphs: [
          "This is not a routine sales role. You will be at the forefront of Kolorowey's supply-side business development, building relationships with publishers, digital media networks and app owners across India and international markets.",
          "You will own the partnership journey — from identifying prospects and initiating conversations to pitching monetisation solutions, negotiating commercials, closing partnerships and ensuring long-term account growth.",
        ],
      },
    ],
    responsibilities: [
      "New Business Acquisition: Identify, prospect and onboard publishers, website owners, app developers and digital media networks.",
      "Strategic Partnerships: Build relationships with publisher decision-makers, monetisation heads, revenue managers and business leaders.",
      "Sales Pipeline Management: Maintain a healthy pipeline, manage outreach sequences, track opportunities and consistently move prospects towards closure.",
      "Commercial Negotiations: Lead discussions around revenue shares, CPMs, inventory volumes, monetisation models and partnership agreements.",
      "Market Expansion: Identify new publisher segments, geographies and supply opportunities to expand Kolorowey's global footprint.",
      "Relationship Management: Build lasting partnerships, maintain regular communication and identify opportunities to grow existing accounts.",
      "Internal Collaboration: Work closely with Ad Operations, Demand and Product teams to ensure smooth onboarding and successful monetisation.",
      "Market Intelligence: Track competitor offerings, publisher requirements and industry developments to identify new business opportunities.",
    ],
    requirements: [
      "1–4 years of experience in B2B sales, business development, digital media, AdTech, programmatic advertising or publisher partnerships.",
      "Strong communication, presentation and negotiation skills.",
      "Confidence in pitching solutions to senior decision-makers.",
      "Ability to independently identify prospects, initiate conversations and close business.",
      "A commercially minded individual who understands that sales is about building relationships and delivering measurable business outcomes.",
      "Strong ownership, persistence, curiosity and a hunger to achieve targets.",
      "Familiarity with digital publishers, advertising networks, monetisation platforms, SSPs, DSPs or programmatic advertising will be an advantage.",
    ],
    requirementNote: "Important: We value sales ability, ownership and business acumen over jargon-heavy AdTech knowledge. Candidates with strong B2B sales experience and a willingness to learn the programmatic ecosystem are encouraged to apply.",
    additionalSections: [
      {
        title: "What Makes This Opportunity Exciting?",
        items: [
          "Own Your Market: Take ownership of publisher acquisition and build your own portfolio of strategic accounts.",
          "Performance-Linked Earnings: Competitive compensation with attractive, performance-linked incentives tied to business growth.",
          "Global Exposure: Work with publishers and media businesses across international markets.",
          "Entrepreneurial Environment: Work closely with leadership and directly contribute to the company's growth strategy.",
          "Learn a High-Growth Industry: Develop expertise in AdTech, programmatic advertising, digital monetisation and the global media ecosystem.",
          "Career Progression: Opportunity to grow into Senior Account Executive, Publisher Development Manager and leadership roles as the business scales.",
        ],
      },
      {
        title: "What Success Looks Like",
        paragraphs: ["We are looking for someone who can:"],
        items: [
          "Consistently generate qualified publisher opportunities.",
          "Build and maintain a healthy, well-organised sales pipeline.",
          "Convert prospects into active publisher partnerships.",
          "Deliver quality supply with genuine monetisation potential.",
          "Build strong relationships that translate into recurring business.",
          "Contribute directly to Kolorowey's revenue and supply-side expansion.",
        ],
      },
      {
        title: "Your Growth. Our Ambition.",
        paragraphs: [
          "At Kolorowey, you won't just be selling an advertising solution. You will be building relationships, opening new markets and helping shape a growing AdTech business.",
          "If you are ambitious, persuasive, commercially sharp and excited by the opportunity to build something meaningful, we want to hear from you.",
          "Join Kolorowey. Build Partnerships. Create Impact. Grow With Us.",
        ],
      },
    ],
    applySubject: "Application – Account Executive – Publisher Development & Supply Partnerships",
    metaTitle: "Account Executive – Publisher Development & Supply Partnerships | Kolorowey Careers",
    metaDescription: "Build publisher partnerships at Kolorowey across India and international markets. Explore an Account Executive opportunity for professionals with 1–4 years of experience.",
  },
  {
    slug: "ad-operations-specialist-supply-side",
    title: "Ad Operations Specialist — Supply Side",
    location: "India, New Delhi",
    workingModel: "Hybrid; remote may be considered for the right candidate",
    engagement: "Full-time",
    experience: "2+ years in supply-side AdOps",
    summary:
      "Kolorowey is growing its programmatic supply and demand ecosystem across web, mobile app, CTV, audio, and DOOH. We’re looking for an Ad Operations Specialist to own publisher operations, improve monetization, and help build a scalable supply-side AdOps function.",
    responsibilities: [
      "Manage publisher inventory from onboarding and trafficking through performance monitoring.",
      "Configure, monitor, optimize, and troubleshoot campaigns across ad servers and publisher accounts.",
      "Analyze fill rates, eCPMs, bid requests, win rates, auction performance, and traffic quality to identify revenue opportunities.",
      "Support SSP, DSP, and exchange integrations, including OpenRTB, Prebid, and tag-based setups.",
      "Diagnose delivery and implementation issues with publishers, partners, and engineering.",
      "Document processes and build repeatable AdOps workflows as the company grows.",
    ],
    requirements: [
      "At least 2 years of supply-side AdOps experience managing publisher operations and programmatic integrations.",
      "Hands-on experience with Google Ad Manager, Aniview, AdKernel, Limelight, and XE. SpringServe, Equativ, or similar platforms are a plus.",
      "Strong knowledge of OpenRTB, header bidding, SSPs, DSPs, PMP deals, auction mechanics, and supply path optimization.",
      "Familiarity with video ad technology, including VAST, VPAID, VMAP, OMID, SIMID, IMA SDK, and player integrations.",
      "Confidence troubleshooting ad tags, macros, JavaScript, URL parameters, and network calls using browser developer tools.",
      "Strong spreadsheet skills and a methodical approach to revenue analysis and reporting discrepancies.",
      "Clear communication, ownership, and an interest in solving complex AdTech problems.",
    ],
    requirementNote: "Include relevant AdOps experience and the platforms or integrations you’ve worked with.",
    applySubject: "Application – Ad Operations Specialist – Supply Side",
    metaTitle: "Ad Operations Specialist — Supply Side | Careers at Kolorowey",
    metaDescription:
      "Own supply-side publisher operations at Kolorowey, spanning inventory onboarding, campaign delivery, yield analysis, partner integrations, and technical troubleshooting.",
  },
  {
    slug: "bookkeeper",
    title: "Bookkeeper",
    location: "India, New Delhi",
    workingModel: "Remote-first, with periodic office days as required",
    engagement: "Full-time",
    experience: "6 months to 2 years",
    summary:
      "Kolorowey is looking for a detail-oriented Bookkeeper to manage day-to-day accounting for its India operations and international client transactions. You’ll report to the Head of Finance and help keep our records accurate, compliant, and ready for audit as the business grows.",
    responsibilities: [
      "Record accounts payable and receivable, bank entries, receipts, and payments in INR and foreign currencies.",
      "Reconcile client receipts, bank statements, and payment gateways; account for currency conversion gains, losses, and revaluations.",
      "Coordinate with banks, forex teams, chartered accountants, and auditors on compliance and documentation.",
      "Support GST, TDS, RBI, FEMA, withholding, and statutory reporting requirements.",
      "Work with sales, client success, and operations on invoices, billing, collections, and foreign exchange considerations.",
      "Document bookkeeping processes, improve controls, and automate repetitive work where practical.",
    ],
    requirements: [
      "A degree in Accounting, Finance, or a related field; a bookkeeping certification is preferred.",
      "6 months to 2 years of hands-on bookkeeping experience, including exposure to international transactions and forex.",
      "Knowledge of Indian statutory compliance, including GST and TDS, and the basics of FEMA.",
      "Experience with accounting software such as Tally, QuickBooks, or Xero.",
      "Strong Excel skills, including pivot tables and lookups.",
      "Careful recordkeeping, clear communication, and comfort coordinating with external advisors across time zones when needed.",
    ],
    additionalSections: [
      {
        title: "Compensation",
        paragraphs: [
          "Competitive salary and benefits aligned with experience; details will be discussed during interviews.",
        ],
      },
    ],
    applySubject: "Application – Bookkeeper",
    metaTitle: "Bookkeeper | Careers at Kolorowey",
    metaDescription:
      "Support Kolorowey’s India operations and international client transactions through accurate accounting, multi-currency reconciliation, and compliance coordination.",
  },
  {
    slug: "legal-counsel-adtech-commercial-data-privacy",
    title: "Legal Counsel — AdTech, Commercial & Data Privacy",
    location: "India, New Delhi",
    workingModel: "Remote / hybrid",
    engagement: "Long-term retainer",
    summary:
      "Kolorowey is seeking a commercially minded Legal Counsel to advise its leadership, product, sales, and AdOps teams. You’ll shape agreements, guide privacy and regulatory compliance, and help the business manage risk as it expands its AdTech operations across markets.",
    responsibilities: [
      "Draft, review, and negotiate agreements with publishers, SSPs, DSPs, demand partners, and technology providers.",
      "Structure revenue-share arrangements, insertion orders, and supply-side agreements, including payment, chargeback, and liability terms.",
      "Advise on programmatic supply chain matters, including ads.txt, app-ads.txt, sellers.json, invalid traffic claims, and disputes.",
      "Guide privacy and data practices under applicable frameworks, including India’s DPDP Act, GDPR, and CCPA.",
      "Prepare and review privacy policies, cookie consent frameworks, data processing agreements, and cross-border data arrangements.",
      "Advise on legal issues involving ad serving infrastructure, video monetization, platform integrations, APIs, and intellectual property.",
      "Give leadership practical guidance on partnerships, commercial decisions, and expansion plans.",
    ],
    requirements: [
      "Strong experience in AdTech, SaaS, technology, or media law.",
      "A track record of handling complex commercial contracts and international agreements.",
      "A practical understanding of data privacy requirements and the programmatic advertising supply chain.",
      "The ability to balance legal risk with commercial needs and communicate advice clearly and promptly.",
      "Experience supporting a startup or high-growth company is strongly preferred.",
    ],
    applySubject: "Application – Legal Counsel",
    metaTitle: "Legal Counsel — AdTech, Commercial & Data Privacy | Kolorowey Careers",
    metaDescription:
      "Advise Kolorowey on AdTech commercial agreements, programmatic operations, data privacy, and legal risk in India and internationally.",
  },

];

export const getCareerRole = (slug: string | undefined) =>
  careerRoles.find((role) => role.slug === slug);

export const getApplicationHref = (role: CareerRole) =>
  `mailto:${CAREERS_EMAIL}?subject=${encodeURIComponent(role.applySubject)}`;