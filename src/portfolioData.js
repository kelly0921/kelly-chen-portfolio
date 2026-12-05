export const navItems = [
  { label: 'Home', href: '#explore' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Speaking', href: '#speaking' },
  { label: 'Community', href: '#community' },
  { label: 'Content', href: '#content' },
];

export const pillars = [
  {
    id: 'experience',
    title: 'Experience',
    description: 'Software engineering internships, fellowships, and technical work in financial services and data.',
    href: '#experience',
  },
  {
    id: 'projects',
    title: 'Projects',
    description: 'Startup ideas, fintech experiments, AI-assisted builds, and product prototypes.',
    href: '#projects',
  },
  {
    id: 'speaking',
    title: 'Speaking',
    description: 'Presentations, workshops, panels, ambassador work, and public-facing tech events.',
    href: '#speaking',
  },
  {
    id: 'community',
    title: 'Community',
    description: 'Women in tech, student access, event organizing, mentorship, and opportunity building.',
    href: '#community',
  },
  {
    id: 'content',
    title: 'Content',
    description: 'Informal LinkedIn ideas, newsletter-style posts, and useful resources for students and builders.',
    href: '#content',
  },
];

export const currentFocusNotes = [
  {
    title: 'Engineering at Bloomberg',
    description: 'I write and maintain C++ software for private market securities.',
    action: 'My role at Bloomberg',
    href: '#career',
    image: '/assets/company-bloomberg.png',
    imageWidth: 40,
  },
  {
    title: 'Independent Projects',
    description: 'I build prototypes to try out ideas in AI, payments, and everyday life.',
    action: 'Explore my projects →',
    href: '#projects',
    screenshots: ['writeguard', 'beamcash-checkout', 'tandem'],
    imageAlt: 'WriteGuard’s AI safety interface, BeamCash’s checkout, and Tandem’s dating quiz landing page.',
  },
  {
    title: 'Building a Community for 2027',
    description: 'I’m exploring a community where people can learn together, grow in their careers, and open doors for one another.',
    action: 'The idea for 2027',
    href: '#community-2027',
    image: '/assets/community/new-york-cafe-table.webp',
    imageWidth: 74,
  },
];

export const audiencePathways = [
  {
    title: 'Engineering & building',
    artwork: '/assets/header-projects.webp',
    focus: '84% 53%',
    links: [{ label: 'Experience', href: '#experience' }, { label: 'Projects', href: '#projects' }],
  },
  {
    title: 'Speaking',
    artwork: '/assets/header-speaking-wings.webp',
    focus: '85% 49%',
    links: [{ label: 'Talks & invitations', href: '#speaking' }],
  },
  {
    title: 'Content & collaborations',
    artwork: '/assets/header-content-video.webp',
    focus: '82% 52%',
    links: [{ label: 'Editorial work & partnerships', href: '#content' }],
  },
  {
    title: 'Community',
    artwork: '/assets/header-community.webp',
    focus: '84% 55%',
    links: [{ label: 'Community work & what’s next', href: '#community' }],
  },
];

export const personalityNotes = [
  {
    label: 'I notice',
    text: 'where people get stuck in a flow, then try to make the next step easier.',
  },
  {
    label: 'I build',
    text: 'small systems, payment ideas, portfolio experiments, and AI-assisted workflows.',
  },
  {
    label: 'I test',
    text: 'ideas with real users, feedback loops, and small validation experiments before overbuilding.',
  },
  {
    label: 'I share',
    text: 'opportunities, lessons from tech spaces, and resources students can actually use.',
  },
  {
    label: 'I care about',
    text: 'making technical spaces feel more navigable, human, and possible.',
  },
];

export const experiences = [
  {
    organization: 'Bloomberg',
    logo: '/assets/company-bloomberg.png',
    role: 'Software Engineer',
    context: 'Fixed Income - Private Securities',
    type: 'Full-time',
    dates: 'Jul 2025 - Present',
    location: 'New York, New York, United States · Hybrid',
    skills: ['C++', 'Systems Design'],
  },
  {
    organization: 'Oracle',
    logo: '/assets/company-oracle.png',
    role: 'Software Engineer Intern',
    context: 'Central Bank Digital Currency (CBDC) Capstone Project',
    type: 'Academic capstone · Lehigh',
    dates: 'Jan 2024 - Dec 2024',
    contributions: [
      'Developed a CBDC platform using Oracle Database Blockchain Tables, PL/SQL procedures, and REST APIs, facilitating a scalable and efficient digital currency management system that meets regulatory compliance and enhances transaction processing',
      'Performed benchmarking and performance testing by creating diverse test profiles and stress tests, resulting in a 30% improvement in performance metrics following the implementation of sharding techniques',
    ],
    skills: ['Blockchain'],
  },
  {
    organization: 'JPMorgan Chase & Co.',
    logo: '/assets/company-jpmc.png',
    role: 'Software Engineer Intern',
    context: 'Customer Interaction Utility (CIU)',
    type: 'Internship',
    dates: 'Jun 2024 - Aug 2024',
    location: 'Jersey City, New Jersey, United States · Hybrid',
    contributions: [
      'Developed and implemented a self-service onboarding tool to automate the CIU onboarding event process, reducing risk and operational costs while accelerating time-to-market by cutting onboarding time from hours to mere minutes using React, Spring Boot, Cassandra, and Kafka technologies for frontend, backend integration, and data management',
      'Created a data processing pipeline that dynamically retrieves and validates topic metadata, leading to improved system performance and reliability through enhanced throughput and producer rate insights by utilizing Apache Kafka for real-time data ingestion and incorporating user-defined configurations to optimize the onboarding experience',
    ],
    skills: ['Spring Boot', 'React.js', 'Cassandra', 'Apache Kafka', 'Agile Methodologies', 'Jira', 'API Development'],
  },
  {
    organization: 'Visa',
    logo: '/assets/company-visa.png',
    role: 'Software Engineer Intern',
    type: 'Internship',
    dates: 'May 2023 - Aug 2023',
    location: 'Austin, Texas, United States · Hybrid',
    contributions: [
      'Implemented an approval workflow state machine connected to RESTful APIs with visualization using Spring Boot, Angular, MongoDB, and Swagger, enabling users to track the status of uploaded billing line objects and standardized workflow',
      'Created a reusable Spring Boot library with an API for password encryption and decryption and facilitated code reuse across multiple team applications, enhancing efficiency and maintainability',
    ],
    skills: ['Agile Methodologies', 'Spring Boot', 'MongoDB', 'Jira', 'API Development'],
  },
];

export const projects = [
  {
    slug: 'skanpay',
    previewLabel: 'Redemption storyboard',
    summarySteps: ['Choose a voucher', 'Scan at the register', 'Apply the balance'],
    preview: 'Explore a single checkout where a merchant redeems eligible vouchers or gift credit before collecting the balance.',
    previewAlt: 'SkanPay storyboard showing a voucher, a register QR code, and the redeemed balance.',
    contribution: 'I co-founded SkanPay and researched the handoff at the register. Our storyboard follows one voucher from selection to redemption.',
    availability: 'Public concept site',
    group: 'Startup Concept',
    title: 'SkanPay',
    mark: { text: 'SP', label: 'SkanPay', tone: 'teal' },
    status: 'Public concept site',
    description:
      'A checkout concept that brings payment and redemption into one handoff between shopper and merchant.',
    image: '/assets/project-skanpay-storyboard.png',
    imageAlt:
      'SkanPay storyboard showing rewards cash, merchant voucher redemption, register QR code, and voucher applied to the bill.',
    systemQuestion: 'How can payment and redemption happen in one checkout moment without adding work for the customer or merchant?',
    problem: 'Coupons, gift cards, and payment often split into separate checkout moments.',
    user: 'Merchants and sellers who want checkout and redemption to feel like one flow.',
    role: 'Co-founder, product thinker, payment flow researcher, patent contributor.',
    learned: 'Reducing friction is not just a technical problem. It depends on user flow, trust, onboarding, and merchant behavior.',
    proof: 'The public concept site and voucher storyboard show the proposed handoff from redemption to payment.',
    tags: ['QR payments', 'Product strategy', 'Checkout', 'MVP', 'Fintech'],
  },
  {
    group: 'Experimental Infrastructure',
    title: 'WriteGuard',
    slug: 'writeguard',
    previewLabel: 'Protected operation',
    quickLabel: 'Verification receipt',
    quickContribution: 'I built this receipt to distinguish the checks run against a simulated provider from the checks outside that run.',
    preview: 'When a refund times out, check whether it went through before deciding whether to retry.',
    previewAlt: 'WriteGuard diagram showing a protected operation between an agent and a provider.',
    contribution: 'I built the TypeScript guard and its verification checks. The refund simulation records what happened before the agent retries.',
    quickImage: 'writeguard-receipt',
    quickImageAlt: 'Verification receipt separating passed simulation checks from real-provider checks that were not run.',
    storyFrame: { file: 'writeguard-comparison', label: 'Compare outcomes', alt: 'A simulated lost acknowledgement produces two effects with a blind retry and one with reconciliation.', caption: 'I tested the same lost acknowledgement both ways. The simulated provider recorded two effects with a blind retry and one when the guard checked first.' },
    availability: 'Public source beta · simulated demo',
    mark: { src: '/assets/project-writeguard-mark.svg', label: 'WriteGuard protected operation mark', tone: 'teal' },
    status: 'Public source beta for evaluation',
    description:
      'A TypeScript guard for backend and agent tools that need to recover safely when a payment or another consequential action has an uncertain outcome.',
    image: '/assets/project-writeguard-thumbnail.png',
    imageAlt: 'WriteGuard product thumbnail showing AI-agent execution safety, a protected action pipeline, and a guarded simulation result.',
    systemQuestion: 'How can agent teams trust consequential actions when the external provider outcome becomes uncertain?',
    problem: 'Timed-out external actions can leave agents unsure whether an effect already happened.',
    user: 'AI-agent, MCP, backend, platform, and reliability teams.',
    role: 'Founder, product architect, and founding engineer responsible for the product thesis, architecture, validation strategy, and evidence boundaries.',
    learned: 'AI can recommend safety policy, but trust depends on deterministic approval, generation, verification, durable execution memory, and honest evidence claims.',
    proof: 'The public demo uses a simulated provider. In a separate Stripe test-mode run, an unsafe retry issued two partial refunds. Checking the provider first reduced that to one verified refund.',
    tags: ['AI infrastructure', 'TypeScript', 'GPT-5.6', 'MCP', 'PostgreSQL'],
  },
  {
    group: 'Built and in Progress',
    title: 'BeamCash',
    slug: 'beamcash',
    previewLabel: 'Seller QR sign',
    quickLabel: 'Buyer checkout',
    quickContribution: 'I designed this buyer flow so someone can scan a seller’s sign, choose an amount, and continue to checkout without a BeamCash account.',
    preview: 'Scan a seller’s QR code and pay without a BeamCash account or the seller’s payment app.',
    previewAlt: 'A buyer scanning a BeamCash QR sign at a seller’s table.',
    contribution: 'I built both sides of the checkout prototype. A seller puts out one QR sign, and a buyer scans it to choose an amount.',
    quickImage: 'beamcash-checkout',
    quickImageAlt: 'BeamCash buyer checkout prototype showing the demo seller, amount choices, and checkout button.',
    storyFrame: { file: 'beamcash-confirmation', label: 'Review payment', alt: 'A prototype confirmation screen showing a performer, a ten-dollar amount and a payment method.', caption: 'I added a final check of the seller and amount. The prototype uses test payments.' },
    availability: 'Working prototype · test payments',
    mark: { text: 'BC', label: 'BeamCash', tone: 'gold', src: '/assets/project-beamcash-icon.svg' },
    status: 'QR checkout prototype · Stripe test mode',
    description:
      'A mobile-first QR payment MVP that lets in-person sellers collect through one branded checkout without buyers joining another payment app.',
    image: '/assets/project-beamcash-mobile-seller-dashboard.png',
    imageFit: 'contain',
    imageFrame: 'phone',
    imageAlt: 'BeamCash mobile seller dashboard showing balance, payment activity, and a ready QR code.',
    systemQuestion: 'How can a seller collect from anyone without depending on the buyer having the same payment app?',
    problem: 'Sellers lose payments when buyers lack cash or the same payment app.',
    user: 'Vendors, performers, nonprofits, pop-ups, and donation groups.',
    role: 'Founder, product builder, mobile app developer, and payment UX designer.',
    learned: 'The strongest value is payment reach: buyers and donors should be able to pay without creating another account or matching the seller on the same app.',
    proof: 'The prototype connects seller setup and QR signage to a buyer checkout with Stripe test payments and a local mock fallback.',
    tags: ['React Native', 'Expo', 'TypeScript', 'Stripe', 'QR payments'],
  },
  {
    group: 'Built and in Progress',
    title: 'ApplyFirst',
    slug: 'applyfirst',
    previewLabel: 'Program directory',
    quickLabel: 'Student preferences',
    quickContribution: 'I built the preference filters so a student can choose their class year and the roles they want to follow.',
    preview: 'Follow selective career-launch programs across cycles and get an alert when an official source confirms a relevant opening.',
    previewAlt: 'ApplyFirst opportunity directory with program filters and shortlist actions.',
    contribution: 'I designed the program records and built the directory. Students can filter by class year and save programs before applications open.',
    quickImage: 'applyfirst-preferences',
    quickImageAlt: 'ApplyFirst student preferences for class year and the roles a student wants to follow.',
    storyFrame: { file: 'applyfirst-timing', label: 'Watch openings', alt: 'A directory of selective programs with different opening and deadline statuses.', caption: 'I built source checks that match verified openings and deadlines to saved preferences. This screen shows the timing signals used by the beta alert workflow.' },
    availability: 'Private beta · waitlist open',
    mark: { text: 'AF', label: 'ApplyFirst', tone: 'indigo', src: '/assets/applyfirst-mark.svg' },
    status: 'Invite-code beta · public waitlist',
    description:
      'A private beta that tracks selective career-launch programs across application cycles. Students set preferences once and receive matched opening and deadline alerts.',
    image: '/assets/project-applyfirst-programs-desktop.png',
    imageFit: 'contain',
    imageFrame: 'desktop',
    imageAlt: 'ApplyFirst programs page showing searchable opportunity records, filters, shortlist actions, and status labels.',
    systemQuestion: 'How can early-discovery programs become easier for students to find, track, and act on before the window closes?',
    problem: 'Selective programs often close before students discover them, and their dates change from one cycle to the next.',
    user: 'Early-career technical students tracking internships, fellowships, and prep programs.',
    role: 'Product strategist, frontend MVP builder, data-model designer, and opportunity systems researcher.',
    learned: 'A useful opportunity product is not just a list. It needs timing, eligibility, confidence, verification, and next-action guidance.',
    proof: 'I built the directory, saved preferences, and official-source checks for opening and deadline alerts. Résumé Coach and Conferences are separate development previews within ApplyFirst.',
    tags: ['React', 'Vite', 'Career tech', 'Data modeling', 'Product strategy'],
  },
  {
    group: 'Built and in Progress',
    title: 'Curio',
    slug: 'curio',
    previewLabel: 'Resource library',
    preview: 'Turn saved videos and links into reusable research notes that trace each idea back to its source.',
    previewImage: 'curio-library',
    previewAlt: 'Curio’s mobile library with topic collections and saved research cards.',
    quickImage: 'curio-resource',
    quickImageAlt: 'A saved resource opened in Curio, with the source and researched material together.',
    quickLabel: 'Read a resource',
    quickContribution: 'I kept the original source with the research so a reader can check where a saved idea came from.',
    contribution: 'I built the mobile saving flow and research pipeline. Each resource keeps its sources so I can revisit the evidence behind a saved idea.',
    availability: 'Invite-only beta',
    mark: { text: 'Cu', label: 'Curio', tone: 'teal' },
    status: 'Invite-only private beta',
    description:
      'A mobile-first AI knowledge app that turns saved social videos and links into clear, researched, searchable resources instead of forgotten folders.',
    image: '/assets/project-curio-library-mobile.png',
    imageFit: 'contain',
    imageFrame: 'phone',
    imageAlt: 'Curio mobile Library showing organized learning resources and topic collections.',
    systemQuestion: 'How can saved social content become living knowledge instead of forgotten folders?',
    problem: 'Useful social videos, links, and articles are easy to save but hard to search, verify, connect, or use later.',
    user: 'Mobile-first learners, curious generalists, and early adopters who save useful content across social platforms and the web.',
    role: 'Founder, product designer, and founding engineer across mobile UX, AI workflow, infrastructure, and private-beta scope.',
    learned: 'The real opportunity is not shorter summaries. It is preserving source shape, checking claims when it matters, and merging repeated saves into living resources.',
    proof: 'The invite-only app saves source material, cites research, and resurfaces related ideas. The current web beta uses Google sign-in with Better Auth and Cloudflare D1.',
    tags: ['Consumer AI', 'Expo', 'React Native', 'OpenAI', 'Cloudflare'],
  },
  {
    group: 'Built and in Progress',
    title: 'WebPilot',
    slug: 'webpilot',
    previewLabel: 'Client workspace',
    preview: 'Review AI-generated website recommendations and turn the approved changes into an implementation plan.',
    previewAlt: 'WebPilot workspace with a client brief, review steps, and reusable website context.',
    quickImage: 'webpilot-delivery',
    quickImageAlt: 'WebPilot delivery view with reviewed recommendations and package readiness.',
    quickLabel: 'Review the handoff',
    quickContribution: 'I built the delivery view so a consultant can check what is ready to share and what still needs a decision.',
    contribution: 'I built the intake and review workflow. A consultant can edit AI suggestions and track client requests before handing over a plan.',
    availability: 'Working prototype · paused',
    mark: { text: 'WP', label: 'WebPilot', tone: 'indigo', src: '/assets/project-webpilot-icon.svg' },
    status: 'Local prototype · development paused',
    description:
      'An AI website operations dashboard that turns messy website feedback into a reviewed action plan consultants can actually deliver.',
    image: '/assets/project-webpilot-command-center.png',
    imageFit: 'contain',
    imageAlt: 'WebPilot website command center showing guided workflow steps and reusable website context.',
    systemQuestion: 'How can AI-generated website advice become reviewed, organized, and ready for real implementation?',
    problem: 'Website feedback gets scattered across audits, screenshots, drafts, and unclear next steps.',
    user: 'Consultants, nonprofits, local businesses, and small agencies.',
    role: 'Product strategist, full-stack builder, AI workflow designer, and local MVP validator.',
    learned: 'The value of an AI product is often the workflow around the generation: intake, context, review, client delivery, implementation, and follow-up.',
    proof: 'Structured AI task architecture, prompt versioning, editable outputs, client request tracking, PageSpeed evidence, and local backup/restore workflows.',
    tags: ['Next.js', 'TypeScript', 'OpenAI API', 'Product design', 'AI workflows'],
  },
  {
    group: 'Startup Concept',
    title: 'Tandem',
    slug: 'tandem',
    previewLabel: 'Tandem landing page',
    preview: 'Explore how different ambitions, routines, and plans for the future shape dating compatibility.',
    previewAlt: 'Tandem landing page with the complementary ambition headline and two people talking across a table.',
    quickImage: 'tandem-archetypes',
    quickImageAlt: 'Tandem’s ambition archetypes with examples of different priorities and rhythms.',
    quickLabel: 'Explore the archetypes',
    quickContribution: 'I used archetypes to ask how different kinds of ambition might fit together. The public experiment ends with the quiz and waitlist.',
    contribution: 'I designed the ambition archetypes and built the quiz and waitlist to learn which dating signals New Yorkers care about.',
    availability: 'Public quiz and waitlist · development paused',
    mark: { src: '/assets/tandem-reference-mark-centered.png', label: 'Tandem Connected Intent mark', tone: 'rose' },
    status: 'Public quiz and waitlist · development paused',
    description:
      'A NYC dating experiment for ambitious singles in their 20s, testing whether ambition type, lifestyle rhythm, risk tolerance, and future direction can become meaningful dating signals.',
    image: '/assets/project-tandem-how-it-works-section.png',
    imageFit: 'contain',
    imageAlt: 'Tandem landing page hero for Dating for Complementary Ambition.',
    systemQuestion: 'How can a dating experience match people by complementary ambition, lifestyle rhythm, and future direction?',
    problem: 'Dating apps rarely capture life stage, ambition rhythm, or complementary partner energy.',
    user: 'Ambitious NYC singles ages 21-30 testing a more intentional match signal.',
    role: 'Product strategist, validation MVP builder, brand direction lead, and archetype-system designer.',
    learned: 'For consumer products, validation should test trust, emotional framing, and demand before building accounts, matching, chat, or app infrastructure.',
    proof: 'The public site includes the Ambition Archetype quiz and waitlist. I wired up the Tally form, local CSV/JSON fallback, and events for quiz and waitlist activity.',
    tags: ['Validation MVP', 'Landing page', 'Ambition archetypes', 'Tally', 'Consumer research'],
  },
  {
    slug: 'commit', title: 'Commit', group: 'Group purchasing',
    mark: { text: 'C', label: 'Commit', tone: 'gold' },
    availability: 'Hackathon prototype · PayPal Sandbox',
    preview: 'Match a group’s individual constraints, agree on one version of the terms, and authorize each share separately in PayPal Sandbox.',
    previewLabel: 'Shared proposal',
    previewAlt: 'Commit’s demo cabin quote lists the items and costs for four people.',
    contribution: 'I built a group proposal that turns individual needs into an itemized agreement. This cabin quote uses fictional inventory.',
    quickLabel: 'Personal share', quickImage: 'commit-acceptance',
    quickImageAlt: 'A participant can see their own share, private maximum and acceptance checkbox.',
    quickContribution: 'I separated accepting a share from approving a payment. Each person sees their own limits and the same itemized terms.',
    storyFrame: { file: 'commit-accepted', label: 'Track consent', alt: 'Two of four demo participants have accepted the current agreement.', caption: 'I tied consent to the exact version of the proposal. The group can see who has accepted before a separate sandbox payment approval.' },
    status: 'Submitted hackathon prototype · frozen for judging',
    description: 'Commit compares options against each person’s constraints. Everyone accepts the same version of the proposal, then separately authorizes their own sandbox payment.',
    image: '/assets/project-previews/large/commit.webp', imageFit: 'contain', imageFrame: 'phone',
    imageAlt: 'An itemized quote in the Commit sandbox group purchase flow.',
    problem: 'A group can agree on the outing and still disagree about price, rooms, or who pays for what.',
    user: 'Groups comparing a shared purchase and merchants preparing an offer.',
    role: 'I built the group agreement flow, deterministic ranking, and sandbox payment coordination.',
    proof: 'The demo binds each acceptance to a versioned proposal. PayPal Sandbox exercises authorization separately from capture. The demo uses fictional inventory.',
    learned: 'The agreement has to say exactly what each person accepted before the group can move forward.',
    tags: ['TypeScript', 'SQLite', 'PayPal Sandbox'],
  },
];

export const projectActions = {
  Commit: { label: 'View the source', href: 'https://github.com/kelly0921/Commit', body: 'Explore the group purchase prototype and its documented sandbox boundaries.' },
  SkanPay: {
    body:
      'SkanPay has a public website for the QR payment and redemption concept. It is useful context for merchants, fintech builders, and people thinking about checkout friction.',
    label: 'Visit SkanPay',
    href: 'https://skanpay.us/',
  },
  BeamCash: {
    previewLabel: 'Email about seller testing',
    body:
      'If you sell, perform, vend, collect donations, or run pop-ups in person, I am looking for feedback on a QR checkout buyers can use without matching your payment app.',
    primaryLabel: 'Ask about seller testing',
    primaryHref: 'mailto:kellychenmeiyi@gmail.com?subject=I%20want%20to%20try%20BeamCash',
    secondaryLabel: 'Learn More',
    secondaryHref: '#beamcash',
  },
  WebPilot: {
    previewLabel: 'Discuss the prototype',
    body:
      'If your nonprofit, local business, or community organization has scattered website feedback, WebPilot is built to turn it into a reviewed revamp plan.',
    primaryLabel: 'Discuss the WebPilot prototype',
    primaryHref: 'mailto:kellychenmeiyi@gmail.com?subject=Website%20revamp%20with%20WebPilot',
    secondaryLabel: 'Learn More',
    secondaryHref: '#webpilot',
  },
  WriteGuard: {
    body:
      'WriteGuard is a Build Week MVP for teams evaluating AI-agent workflows that perform consequential external actions. It is ready for external evaluation, not production-certified.',
    primaryLabel: 'Evaluate WriteGuard',
    primaryHref: 'mailto:kellychenmeiyi@gmail.com?subject=WriteGuard%20external%20evaluation',
    secondaryLabel: 'View the public source',
    secondaryHref: 'https://github.com/kelly0921/writeguard',
  },
  Tandem: {
    previewLabel: 'Visit the quiz and waitlist',
    body:
      'Tandem is live as a validation site with a landing page, Ambition Archetype quiz, and waitlist flow for ambitious NYC singles. It is not a full dating app yet.',
    primaryLabel: 'Join Tandem Waitlist',
    primaryHref: 'https://tandem-dating.pages.dev/tandem/',
  },
  ApplyFirst: {
    previewLabel: 'Join the waitlist',
    body:
      'Explore the program directory or join the waitlist for private-beta preferences and alerts.',
    primaryLabel: 'Join ApplyFirst Waitlist',
    primaryHref: 'https://applyfirst-careers.pages.dev/#waitlist',
    secondaryLabel: 'View Product Details',
    secondaryHref: '#applyfirst',
  },
  Curio: {
    previewLabel: 'Ask about the private beta',
    body:
      'Curio is an invite-only private beta. The public portfolio surface is the case study, not the protected processor or an App Store release.',
    primaryLabel: 'View Case Study',
    primaryHref: '#curio',
    secondaryLabel: 'Discuss Curio Beta',
    secondaryHref: 'mailto:kellychenmeiyi@gmail.com?subject=Curio%20private%20beta',
  },
};

export const writeGuardCaseStudy = {
  eyebrow: 'WriteGuard',
  title: 'Execution Safety for Consequential AI Actions',
  subtitle:
    'A TypeScript developer-infrastructure layer that helps agent teams turn consequential MCP tools into explicitly approved, deterministically generated, and independently verified integrations.',
  status: 'Public source beta · sandbox evaluation',
  role: 'Founder, product architect, and founding engineer',
  stack: ['TypeScript', 'Node.js', 'GPT-5.6', 'OpenAI Responses API', 'MCP TypeScript SDK', 'PostgreSQL', 'Zod', 'Vitest'],
  valuePitch: {
    eyebrow: 'For agent teams moving from recommendations to actions',
    title: 'Let AI help analyze risk, but keep authority deterministic.',
    body:
      'WriteGuard separates model recommendations, developer approval, typed generation, independent verification, and runtime enforcement so one intended action does not become repeated real-world effects.',
    audience: ['MCP Tools', 'AI Platform Teams', 'Backend Engineers', 'Stripe Refund Workflows', 'Agentic Commerce'],
    storyboard: [
      {
        mark: '01',
        label: 'Analyze',
        title: 'Recommendations are not authority',
        text: 'GPT-5.6 can recommend consequential-write classification, identity fields, risks, redaction fields, and failure scenarios, but it cannot approve policy.',
      },
      {
        mark: '02',
        label: 'Approve',
        title: 'Developer approval binds the policy',
        text: 'The approved operation identity, reconciliation strategy, redaction fields, and supported failures are bound to validated source artifacts.',
      },
      {
        mark: '03',
        label: 'Verify',
        title: 'Generated work must prove itself',
        text: 'WriteGuard verifies inventory, digests, provenance, imports, compilation, provider boundaries, receipts, and controlled failure tests before integration.',
      },
    ],
  },
  systemLens: {
    eyebrow: 'Product Thesis',
    title: 'The Missing Layer Is Execution Memory',
    body:
      'Permission checks say whether an agent may act. WriteGuard records what happened after the action starts.',
    items: [
      {
        label: 'Business Operation Identity',
        text: 'A new tool-call ID can still point to the same refund, message, order, or access change.',
      },
      {
        label: 'Explicit Uncertainty',
        text: 'UNKNOWN means the provider may have acted, so the next move is evidence, not another write.',
      },
      {
        label: 'Evidence Boundaries',
        text: 'Receipts separate simulated behavior, passed checks, limitations, and not-run provider validation.',
      },
    ],
  },
  overview:
    'WriteGuard is a TypeScript execution-safety layer for consequential actions performed by AI agents. It gives applications the execution memory needed to carry one intent across retries, concurrency, crashes, and uncertain provider outcomes.',
  overviewEyebrow: 'Overview',
  overviewTitle: 'One Intent, Reviewable Execution',
  problem:
    'A concrete example: Stripe can create a refund before the worker loses the response. If the agent retries without execution memory, one approved refund can become two. The same risk applies to emails, orders, bookings, and access changes.',
  problemEyebrow: 'Why It Matters',
  problemTitle: 'Trusting Agents to Act',
  whatIBuilt: [
    'MCP-style tools normalized into runtime-validated contracts.',
    'Optional GPT-5.6 analysis for identity fields, risks, reconciliation constraints, sensitive fields, and missing information.',
    'Approval gates so model recommendations cannot silently become executable policy.',
    'Typed wrapper generation, manifests, content digests, provider boundaries, and failure tests with zero OpenAI calls during standard generation.',
    'Verification receipts for inventory, provenance, imports, compilation, provider boundaries, limitations, and optional controlled tests.',
    'Runtime coordination for stable operation identity, UNKNOWN outcomes, reconciliation, postconditions, and redacted evidence.',
  ],
  buildLabels: ['Tool Contracts', 'AI Analysis', 'Approval Gate', 'Typed Generation', 'Verification', 'Execution Memory'],
  buildSummary:
    'The build is organized as an execution-safety pipeline: understand the tool, review the policy, generate typed code, verify the artifact, and coordinate the runtime outcome.',
  buildSummaryLabel: 'Execution Model',
  decisionEyebrow: 'Product Logic',
  decisionTitle: 'Where AI Stops',
  decisionIntro:
    'WriteGuard does not try to become a general agent framework. It focuses on the boundary where agent intent becomes a real-world operation.',
  productDecisions: [
    {
      title: 'Separate recommendation from authority',
      text: 'GPT-5.6 can help interpret tool semantics, but developer approval owns the final identity, reconciliation strategy, redaction fields, and supported failures.',
    },
    {
      title: 'Use business identity',
      text: 'The protected operation identity comes from the intended business effect, not a transient framework call ID that may change after replay.',
    },
    {
      title: 'Preserve uncertainty',
      text: 'A timeout after provider success is not ordinary failure. UNKNOWN keeps the system conservative until evidence can close the operation.',
    },
    {
      title: 'Make evidence honest',
      text: 'Receipts distinguish static verification, simulated behavior, limitations, not-run real providers, and production readiness instead of hiding gaps behind one green check.',
    },
    {
      title: 'Sequence the product deliberately',
      text: 'A dashboard, hosted control plane, billing, and team workflows should follow external developer demand, not precede the integration workflow.',
    },
  ],
  technicalHighlights: [
    'Package split across core runtime, optional GPT-5.6 analyzer, and deterministic generator.',
    'GPT-5.6 stays in recommendation-only design-time analysis; generation and runtime make zero OpenAI calls.',
    'PostgreSQL-backed state coordinates retries, concurrency, UNKNOWN outcomes, reconciliation, receipts, and redacted tracing.',
    'Packed refund and email pilots run without API keys, provider keys, PostgreSQL, Docker, or workspace-only imports.',
    'The August public beta passed 173 unit tests and 20 integration tests. A separate Stripe test-mode run produced two partial refunds with an unsafe retry and one verified refund with the guard.',
    'Current refund evidence is simulated. Stripe MCP refund and Stripe Link CLI test-mode pilots are planned provider-specific integrations, not current production claims.',
  ],
  heroImage: {
    title: 'Execution Safety Preview',
    src: '/assets/project-writeguard-thumbnail.png',
    alt: 'WriteGuard product preview showing execution safety for consequential AI actions, a protected action pipeline, and sandbox validation.',
    kind: 'diagram',
  },
  images: [
    {
      title: 'Product Journey',
      src: '/assets/project-writeguard-product-journey.png',
      alt: 'WriteGuard product journey showing tool analysis, developer review, approval, deterministic generation, verification, and integration.',
      caption: 'The product path separates recommendation, approval, generation, verification, and integration.',
      fit: 'contain',
      kind: 'diagram',
    },
    {
      title: 'Unsafe vs Guarded',
      src: '/assets/project-writeguard-unsafe-vs-guarded.png',
      alt: 'Sandbox demo comparison showing unsafe retry creating two external effects while WriteGuard uses stable business-operation identity to reconcile before another provider write.',
      caption: 'The simulated demo shows why the retry decision matters: unsafe retry repeats the external effect; guarded execution resolves one verified operation.',
      fit: 'contain',
      kind: 'diagram',
    },
    {
      title: 'Verification Receipt',
      src: '/assets/project-writeguard-verification-receipt.png',
      alt: 'WriteGuard verification receipt showing passed evidence, limitations, and not-run real-provider checks.',
      caption: 'This receipt records the simulated checks and identifies which provider checks were outside this run.',
      fit: 'contain',
      kind: 'diagram',
    },
  ],
  galleryImages: [
    {
      title: 'Product Journey',
      src: '/assets/project-writeguard-product-journey.png',
      alt: 'WriteGuard product journey showing tool analysis, developer review, approval, deterministic generation, verification, and integration.',
      caption: 'Tool -> Analyze -> Review -> Approve -> Generate -> Verify -> Integrate.',
      fit: 'contain',
      kind: 'diagram',
    },
    {
      title: 'Unsafe vs Guarded',
      src: '/assets/project-writeguard-unsafe-vs-guarded.png',
      alt: 'Sandbox demo comparison showing unsafe retry creating two external effects while WriteGuard uses stable business-operation identity to reconcile before another provider write.',
      caption: 'The evidence shown here is simulated and labeled, not real-provider certification.',
      fit: 'contain',
      kind: 'diagram',
    },
    {
      title: 'Verification Receipt',
      src: '/assets/project-writeguard-verification-receipt.png',
      alt: 'WriteGuard verification receipt showing passed evidence, limitations, and not-run real-provider checks.',
      caption: 'Passed checks, limitations, and not-run evidence stay visually separate.',
      fit: 'contain',
      kind: 'diagram',
    },
  ],
  galleryStyle: 'storyboard',
  storyboardScenes: [
    {
      label: 'Design-time safety',
      title: 'Separate AI Recommendation From Approval',
      caption:
        'The project journey shows the safer path: analyze the tool, review the recommendation, approve the policy, generate typed code, verify the artifact, then integrate.',
      layout: 'wide',
      images: [
        {
          title: 'Product Journey',
          src: '/assets/project-writeguard-product-journey.png',
          alt: 'WriteGuard product journey showing tool analysis, developer review, approval, deterministic generation, verification, and integration.',
          fit: 'contain',
          kind: 'diagram',
        },
      ],
    },
    {
      label: 'Sandbox behavior',
      title: 'Compare Unsafe Retry Against Guarded Execution',
      caption:
        'The demo comparison makes the technical risk visible: retrying without operation memory can repeat the effect; guarded execution reconciles before acting again.',
      layout: 'wide',
      images: [
        {
          title: 'Unsafe vs Guarded',
          src: '/assets/project-writeguard-unsafe-vs-guarded.png',
          alt: 'Sandbox demo comparison showing unsafe retry creating two external effects while WriteGuard uses stable business-operation identity to reconcile before another provider write.',
          fit: 'contain',
          kind: 'diagram',
        },
      ],
    },
    {
      label: 'Evidence boundary',
      title: 'Show What Passed, What Is Simulated, and What Is Not Run',
      caption:
        'The receipt keeps validation honest by separating passed checks, simulated behavior, limitations, and real-provider work that still needs external testing.',
      layout: 'wide',
      images: [
        {
          title: 'Verification Receipt',
          src: '/assets/project-writeguard-verification-receipt.png',
          alt: 'WriteGuard verification receipt showing passed evidence, limitations, and not-run real-provider checks.',
          fit: 'contain',
          kind: 'diagram',
        },
      ],
    },
  ],
  screenshotEyebrow: 'Build Week Evidence',
  screenshotTitle: 'Product Journey, Simulation, and Verification Receipts',
  demo: {
    eyebrow: 'Terminal Demo',
    title: 'Credential-Free Evaluation Walkthrough',
    body:
      'The demo walks through the packaged evaluation path and shows how WriteGuard presents simulated behavior, verification output, and limitations without requiring API keys or provider credentials.',
    label: 'Watch Terminal Demo',
    href: 'https://drive.google.com/file/d/1872qjbUBbyZ1tifOpQ0uvWiPesabtdjU/view?usp=drivesdk',
  },
  buildEyebrow: 'Implementation',
  buildTitle: 'What The Build Proves',
  technicalEyebrow: 'Runtime Logic',
  technicalTitle: 'How WriteGuard Handles Execution Uncertainty',
  technicalSummary:
    'The runtime model complements the design-time approval flow. It is the part that preserves one intended business operation when retries, crashes, concurrency, or provider uncertainty make the outcome ambiguous.',
  technicalFlow: [
    {
      label: 'Identity',
      title: 'Bind calls to one operation',
      text: 'Repeated tool calls can point back to one intended refund, message, order, booking, deployment, or access change.',
    },
    {
      label: 'Uncertainty',
      title: 'Preserve UNKNOWN outcomes',
      text: 'If the provider may have acted, the next move is reconciliation where supported, not another consequential attempt.',
    },
    {
      label: 'Closure',
      title: 'Close with evidence',
      text: 'The operation closes as confirmed, failed, or needs review with redacted evidence and limitations attached.',
    },
  ],
  lessons: [
    'The hardest design decision was deciding where AI should stop: semantic analysis can be useful, but trusted runtime policy needs explicit approval and deterministic verification.',
    'Agent reliability is an execution-semantics problem as well as a model-reasoning problem.',
    'Provider idempotency works only when the application chooses and durably reuses the correct logical operation identity.',
    'Cross-platform, packed-package, and clean-consumer validation reveal integration problems that workspace-only tests miss.',
    'A green check is only useful when it says what actually passed, what was simulated, what has limitations, and what has not been run.',
  ],
  nextSteps: [
    'Verify the intended package namespace before registry distribution. The public source and evaluation instructions are available on GitHub.',
    'Validate onboarding with unaffiliated agent and backend developers instead of treating automated command runtime as customer onboarding time.',
    'Extend sandbox evaluation beyond the verified Stripe test-mode refund scenario to other operations and failure patterns.',
  ],
  ctaTitle: 'Interested in Evaluating WriteGuard?',
  ctaBody:
    'I am looking for focused external feedback from developers building TypeScript agent workflows, MCP tools, or backend integrations with consequential external actions. WriteGuard is a Build Week MVP and not production-certified.',
  ctaLabel: 'Evaluate WriteGuard',
  ctaHref: 'mailto:kellychenmeiyi@gmail.com?subject=WriteGuard%20external%20evaluation',
};

export const beamCashCaseStudy = {
  eyebrow: 'BeamCash',
  title: 'QR Payments for Sellers',
  subtitle:
    'A mobile-first MVP for sellers, performers, vendors, and donation-based groups accepting in-person payments.',
  status: 'Working checkout prototype · test payments',
  role: 'Founder, product builder, mobile app developer, and payment UX designer',
  stack: ['React Native', 'Expo', 'TypeScript', 'Stripe test mode', 'QR generation', 'Express', 'SQLite'],
  heroImage: {
    title: 'Seller Dashboard',
    src: '/assets/project-beamcash-mobile-seller-dashboard.png',
    alt: 'BeamCash mobile seller dashboard showing available balance, payment activity, readiness, and QR access.',
    kind: 'mobile',
  },
  valuePitch: {
    title: 'Collect from people outside your payment app.',
    body:
      'BeamCash gives sellers and donation groups one public QR checkout buyers can use without creating a BeamCash account or matching the seller on Venmo, Zelle, Cash App, or another peer-to-peer app.',
    audience: ['Vendors', 'Performers', 'Pop-ups', 'Nonprofits', 'Donation Groups'],
    storyboard: [
      {
        mark: '01',
        label: 'Seller',
        title: 'Set one checkout destination',
        text: 'Choose the pay, tip, or give mode and display one BeamCash QR at the table, booth, performance, or fundraiser.',
      },
      {
        mark: '02',
        label: 'Buyer',
        title: 'Scan without joining another app',
        text: 'The buyer or donor opens checkout, sees who they are paying, and chooses an amount without creating a BeamCash account.',
      },
      {
        mark: '03',
        label: 'Follow-through',
        title: 'Keep the payment handoff organized',
        text: 'The seller keeps QR access, payout readiness, payment state, and activity in one place instead of juggling handles and screenshots.',
      },
    ],
  },
  systemLens: {
    eyebrow: 'Design Lens',
    title: 'What I Was Testing',
    body:
      'BeamCash is not only a QR-code interface. It is a small test of whether the payment handoff can become more flexible for the seller while staying almost invisible to the buyer.',
    items: [
      {
        label: 'Buyer Layer',
        text: 'The buyer should scan, recognize the seller, choose an amount, and leave without learning a new payment app.',
      },
      {
        label: 'Seller Layer',
        text: 'The seller needs one reusable QR destination, clear activity, and enough setup to look prepared without running a full point-of-sale system.',
      },
      {
        label: 'Infrastructure Layer',
        text: 'The MVP keeps test payments, checkout state, payout readiness, and future processor integration separated so the product can grow safely.',
      },
    ],
  },
  overview:
    'A buyer is standing at a market stall, ready to pay. Asking them to download the seller’s app can end the sale. I built the prototype around what someone can do from their phone’s browser.',
  overviewEyebrow: 'Why I Built This',
  overviewTitle: 'Let Anyone Pay from One QR',
  problem:
    'Cash, Venmo, Zelle, and app-specific payment handles all depend on what the buyer already has. BeamCash is designed around an accountless buyer checkout while still giving the seller a clear payment profile, public QR sign, mode-aware payment language, payout readiness, and dashboard activity.',
  problemEyebrow: 'What Improves',
  problemTitle: 'Remove the Same-App Requirement',
  whatIBuilt: [
    'Seller profile setup for business type, photo, category, intro, and payment message.',
    'Dashboard for balance, recent activity, QR access, and payout readiness.',
    'Mode-aware QR signage that changes language by seller type: pay, tip, or give.',
    'Buyer checkout with seller identity, preset/custom amounts, and confirmation.',
    'Express and SQLite backend with Stripe test-mode checkout and a local mock fallback.',
  ],
  buildLabels: ['Seller Setup', 'Dashboard', 'QR Signage', 'Buyer Checkout', 'Payment Architecture'],
  buildSummary:
    'The build connects seller setup, public QR display, accountless buyer checkout, and payment-readiness states into one in-person payment flow.',
  buildSummaryLabel: 'Payment Flow',
  decisionEyebrow: 'Product Logic',
  decisionTitle: 'Why It Works This Way',
  productDecisions: [
    {
      title: 'Accountless Buyer Checkout',
      text: 'The buyer side should stay lightweight: scan the QR, see the seller, choose an amount, and pay without needing a BeamCash account or the seller\'s preferred payment app.',
    },
    {
      title: 'Seller Setup Stays Lightweight',
      text: 'The seller flow collects enough identity, mode, and payout context to generate a useful QR checkout without making small sellers set up a full point-of-sale system first.',
    },
    {
      title: 'Processor Underneath, BeamCash in Front',
      text: 'The product should feel like a simple BeamCash checkout while a payment processor handles the secure transaction and payout infrastructure underneath.',
    },
    {
      title: 'Testing the Payment Flow',
      text: 'Stripe test mode exercises PaymentSheet and web checkout. Mock services support local development without provider credentials.',
    },
  ],
  technicalHighlights: [
    'Expo Router mobile app structure with TypeScript models for merchants, payments, payouts, and notifications.',
    'QR generation and public checkout-link direction for printable or shareable seller signage.',
    'Buyer amount selection feeds Stripe PaymentSheet on mobile and Stripe Elements on the web in test mode.',
    'Backend setup and local persistence layer for MVP development without requiring production hosting too early.',
    'Payment alerts settings for future push and voice notification concepts.',
  ],
  images: [
    {
      title: 'Seller Dashboard',
      src: '/assets/project-beamcash-mobile-seller-dashboard.png',
      alt: 'BeamCash mobile seller dashboard showing available balance, payment activity, readiness, and QR access.',
      caption: 'The mobile app keeps seller readiness, payment activity, and the BeamCash QR code in one place.',
      kind: 'mobile',
    },
    {
      title: 'Buyer Checkout',
      src: '/assets/project-beamcash-mobile-buyer-checkout.png',
      alt: 'BeamCash mobile buyer checkout showing seller identity, suggested amounts, and payment context.',
      caption: 'The buyer sees who they are paying, chooses an amount, and can continue without creating a BeamCash account.',
      kind: 'mobile',
    },
    {
      title: 'Seller Code',
      src: '/assets/project-beamcash-mobile-seller-code.png',
      alt: 'BeamCash mobile seller QR screen showing a branded payment code for in-person checkout.',
      caption: 'The seller can display one branded QR for pay, tip, or donation moments.',
      kind: 'mobile',
    },
    {
      title: 'Seller Entry',
      src: '/assets/project-beamcash-mobile-home.png',
      alt: 'BeamCash mobile home screen with seller-focused entry actions.',
      caption: 'The entry screen stays seller-first: create a BeamCash code or return to an existing one.',
      kind: 'mobile',
    },
    {
      title: 'Web Checkout',
      src: '/assets/project-beamcash-web-checkout.png',
      alt: 'BeamCash web checkout showing a branded browser payment flow after a QR scan.',
      caption: 'The QR opens a lightweight web checkout so buyers do not have to install or join BeamCash.',
      fit: 'zoom',
    },
    {
      title: 'Web Seller Dashboard',
      src: '/assets/project-beamcash-web-seller-dashboard.png',
      alt: 'BeamCash web seller dashboard showing balance, payment activity, and QR access.',
      caption: 'The web dashboard shows the same seller payment hub at a larger screen size.',
      fit: 'contain',
    },
  ],
  galleryStyle: 'storyboard',
  galleryImages: [
    {
      title: 'Prepare The Seller Hub',
      src: '/assets/project-beamcash-mobile-seller-dashboard.png',
      alt: 'BeamCash mobile seller dashboard showing available balance, payment activity, readiness, and QR access.',
      caption: 'A seller keeps balance context, QR access, recent activity, and payout readiness in one place before taking payments.',
      kind: 'mobile',
    },
    {
      title: 'Display One QR',
      src: '/assets/project-beamcash-mobile-seller-code.png',
      alt: 'BeamCash mobile seller QR screen showing a branded payment code for in-person checkout.',
      caption: 'The seller can show one branded QR for pay, tip, fundraiser, donation, booth, table, or performance moments.',
      kind: 'mobile',
    },
    {
      title: 'Scan Into Checkout',
      src: '/assets/project-beamcash-mobile-buyer-checkout.png',
      alt: 'BeamCash mobile buyer checkout showing seller identity, suggested amounts, and payment context.',
      caption: 'The buyer sees who they are paying, chooses a preset or custom amount, and never needs a BeamCash account.',
      kind: 'mobile',
    },
    {
      title: 'Pay In The Browser',
      src: '/assets/project-beamcash-web-checkout.png',
      alt: 'BeamCash web checkout showing a branded browser payment flow after a QR scan.',
      caption: 'The QR opens a lightweight web checkout so the flow works even when the buyer does not share the same payment app.',
      fit: 'zoom',
    },
    {
      title: 'Track The Payment Flow',
      src: '/assets/project-beamcash-web-seller-dashboard.png',
      alt: 'BeamCash web seller dashboard showing balance, payment activity, and QR access.',
      caption: 'The seller dashboard keeps activity, QR access, and payment readiness organized after the in-person moment.',
      fit: 'contain',
    },
  ],
  storyboardScenes: [
    {
      label: 'Seller side',
      title: 'Display One QR Where Buyers Can See It',
      caption:
        'The seller turns the app-generated QR into a visible payment moment at the booth, table, fundraiser, or performance.',
      layout: 'wide-phone',
      images: [
        {
          title: 'Vendor Display',
          src: '/assets/project-beamcash-vendor-display-moment.png',
          alt: 'Seller table with a QR payment sign displayed where buyers can scan it.',
          kind: 'physical',
        },
        {
          title: 'QR Screen',
          src: '/assets/project-beamcash-mobile-seller-code.png',
          alt: 'BeamCash mobile seller QR screen showing a branded payment code for in-person checkout.',
          kind: 'mobile',
        },
      ],
    },
    {
      label: 'In-person scan',
      title: 'Scan The Seller QR',
      caption:
        'The buyer uses their own phone camera to scan the seller QR, then lands in a checkout flow without creating a BeamCash account.',
      layout: 'scan-phone',
      images: [
        {
          title: 'QR Scan Moment',
          src: '/assets/project-beamcash-scan-moment.png',
          alt: 'Buyer holding a phone to scan a seller QR payment sign at an in-person seller table.',
          kind: 'physical',
        },
        {
          title: 'Buyer Checkout',
          src: '/assets/project-beamcash-mobile-buyer-checkout.png',
          alt: 'BeamCash mobile buyer checkout showing seller identity, suggested amounts, and payment context.',
          kind: 'mobile',
        },
      ],
    },
    {
      label: 'Seller follow-up',
      title: 'Track Activity After The Moment',
      caption:
        'After the buyer pays, the seller returns to the mobile dashboard for activity, QR access, and payment readiness.',
      layout: 'phone-single',
      images: [
        {
          title: 'Seller Dashboard',
          src: '/assets/project-beamcash-mobile-seller-dashboard.png',
          alt: 'BeamCash mobile seller dashboard showing available balance, payment activity, readiness, and QR access.',
          kind: 'mobile',
        },
      ],
    },
  ],
  galleryStyle: 'storyboard',
  workflowImage: {
    src: '/assets/project-beamcash-product-flow.svg',
    alt: 'BeamCash product flow from seller setup to QR checkout and payment confirmation.',
  },
  workflowStandalone: true,
  screenshotEyebrow: 'How It Works',
  screenshotTitle: 'Buyer and Seller Workflow',
  technicalTitle: 'Built for Accountless QR Checkout',
  lessons: [
    'The strongest BeamCash value is reach: sellers can collect from buyers or donors who do not share the same payment app.',
    'Seller identity and branded signage still matter, but they support the accountless checkout flow instead of being the main selling point.',
    'A payment MVP needs clean boundaries between test flows, future processor integrations, payout readiness, and legal production requirements.',
  ],
  nextSteps: [
    'Test whether sellers can explain the checkout to a new customer from the printed sign alone.',
    'Add production hosting, authentication, public checkout URLs, image storage, and real Stripe configuration when ready.',
    'Test the flow with real sellers, performers, and donation groups to validate whether accountless checkout increases completed payments.',
  ],
  ctaTitle: 'Want to Try BeamCash?',
  ctaBody:
    'I am looking for sellers, vendors, performers, local groups, nonprofits, and donation-based teams who want to try or give feedback on an accountless QR checkout flow.',
  ctaLabel: 'Ask about seller testing',
  ctaHref: 'mailto:kellychenmeiyi@gmail.com?subject=I%20want%20to%20try%20BeamCash',
};

export const applyFirstCaseStudy = {
  eyebrow: 'ApplyFirst',
  developmentPreviews: [
    { title: 'Résumé Coach', stage: 'Development preview', text: 'Review comments beside a résumé, accept individual edits, and export a revised PDF or Word document.' },
    { title: 'Conferences', stage: 'Private staging', text: 'Compare conferences, decide whether to attend, and save a field plan for preparation and follow-up.' },
  ],
  previewEvidence: { src: '/assets/project-applyfirst-resume-coach.webp', alt: 'The Résumé Coach development screen anchors a comment to a specific bullet on a fictional student résumé.' },
  title: 'Early-Career Opportunity System',
  subtitle:
    'A private-beta app that helps students discover, track, and prepare for high-signal programs before applications open.',
  status: 'Private beta · public waitlist',
  role: 'Product strategist, frontend MVP builder, data-model designer, and opportunity systems researcher',
  stack: ['React', 'Vite', 'Opportunity data model', 'Search and filters', 'Shortlist workflows', 'Beta validation'],
  heroImage: {
    title: 'Opportunity Library',
    src: '/assets/project-applyfirst-programs-desktop.png',
    alt: 'ApplyFirst programs page with searchable opportunities, filters, and program details.',
    crop: 'wide',
  },
  valuePitch: {
    eyebrow: 'For emerging engineers',
    title: 'Find early programs before they get crowded.',
    body:
      'ApplyFirst organizes recurring internships, fellowships, scholarships, prep programs, and communities with timing, eligibility, confidence, and next-action notes.',
    audience: ['First-years', 'Sophomores', 'Emerging Engineers', 'Fellowship Seekers', 'Opportunity Sharers'],
    storyboard: [
      {
        mark: '01',
        label: 'Find',
        title: 'Search high-signal programs',
        text: 'Filter by role, class year, timing, category, status, and opportunity type.',
      },
      {
        mark: '02',
        label: 'Compare',
        title: 'Understand why it matters',
        text: 'Each record explains fit, timing, source confidence, and what to prepare before the window opens.',
      },
      {
        mark: '03',
        label: 'Track',
        title: 'Save what needs follow-up',
        text: 'Students can shortlist programs and use the product as an early-warning layer instead of a scattered link list.',
      },
    ],
  },
  systemLens: {
    eyebrow: 'Product Lens',
    title: 'What I Was Testing',
    body:
      'ApplyFirst tests whether opportunity discovery becomes more useful when it combines curation, timing, confidence, and preparation guidance.',
    items: [
      {
        label: 'Student Layer',
        text: 'Students need to know what fits their stage and what to do before applications open.',
      },
      {
        label: 'Signal Layer',
        text: 'Records track status, source trust, timing, eligibility, and readiness instead of only storing links.',
      },
      {
        label: 'Community Layer',
        text: 'Contribution flow helps surface missing or stale opportunities while keeping verification visible.',
      },
    ],
  },
  overview:
    'A student can discover a program just after its deadline. I wanted them to be able to follow it into the next cycle and hear when the application actually reopened.',
  overviewEyebrow: 'Why I Built This',
  overviewTitle: 'Turn scattered links into a watch system',
  problem:
    'Students often find internships, fellowships, scholarships, and prep programs through LinkedIn posts, Discord threads, spreadsheets, and official pages that change by season. ApplyFirst turns that discovery process into a searchable, trackable product layer.',
  problemEyebrow: 'What Improves',
  problemTitle: 'Make timing and fit easier to see',
  whatIBuilt: [
    'Opportunity library with searchable records, filters, program details, and source-status labels.',
    'Student preference flow for class year, career direction, interests, and opportunity needs.',
    'Saved-program behavior for opportunities that need monitoring or preparation.',
    'Contribution flow for missing or stale records so the library can improve with user feedback.',
    'Official-source checks and matched opening and deadline alerts. Uncertain changes can be held for review.',
  ],
  buildLabels: ['Opportunity Library', 'Student Preferences', 'Saved Programs', 'Contribution Flow', 'Signal Model'],
  buildSummary:
    'The build turns opportunity discovery into a watch system: records, preferences, saved programs, feedback, and confidence signals all shape what a student should act on next.',
  buildSummaryLabel: 'Opportunity Model',
  decisionEyebrow: 'Product Logic',
  decisionTitle: 'Why It Works This Way',
  productDecisions: [
    {
      title: 'Timing Before Applications',
      text: 'The product is designed around what students should watch and prepare for before a program officially opens.',
    },
    {
      title: 'Confidence Instead of False Certainty',
      text: 'Records can show source confidence and readiness so the product does not pretend every opportunity is fully verified.',
    },
    {
      title: 'Narrower Than a Job Board',
      text: 'ApplyFirst focuses on early-career programs, fellowships, scholarships, prep, and high-signal opportunities instead of every job posting.',
    },
    {
      title: 'Feedback Becomes Product Data',
      text: 'Contribution screens let users flag stale or missing opportunities without turning raw submissions into verified records automatically.',
    },
  ],
  technicalHighlights: [
    'React/Vite app structure for a standalone private-beta product.',
    'Opportunity records modeled around timing, class year, role track, status, source confidence, and recommended next step.',
    'Filter and shortlist behavior designed for student discovery rather than generic job tracking.',
    'Contribution flow for stale or missing records, with verification still visible.',
    'Current screenshots cover landing, opportunity library, status signals, preferences, and contribution views.',
  ],
  images: [
    {
      title: 'Opportunity Library',
      src: '/assets/project-applyfirst-programs-desktop.png',
      alt: 'ApplyFirst searchable opportunity library with filters and program details.',
      caption: 'Students can search and filter high-signal programs while seeing status and recommended next steps.',
    },
    {
      title: 'Student Preferences',
      src: '/assets/project-applyfirst-preferences-desktop.png',
      alt: 'ApplyFirst preferences screen for tailoring opportunity recommendations.',
      caption: 'Preferences make discovery stage-aware instead of dumping every opportunity into one generic list.',
    },
    {
      title: 'Contribution Flow',
      src: '/assets/project-applyfirst-contribute-desktop.png',
      alt: 'ApplyFirst contribution screen for missing or stale opportunity records.',
      caption: 'Students can suggest missing or stale opportunities while verification remains separate from raw submissions.',
    },
    {
      title: 'Status Signals',
      src: '/assets/project-applyfirst-status-mix-desktop.png',
      alt: 'ApplyFirst library list showing open now, watching, deadline soon, and opening soon status labels.',
      caption: 'Status labels make timing visible so students can tell what is open, worth watching, or approaching a deadline.',
    },
  ],
  galleryImages: [
    {
      title: 'Opportunity Library',
      src: '/assets/project-applyfirst-programs-desktop.png',
      alt: 'ApplyFirst searchable opportunity library with filters and program details.',
      caption: 'Searchable records make opportunity discovery feel structured instead of scattered.',
    },
    {
      title: 'Student Preferences',
      src: '/assets/project-applyfirst-preferences-desktop.png',
      alt: 'ApplyFirst preferences screen for tailoring opportunity recommendations.',
      caption: 'Students can tune the product around stage, interests, and the type of support they need.',
    },
    {
      title: 'Status Signals',
      src: '/assets/project-applyfirst-status-mix-desktop.png',
      alt: 'ApplyFirst library list showing opportunity timing and source-status labels.',
      caption: 'Open, watching, deadline-soon, and opening-soon states turn scattered opportunities into a watch system.',
    },
    {
      title: 'Contribution Flow',
      src: '/assets/project-applyfirst-contribute-desktop.png',
      alt: 'ApplyFirst contribution screen for missing or stale opportunity records.',
      caption: 'The feedback loop helps the opportunity library improve without hiding verification status.',
    },
  ],
  workflowImage: {
    src: '/assets/project-applyfirst-landing-desktop.png',
    alt: 'ApplyFirst landing page showing early-career opportunity system positioning.',
  },
  workflowStandalone: false,
  screenshotEyebrow: 'Product Screens',
  screenshotTitle: 'Opportunity Discovery Workflow',
  technicalEyebrow: 'Build Notes',
  technicalTitle: 'Built Around Timing, Confidence, and Next Action',
  lessons: [
    'A useful opportunity product is not just a list. It needs timing, eligibility, confidence, verification, and next-action guidance.',
    'Students need stage-aware discovery because the right program for a first-year can be different from the right program for a junior or new grad.',
    'The product should validate what students actually watch, save, and act on before adding heavier alert or subscription features.',
  ],
  nextSteps: [
    'Use beta feedback to identify which opportunity categories and signals students actually trust.',
    'Review the résumé and conference previews with students before broader access.',
    'Evaluate whether matched opening and deadline alerts help students take action in time.',
  ],
  ctaTitle: 'Want to Test ApplyFirst?',
  ctaBody:
    'The directory covers selective early-career programs. Students can join the waitlist for matched opening and deadline alerts.',
  ctaLabel: 'Join ApplyFirst Waitlist',
  ctaHref: 'https://applyfirst-careers.pages.dev/#waitlist',
};

export const curioCaseStudy = {
  eyebrow: 'Curio',
  title: 'Turn Saved Content into Knowledge You Can Use',
  subtitle:
    'A mobile-first AI knowledge app that transforms saved social videos and links into researched, searchable, living resources.',
  status: 'Invite-only private beta',
  role: 'Founder, product designer, and founding engineer',
  stack: [
    'TypeScript',
    'Expo',
    'React Native',
    'Next.js',
    'OpenAI',
    'Cloudflare Workers',
    'D1',
    'R2',
    'Better Auth',
  ],
  heroImage: {
    title: 'Resource Library',
    src: '/assets/project-curio-library-mobile.png',
    alt: 'Curio mobile Library showing organized learning resources and topic collections.',
    caption: 'Curio organizes useful saves into a visual library of living resources instead of isolated post cards.',
    kind: 'mobile',
  },
  valuePitch: {
    eyebrow: 'For mobile-first learners',
    title: 'Save once. Find meaning later.',
    body:
      'Curio starts from the behavior people already have: saving useful social content. It turns those saves into organized resources, researched context, and cross-save patterns without asking users to manually file everything.',
    audience: ['Social Saves', 'Learning Notes', 'Travel Tips', 'Career Ideas', 'Product Research'],
    storyboard: [
      {
        label: 'Capture',
        title: 'Share or paste the source',
        text: 'The user gives Curio one public link or supported media file. If evidence cannot be retrieved, Curio preserves a source-only save instead of inventing a summary.',
      },
      {
        label: 'Synthesize',
        title: 'Turn evidence into a resource',
        text: 'Curio extracts what the source says, preserves named items and content shape, researches important claims, and attaches provenance.',
      },
      {
        label: 'Resurface',
        title: 'Connect saves over time',
        text: 'Related saves strengthen living guides, glossaries, playbooks, and watchlists so repeated ideas become easier to retrieve and use.',
      },
    ],
  },
  systemLens: {
    eyebrow: 'Design Lens',
    title: 'What I Was Testing',
    body:
      'Curio tests whether saved content can become a personal knowledge system without making the user do the organization work at capture time.',
    items: [
      {
        label: 'Capture',
        text: 'The save action should stay low effort: share, paste, or upload first, then organize after the system has evidence.',
      },
      {
        label: 'Knowledge',
        text: 'The durable unit should be the concept or resource, not the original post URL.',
      },
      {
        label: 'Trust',
        text: 'Creator claims, Curio research, source evidence, and personal context need to remain separate.',
      },
    ],
  },
  overview:
    'I built Curio from my own habit of saving useful Reels, videos, and links, then losing them inside platform folders. The product explores a simple question: what if a saved post became an input to a growing knowledge system instead of another forgotten card?',
  overviewEyebrow: 'Why I Built This',
  overviewTitle: 'Saving Is Easy. Using What You Saved Is Not.',
  problem:
    'Instagram, TikTok, and the web make saving effortless, but they do not help users search by remembered idea, connect overlapping saves, validate important claims, or turn saved content into something reusable. Curio keeps the original source attached while moving the organization into living resources.',
  problemEyebrow: 'What Improves',
  problemTitle: 'From Saved Folders to Living Knowledge',
  buildEyebrow: 'Built',
  buildTitle: 'What I Built',
  whatIBuilt: [
    'Minimal-input capture for public links and supported audio or video files, with source-only fallback when evidence is unavailable.',
    'Multi-channel extraction across captions, transcripts, public metadata, visible text, and representative frames.',
    'Researched learning resources that separate what the creator said from what Curio added through cited research.',
    'Living resource library that merges related saves into guides, glossaries, playbooks, and watchlists with source provenance.',
    'Meaning-oriented search and For You synthesis across resources, entries, research, transcripts, entities, and visible source text.',
    'Invite-only web beta with Google sign-in through Better Auth and user-scoped persistence in Cloudflare D1.',
  ],
  buildLabels: ['Capture', 'Extraction', 'Research', 'Library', 'Retrieval', 'Private Beta'],
  buildSummary:
    'Curio connects capture, source evidence, AI extraction, cited research, living resources, search, and cross-save resurfacing into one mobile-first knowledge workflow.',
  buildSummaryLabel: 'Knowledge Workflow',
  decisionEyebrow: 'Product Logic',
  decisionTitle: 'Why It Works This Way',
  productDecisions: [
    {
      title: 'Zero Input by Default',
      text: 'The product should not ask users to title, tag, or file a save at the exact moment they are trying to capture it.',
    },
    {
      title: 'Resources over Source Cards',
      text: 'Ten related videos should strengthen one useful guide instead of creating ten repetitive cards in the library.',
    },
    {
      title: 'Concise First, Depth on Demand',
      text: 'The first read should show the useful answer and named details. Research, caveats, provenance, and deeper explanation can expand when needed.',
    },
    {
      title: 'Honest Source Boundaries',
      text: 'Curio does not claim to analyze restricted content it could not retrieve, and it keeps the original source available from every resource.',
    },
  ],
  technicalHighlights: [
    'Expo and React Native mobile client with one-field capture, deep linking, secure sessions, sharing support, and static web preview.',
    'Next.js processing API on Cloudflare Workers with OpenAI-powered transcription, structured extraction, cited research, and answer generation.',
    'Cloudflare D1 and R2 persist resources, source evidence, covers, and media. The current web beta ties libraries to invited users through Better Auth.',
    'TypeScript, validation, and automated tests cover processor and client behavior.',
  ],
  technicalEyebrow: 'Technical Signal',
  technicalTitle: 'AI Knowledge Pipeline',
  technicalSummary:
    'Curio shifts complexity away from the user and into evidence retrieval, extraction, research, merge logic, provenance, and private-beta data boundaries.',
  technicalFlow: [
    {
      label: 'Evidence',
      title: 'Retrieve What Is Actually Available',
      text: 'The processor records captions, transcripts, visible text, metadata, frames, or a source-only fallback rather than pretending every link can be fully read.',
    },
    {
      label: 'Structure',
      title: 'Preserve The Shape of The Source',
      text: 'Lists remain lists, how-tos keep order, travel tips keep exact recommendations, and finance notes keep named companies and rationale.',
    },
    {
      label: 'Synthesis',
      title: 'Merge Repetition into Resources',
      text: 'Related saves add evidence to living guides and For You themes instead of creating duplicate library clutter.',
    },
  ],
  images: [
    {
      title: 'Library',
      src: '/assets/project-curio-library-mobile.png',
      alt: 'Curio mobile Library showing organized learning resources and topic collections.',
      caption: 'A resource-first library organizes related saves into visual, searchable knowledge.',
      kind: 'mobile',
    },
    {
      title: 'Capture',
      src: '/assets/project-curio-capture-mobile.png',
      alt: 'Curio mobile capture screen with one primary field for a social video or web link.',
      caption: 'Share or paste a link once; Curio handles extraction and organization after capture.',
      kind: 'mobile',
    },
    {
      title: 'Learning Resource',
      src: '/assets/project-curio-resource-mobile.png',
      alt: 'Curio mobile resource page showing a synthesized lesson and deeper researched context.',
      caption: 'The resource view leads with the lesson, then offers practical detail, optional depth, and source evidence.',
      kind: 'mobile',
    },
    {
      title: 'For You',
      src: '/assets/project-curio-for-you-mobile.png',
      alt: 'Curio mobile For You screen showing personalized cross-save knowledge recommendations.',
      caption: 'For You resurfaces evidence-backed themes and useful changes across multiple saves.',
      kind: 'mobile',
    },
  ],
  galleryStyle: 'storyboard',
  galleryImages: [
    {
      title: 'Library',
      src: '/assets/project-curio-library-mobile.png',
      alt: 'Curio mobile Library showing organized learning resources and topic collections.',
      caption: 'A resource-first library organizes related saves into visual, searchable knowledge.',
      kind: 'mobile',
    },
    {
      title: 'Capture',
      src: '/assets/project-curio-capture-mobile.png',
      alt: 'Curio mobile capture screen with one primary field for a social video or web link.',
      caption: 'Share or paste a link once; Curio handles extraction and organization after capture.',
      kind: 'mobile',
    },
    {
      title: 'Learning Resource',
      src: '/assets/project-curio-resource-mobile.png',
      alt: 'Curio mobile resource page showing a synthesized lesson and deeper researched context.',
      caption: 'The resource view leads with the lesson, then offers practical detail, optional depth, and source evidence.',
      kind: 'mobile',
    },
    {
      title: 'For You',
      src: '/assets/project-curio-for-you-mobile.png',
      alt: 'Curio mobile For You screen showing personalized cross-save knowledge recommendations.',
      caption: 'For You resurfaces evidence-backed themes and useful changes across multiple saves.',
      kind: 'mobile',
    },
  ],
  storyboardScenes: [
    {
      label: 'Capture',
      title: 'Save Useful Content Without Filing It',
      caption:
        'The first action stays simple: share or paste the source, then let Curio handle the extraction and organization work after capture.',
      layout: 'phone-single',
      images: [
        {
          title: 'Capture',
          src: '/assets/project-curio-capture-mobile.png',
          alt: 'Curio mobile capture screen with one primary field for a social video or web link.',
          kind: 'mobile',
        },
      ],
    },
    {
      label: 'Resource',
      title: 'Turn A Save Into Something Useful',
      caption:
        'Curio preserves the lesson, named details, research layer, and source evidence so the user can understand the idea without rewatching everything.',
      layout: 'phone-single',
      images: [
        {
          title: 'Learning Resource',
          src: '/assets/project-curio-resource-mobile.png',
          alt: 'Curio mobile resource page showing a synthesized lesson and deeper researched context.',
          kind: 'mobile',
        },
      ],
    },
    {
      label: 'Resurface',
      title: 'Reconnect Ideas Across Saves',
      caption:
        'For You highlights patterns and useful changes across the library without becoming another infinite content feed.',
      layout: 'phone-single',
      images: [
        {
          title: 'For You',
          src: '/assets/project-curio-for-you-mobile.png',
          alt: 'Curio mobile For You screen showing personalized cross-save knowledge recommendations.',
          kind: 'mobile',
        },
      ],
    },
  ],
  screenshotEyebrow: 'Product Flow',
  screenshotTitle: 'Capture, Learn, Resurface',
  lessons: [
    'Summarization is not enough; users need useful ideas preserved, checked when stakes justify it, and merged with what they already saved.',
    'The hardest product decisions were about information hierarchy: too much verification feels clinical, while too little detail removes what made the source useful.',
    'Platform access is a product constraint, so honest source-only states and robust fallbacks are part of the user experience.',
  ],
  nextSteps: [
    'Validate native share-target behavior on current physical iOS and Android devices. Curio already has release profiles, but share behavior needs device-level checks.',
    'Review export, deletion, support, and crash reporting before a broader release.',
    'Move long media processing toward signed uploads, queued jobs, retries, idempotency, and rate limits before broader public use.',
  ],
  ctaTitle: 'Interested in Curio?',
  ctaBody:
    'I’d like to hear what you save, what gets lost, and what would make those notes worth coming back to. Curio is in invite-only beta.',
  ctaLabel: 'Discuss Curio Beta',
  ctaHref: 'mailto:kellychenmeiyi@gmail.com?subject=Curio%20private%20beta',
};

export const webPilotCaseStudy = {
  eyebrow: 'WebPilot',
  title: 'AI Website Operations Platform',
  subtitle:
    'A local MVP that helps consultants turn messy website audits, client notes, and page content into structured recommendations, client-ready delivery, and implementation work.',
  status: 'Working local prototype · development paused',
  role: 'Product strategist, full-stack builder, AI workflow designer, and local MVP validator',
  stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Node.js API routes', 'OpenAI API', 'Google PageSpeed Insights', 'Local JSON storage'],
  valuePitch: {
    eyebrow: 'For nonprofits and local businesses',
    title: 'Turn messy website work into reviewed next steps.',
    body:
      'WebPilot helps consultants move from scattered notes, AI drafts, and page evidence into work that is reviewed, organized, and ready to hand off.',
    audience: ['Nonprofits', 'Local Businesses', 'Community Orgs', 'Website Revamps'],
    storyboard: [
      {
        mark: '01',
        label: 'Context',
        title: 'Capture what the website needs',
        text: 'Collect goals, page notes, client requests, screenshots, and performance evidence in one workspace.',
      },
      {
        mark: '02',
        label: 'Review',
        title: 'Make AI output accountable',
        text: 'Generate targeted audits, copy, FAQs, or implementation notes, then edit and approve what is actually useful.',
      },
      {
        mark: '03',
        label: 'Handoff',
        title: 'Package work people can act on',
        text: 'Turn approved recommendations into delivery views, readiness checks, client requests, and implementation next steps.',
      },
    ],
  },
  systemLens: {
    eyebrow: 'Design Lens',
    title: 'What I Was Testing',
    body:
      'WebPilot tests the operating layer around AI: how context is captured, how output is reviewed, how evidence is attached, and how the work becomes something another person can act on.',
    items: [
      {
        label: 'Context',
        text: 'A website needs goals, page notes, client requests, screenshots, and performance evidence before AI output can be useful.',
      },
      {
        label: 'Review',
        text: 'Generated work should be editable, versioned, and approved before it becomes a recommendation or implementation task.',
      },
      {
        label: 'Handoff',
        text: 'The product turns approved work into delivery views, readiness checks, client requests, and next steps.',
      },
    ],
  },
  overview:
    'I built WebPilot after noticing that website improvement work rarely fails because there are no ideas. It fails because recommendations, evidence, copy drafts, and next steps are scattered before anyone can turn them into implementation.',
  overviewEyebrow: 'Why I Built This',
  overviewTitle: 'Make AI Output Reviewable',
  problem:
    'WebPilot improves the handoff layer: what was generated, what was reviewed, what evidence supports it, what the client still needs to provide, and what should happen next.',
  problemEyebrow: 'What Improves',
  problemTitle: 'From Generic Advice to Usable Work',
  whatIBuilt: [
    'Website-centered workspace for context, goals, and client notes.',
    'Reusable AI task generation for audits, SEO, copywriting, FAQs, accessibility, donation pages, and WordPress-ready content.',
    'Editable outputs with review and approval states.',
    'Client-ready delivery view with QA checks, requests, and handoff.',
    'Page capture, PageSpeed evidence, backup/restore, and smoke testing.',
  ],
  buildLabels: ['Workspace', 'AI Tasks', 'Review Gate', 'Delivery View', 'Evidence & Backup'],
  buildSummary:
    'WebPilot turns website context, AI drafts, review state, and delivery evidence into one cleaner implementation handoff.',
  buildSummaryLabel: 'Operating Model',
  decisionEyebrow: 'Product Logic',
  decisionTitle: 'Why It Works This Way',
  productDecisions: [
    {
      title: 'Website-First, Not Project-First',
      text: 'I centered the product around websites because clients and consultants think in terms of improving a website, not managing abstract projects.',
    },
    {
      title: 'Service-First MVP',
      text: 'I positioned WebPilot as an internal tool for delivering better client work before turning it into customer-facing SaaS.',
    },
    {
      title: 'Human-Reviewed AI',
      text: 'I avoided treating AI output as final. WebPilot keeps generated work editable, reviewable, versioned, and tied to delivery readiness.',
    },
    {
      title: 'Manual capture before full crawling',
      text: 'Instead of overbuilding automation early, I supported manual page capture, pasted copy, PageSpeed evidence, and structured context.',
    },
  ],
  technicalHighlights: [
    'Structured context keeps client goals, page notes, and website evidence connected before generation.',
    'Review states keep AI drafts editable and approved before they become client-facing work.',
    'Delivery readiness turns recommendations into a handoff someone can actually implement.',
  ],
  images: [
    {
      title: 'Website Command Center',
      src: '/assets/project-webpilot-command-center.png',
      alt: 'WebPilot website command center showing guided workflow steps and reusable website context.',
      caption: 'The strongest product surface: website context, workflow state, next step, and reusable client information are connected in one place.',
      fit: 'contain',
    },
    {
      title: 'Client Delivery View',
      src: '/assets/project-webpilot-delivery-view.png',
      alt: 'WebPilot client delivery view showing package readiness checks and approval workflow.',
      caption: 'The delivery view shows the operational gate between AI-generated work and client-ready implementation.',
      fit: 'contain',
    },
    {
      title: 'Readiness Dashboard',
      src: '/assets/project-webpilot-dashboard.png',
      alt: 'WebPilot dashboard showing internal website operations, backup, and production readiness checks.',
      caption: 'The dashboard makes the internal operator workflow feel safer before using it for real client work.',
      fit: 'contain',
    },
  ],
  galleryStyle: 'storyboard',
  galleryImages: [
    {
      title: 'Collect The Website Context',
      src: '/assets/project-webpilot-command-center.png',
      alt: 'WebPilot website command center showing guided workflow steps and reusable website context.',
      caption: 'Goals, page notes, client requests, screenshots, and performance evidence sit together before AI generates work.',
      fit: 'contain',
    },
    {
      title: 'Review The AI Output',
      src: '/assets/project-webpilot-delivery-view.png',
      alt: 'WebPilot client delivery view showing package readiness checks and approval workflow.',
      caption: 'Drafts stay editable, statused, and tied to approval before they become client-facing recommendations.',
      fit: 'contain',
    },
    {
      title: 'Hand Off The Next Step',
      src: '/assets/project-webpilot-dashboard.png',
      alt: 'WebPilot dashboard showing internal website operations, backup, and production readiness checks.',
      caption: 'The work becomes a delivery surface with readiness checks, backup context, and implementation next steps.',
      fit: 'contain',
    },
  ],
  storyboardScenes: [
    {
      label: 'Context',
      title: 'Collect The Website Situation',
      caption:
        'The workflow starts by putting goals, client notes, page context, screenshots, and performance evidence in one workspace.',
      layout: 'wide',
      images: [
        {
          title: 'Website Command Center',
          src: '/assets/project-webpilot-command-center.png',
          alt: 'WebPilot website command center showing guided workflow steps and reusable website context.',
          fit: 'contain',
        },
      ],
    },
    {
      label: 'Review to handoff',
      title: 'Turn AI Output Into Usable Work',
      caption:
        'The reviewed output and readiness surface show what was approved, what still needs evidence, and what can move into implementation.',
      layout: 'wide-pair',
      images: [
        {
          title: 'Client Delivery View',
          src: '/assets/project-webpilot-delivery-view.png',
          alt: 'WebPilot client delivery view showing package readiness checks and approval workflow.',
          fit: 'contain',
        },
        {
          title: 'Readiness Dashboard',
          src: '/assets/project-webpilot-dashboard.png',
          alt: 'WebPilot dashboard showing internal website operations, backup, and production readiness checks.',
          fit: 'contain',
        },
      ],
    },
  ],
  workflowImage: {
    src: '/assets/project-webpilot-workflow-diagram.svg',
    alt: 'WebPilot workflow diagram showing intake, AI generation, review, delivery, and implementation handoff.',
  },
  screenshotEyebrow: 'How It Works',
  screenshotTitle: 'Website Revamp Workflow',
  technicalEyebrow: 'Operating Layer',
  technicalTitle: 'Making AI Output Operational',
  technicalSummary:
    'WebPilot is less about generating more suggestions and more about making the work traceable: context, evidence, review state, and delivery readiness.',
  technicalFlow: [
    {
      label: 'Context',
      title: 'Capture The Website Situation',
      text: 'Goals, client notes, page copy, screenshots, and evidence sit together before AI generates anything.',
    },
    {
      label: 'Review',
      title: 'Keep Output Editable',
      text: 'Generated audits, copy, FAQs, and implementation notes stay statused, reviewable, and tied to their source context.',
    },
    {
      label: 'Handoff',
      title: 'Package The Next Step',
      text: 'Reviewed work becomes a clearer delivery package for approval, implementation, or follow-up.',
    },
  ],
  lessons: [
    'The highest-value AI product is often not the generator itself, but the workflow around it.',
    'Useful AI tools need context collection, review states, client delivery, implementation tracking, and follow-up.',
    'A smaller internal MVP can be more valuable than a broad SaaS surface when the goal is to validate real service work.',
  ],
  nextSteps: [
    'Validate the workflow with real client website improvement projects.',
    'Add hosted storage, authentication, and stronger automated tests.',
    'Explore a customer-facing portal after the internal operator workflow is proven.',
  ],
  ctaTitle: 'Discuss the WebPilot prototype',
  ctaBody:
    'Development is paused. If you review websites for clients, I’d be interested in how you decide which recommendations are ready to implement.',
  ctaLabel: 'Ask About WebPilot',
  ctaHref: 'mailto:kellychenmeiyi@gmail.com?subject=Website%20revamp%20with%20WebPilot',
};

export const tandemCaseStudy = {
  eyebrow: 'Tandem',
  title: 'Tandem - Dating for Complementary Ambition',
  subtitle:
    'An early-stage NYC dating experiment for ambitious singles in their 20s who care about lifestyle, ambition, and future direction.',
  status: 'Public quiz and waitlist · development paused',
  role: 'Product strategist, validation MVP builder, brand direction lead, and archetype-system designer',
  stack: ['Product strategy', 'Landing page', 'Ambition Archetype quiz', 'Tally form', 'Local CSV/JSON export', 'Analytics hooks'],
  overview:
    'Tandem is a validation-first NYC dating experiment for ambitious singles ages 21-30. The live first version is a public landing page, Ambition Archetype quiz, and waitlist flow designed to test whether ambition and life-direction compatibility can become a meaningful dating signal.',
  overviewTitle: 'A Dating Experiment Built Around Direction',
  problem:
    'Dating apps often focus on photos, prompts, location, hobbies, and job titles. They rarely capture the deeper compatibility signals that matter to people still forming their career identities: ambition type, lifestyle rhythm, risk tolerance, emotional maturity, relationship intention, and future direction.',
  problemTitle: 'Surface-Level Matching Misses the Real Fit',
  buildEyebrow: 'Validation',
  buildTitle: 'Validation MVP',
  whatIBuilt: [
    'Built a public landing page that explains the thesis, status, and quiz call to action.',
    'Developed the Ambition Archetype quiz and waitlist flow to test compatibility around career mode, risk, lifestyle, and partner energy.',
    'I connected the Tally flow and built a local fallback that calculates an archetype and can export test submissions as CSV or JSON.',
    'Instrumented lightweight analytics hooks around landing views, CTA clicks, quiz starts, waitlist completion, mixer interest, and export events.',
    'Kept the MVP intentionally scoped to landing page, quiz, and waitlist only, avoiding premature app features.',
  ],
  buildLabels: ['Landing Thesis', 'Archetype Quiz', 'Data Fallback', 'Validation Events', 'Scope Boundary'],
  buildSummary:
    'The build tests positioning, archetype logic, waitlist intent, and validation signals before investing in a full dating-app infrastructure.',
  buildSummaryLabel: 'Validation Model',
  productDecisions: [
    {
      title: 'Validate Before Building',
      text: 'The first version is intentionally not a dating app. It has no accounts, swiping, matching, chat, payments, or backend database. The goal is to test demand before investing in product complexity.',
    },
    {
      title: 'Start with NYC',
      text: 'NYC offers a dense mix of students, interns, new grads, startup employees, creators, side-project builders, and young professionals, making it a focused launch market for intentional dating.',
    },
    {
      title: 'Archetypes as Research',
      text: 'Builder, Anchor, Accelerator, Creator, Operator, and Explorer archetypes give users a warm way to engage while collecting structured signals about ambition and lifestyle compatibility.',
    },
    {
      title: 'Dating-First, Not Corporate',
      text: 'The tone should feel warm, premium, intentional, and honest: ambitious without sounding corporate, NYC-coded without cliché, and never framed as LinkedIn dating.',
    },
  ],
  images: [
    {
      title: 'Hero Thesis',
      src: '/assets/project-tandem-home-hero.png',
      alt: 'Tandem landing page hero with the headline Dating for complementary ambition.',
      caption: 'The first screen frames Tandem as dating for complementary ambition, with an immediate quiz CTA and audience qualifier.',
    },
    {
      title: 'Ambition Archetypes',
      src: '/assets/project-tandem-archetypes-section.png',
      alt: 'Tandem archetypes section showing six ambition types with illustrated characters.',
      caption: 'Six archetypes make the product feel more like a personality-test experience than a generic waitlist form.',
    },
    {
      title: 'How It Works',
      src: '/assets/project-tandem-how-it-works-section.png',
      alt: 'Tandem how it works section explaining quiz, archetype, and early list steps.',
      caption: 'The MVP stays honest about the current scope: take the quiz, get an archetype, and join the early list.',
    },
    {
      title: 'Mobile Landing Page',
      src: '/assets/project-tandem-mobile-home.png',
      alt: 'Mobile screenshot of the Tandem landing page.',
      caption: 'The mobile view keeps the validation flow usable for the audience most likely to discover the concept socially.',
      kind: 'mobile',
    },
  ],
  workflowImage: {
    src: '/assets/project-tandem-validation-flow.svg',
    alt: 'Tandem validation flow from portfolio or landing page to Ambition Archetype quiz, waitlist, response database, and manual matching.',
  },
  screenshotEyebrow: 'Screenshots',
  screenshotTitle: 'Live Validation Site Screens',
  technicalTitle: 'Lightweight MVP Funnel',
  technicalHighlights: [
    'Public landing page explains the thesis, audience, and transparent early-validation status.',
    'The fallback scores answers against the ambition archetypes and reveals the result after submission.',
    'Local fallback form stores submissions in the visitor browser and supports CSV/JSON export.',
    'Analytics events track landing views, CTA clicks, quiz intent, waitlist completion, mixer interest, and exports.',
    'Validation target is 100 qualified NYC singles ages 21-30 completing the quiz and joining the waitlist.',
  ],
  lessons: [
    'I chose questions about time and priorities so two people who both call themselves ambitious could describe what that means in daily life.',
    'Early consumer validation should measure trust, intent, and qualified demand before product complexity increases.',
    'I wanted the quiz to feel like a conversation about everyday life. The way I phrased a question mattered as much as the choices I offered.',
  ],
  nextSteps: [
    'Review how people interpret their quiz results before developing any matching features.',
    'Replace or generalize the earlier Tally configuration before sending broader public traffic.',
    'Add a real analytics provider such as Plausible, Google Analytics, or Google Tag Manager.',
    'Add Open Graph preview metadata and complete one final mobile polish pass before wider sharing.',
  ],
  ctaTitle: 'Join the Tandem Waitlist',
  ctaBody:
    'Tandem is live as an early validation MVP. Development is paused. The quiz and waitlist remain available to New Yorkers exploring how ambition fits into a relationship.',
  ctaLabel: 'Join the Tandem Waitlist',
  ctaHref: 'https://tandem-dating.pages.dev/tandem/',
};

export const projectStudies = {
  beamcash: beamCashCaseStudy,
  applyfirst: applyFirstCaseStudy,
  writeguard: writeGuardCaseStudy,
  curio: curioCaseStudy,
  webpilot: webPilotCaseStudy,
  tandem: tandemCaseStudy,
};

export const speakingEvents = [
  {
    event: 'ACM NYCWiC 2026',
    status: 'Past',
    role: 'In-person workshop speaker',
    topic: 'The Unspoken Playbook',
    subtitle: 'Building Career Leverage as an Emerging Engineer',
    focus: 'Moving from "Doing Everything Right" to Scaling Your Impact',
    date: 'April 10-11, 2026',
    format: '60-minute in-person workshop-style talk',
    location: 'Hilton Albany, Albany, NY',
    image: '/assets/speaking/albany.webp',
    imageAlt: 'Kelly Chen speaking at NYCWiC with her presentation projected on screen.',
    description:
      'An in-person workshop version of the talk, built around reflection, discussion, and practical career-leverage exercises.',
    href: 'https://www.nycwic.org/',
  },
  {
    event: 'Women in Tech Global Conference 2026',
    status: 'Past',
    role: 'Virtual speaker',
    topic: 'The Unspoken Playbook',
    subtitle: 'Building Career Leverage as an Emerging Engineer',
    focus: 'Moving from "Doing Everything Right" to Scaling Your Impact',
    date: 'May 14, 2026',
    format: '20-minute virtual talk during the Career Growth Summit',
    location: 'Virtual-first global conference',
    image: '/assets/speaking/virtual.webp',
    imageAlt: 'Women in Tech Global Conference 2026 speaker graphic for Kelly Chen.',
    sessionTitle: 'When Doing Everything Right Stops Working',
    recording: 'https://www.youtube.com/watch?v=ZQ8gdJjDuUk',
    description:
      'A concise virtual version focused on turning effort into visible growth, stronger positioning, and more durable career momentum.',
    href: 'https://www.womentech.net/women-tech-conference',
  },
  {
    event: 'NCWIT Career Fair',
    status: 'Past',
    role: 'Flash talk speaker',
    topic: 'The Unspoken Playbook',
    subtitle: 'Building Career Leverage as an Emerging Engineer',
    focus: 'Moving from "Doing Everything Right" to Scaling Your Impact',
    date: 'August 5, 2026',
    format: '30-minute flash talk session',
    location: 'NCWIT Career Fair',
    description:
      'A fast-moving version for a career fair setting, with concrete ways to make experience, projects, and community work compound.',
    href: 'https://ncwit.vfairs.com/?mc_cid=48683d8ae6&mc_eid=3414de5471',
    linkLabel: 'View Event Page',
  },
];

export const speakingMoments = [
  {
    src: '/assets/speaking/workshop.webp',
    alt: 'Kelly Chen presenting From Conferences to Careers in a lecture room.',
    caption: 'Presenting From Conferences to Careers, a student-focused session on networking and career leverage.',
  },
  {
    src: '/assets/speaking/room.webp',
    alt: "Audience attending Kelly Chen's From Conferences to Careers presentation.",
    caption: 'A wider room view from the session, showing the audience and workshop setup.',
  },
];


export const availableTopics = [
  {
    title: 'Career Growth & Navigating Change',
    icon: 'career-signpost.webp',
    description: 'How to weigh a career move and decide which skills to develop as AI changes the work.',
  },
  {
    title: 'AI & the Future of Engineering',
    icon: 'engineering-gripper.webp',
    description: 'What building agents taught me about choosing tools, reviewing their output, and knowing when an engineer should step in.',
  },
  {
    title: 'Product Building & Entrepreneurship',
    icon: 'product-sketch.webp',
    description: 'How I turn a problem I notice into a prototype and decide which product and business assumptions to test first.',
  },
  {
    title: 'Community & Creating Opportunities',
    icon: 'community-table.webp',
    description: 'How a first conference trip, a board mentor, or a new professional circle can open up a path someone hadn’t considered.',
  },
];

export const communityExperiences = [
  {
    name: 'Different Paths',
    lead: 'Similar beginnings. Different decisions.',
    description: 'Compare the choices people made at similar career crossroads and what each path cost or made possible.',
    image: '/assets/speaking/albany.webp',
    alt: 'Kelly at a lectern beside her career workshop slides.',
    credit: 'ACM NYCWiC · 2026',
    focus: '35% 57%',
  },
  {
    name: 'Learn & Build',
    lead: 'Learn beyond your day job.',
    description: 'Try an AI tool, work through a system design question, or compare how an emerging technology works in practice.',
    image: '/assets/speaking/room.webp',
    alt: 'Students attending Kelly’s From Conferences to Careers workshop at Lehigh.',
    credit: 'From Conferences to Careers · Lehigh',
    focus: '50% 55%',
  },
  {
    name: 'After Hours',
    lead: 'Everyone knows someone. Nobody knows everyone.',
    description: 'Meet people across industries through the interests and projects they pursue after work.',
    image: '/assets/community/summer-hub-hosted-room.webp',
    alt: 'Attendees gathered around a shared table at a meetup Kelly helped organize.',
    credit: 'NYC Summer Tech Hub · 2024',
    focus: '52% 48%',
  },
];

export const communityStories = [
  {
    id: 'lehigh-loop',
    title: 'Girls Who Code at Lehigh',
    role: 'Founder and president',
    dates: 'April 2024 – May 2025',
    introduction: 'I started the College Loop with friends so students could meet people in tech early, including those who couldn’t pay their own way to a conference. More than 70 students joined in our first semester. Our board organized fully funded trips for at least 12.',
    leadership: 'Our board’s Duckling Program gave newer members a role to try and a board mentor. One former Duckling later became co-president.',
    album: 'Conference trips and chapter photos',
    story: 'We ran professional development sessions and grew the chapter’s LinkedIn following to over 2,600. I helped organize the trip to Forté’s National Campus to Business Leadership Conference in New York. Back on campus, From Conferences to Careers gave students a place to prepare for rooms like that.',
    photos: [
      { file: 'conference-campus-workshop', caption: 'After From Conferences to Careers, Lehigh University', alt: 'Students gathered at the front of a lecture hall beneath the From Conferences to Careers slide.' },
      { file: 'conference-leadership', caption: 'Lehigh students at Forté’s C2B conference, New York, 2024', alt: 'Lehigh students in front of the National Campus to Business Leadership Conference screen.' },
      { file: 'conference-cohort', caption: 'The wider Forté C2B cohort, New York, 2024', alt: 'Conference attendees gathered for a large group photograph outdoors in New York.' },
      { file: 'conference-anitab', caption: 'Grace Hopper Celebration, 2024', alt: 'Kelly with students beneath the AnitaB.org sign at Grace Hopper Celebration.' },
    ],
  },
  {
    id: 'nyc-tech-hub',
    title: 'Rewriting the Code in NYC',
    role: 'Summer Tech Hub leader',
    dates: 'May – August 2024',
    introduction: 'As a Summer Tech Hub leader for Rewriting the Code, I organized at least six NYC meetups. Groups of 10 to 30 gave students working at different companies a chance to compare experiences and get to know each other.',
    album: 'Inside the summer meetups',
    story: 'I organized the logistics and worked within our event budget. Some gatherings looked like a meeting, with everyone around a conference table. Others looked like game night. Both gave students spending the summer in New York a place to return to.',
    photos: [
      { file: 'summer-hub-facilitation', caption: 'Board game night with the NYC Summer Tech Hub', alt: 'Students leaning over a board game around a wooden table at an RTC meetup.' },
      { file: 'summer-hub-group', caption: 'The NYC Summer Tech Hub community', alt: 'RTC members standing together for a group photograph after a meetup.' },
      { file: 'summer-hub-hosted-room', caption: 'Around the table at a hosted meetup', alt: 'Summer Tech Hub attendees seated around a conference table.' },
      { file: 'summer-hub-room', caption: 'Gathering with the summer group', alt: 'Attendees gathered informally across the meeting room in New York.' },
    ],
  },
];

export const contentThemes = [
  {
    label: 'Systems',
    tone: 'blue',
    title: 'Engineering Judgment',
    description:
      'How technical systems, product boundaries, reliability habits, and MVP decisions show up in real builds.',
  },
  {
    label: 'Access',
    tone: 'gold',
    title: 'Opportunity Access',
    description:
      'Programs, fellowships, scholarships, conferences, and timing patterns students often find too late.',
  },
  {
    label: 'Rooms',
    tone: 'teal',
    title: 'Conference Strategy',
    description:
      'How to decide whether a room is worth entering, read sponsor signals, prepare well, and follow through.',
  },
  {
    label: 'Leverage',
    tone: 'rose',
    title: 'Career Leverage',
    description:
      'Career decisions, positioning, technical confidence, and the shift from doing more to building better leverage.',
  },
];

export const recruitingRadarPost = {
  slot: 'Discovery',
  tone: 'teal',
  theme: 'ON MY RADAR / Opportunity Discovery',
  format: 'LinkedIn Post',
  publishedDate: 'September 4, 2026',
  title: '10 U.S. early-career opportunities worth checking now',
  image: '/assets/content/recruiting-radar-post-media.png',
  imageAlt:
    'Recruiting Radar graphic summarizing 10 U.S. early-career opportunities and recruiting sessions.',
  previewText: '10 U.S. early-career opportunities worth checking now',
  sample:
    'A real ON MY RADAR post with recruiter sessions, internship programs, funding, deadlines, and a practical follow-up tip.',
  demonstrates:
    'Timely early-career posts work best when they combine discovery, deadlines, context, and a next move students can act on.',
  href: 'https://www.linkedin.com/posts/kellychen0921_applyfirstfinds-internships-earlycareers-share-7501712366179393536-tzRY',
  ctaLabel: 'Read the LinkedIn Post',
  performance: [
    { value: '41.1K', exactValue: '41,128', label: 'impressions' },
    { value: '28.4K', exactValue: '28,433', label: 'members reached' },
    { value: '241', exactValue: '241', label: 'saves' },
    { value: '+56', exactValue: '56', label: 'followers gained' },
  ],
  performanceNote:
    'Verified from the Sep. 13, 2026 LinkedIn single-post export.',
  performanceLastUpdated: 'Sep. 13, 2026',
};

export const codePathPost = {
  slot: 'Firsthand',
  tone: 'blue',
  theme: 'Firsthand Program Perspective',
  format: 'LinkedIn Post',
  publishedDate: 'March 26, 2026',
  title: 'CodePath Opportunities, From Firsthand Experience',
  image: null,
  imageAlt: '',
  previewText: 'CodePath Opportunities, From Firsthand Experience',
  sample:
    'A program opportunity post grounded in my real CodePath experience and community context.',
  demonstrates:
    'I can explain programs I genuinely know and make institutional opportunities useful to an early-career audience.',
  href: 'https://www.linkedin.com/posts/kellychen0921_codepath-softwareengineering-technicalinterview-share-7442960498746253312-i0GH',
  ctaLabel: 'View on LinkedIn',
  performance: [
    { value: '27.3K', exactValue: '27,306', label: 'impressions' },
    { value: '274', exactValue: '274', label: 'profile viewers' },
    { value: '148', exactValue: '148', label: 'saves' },
    { value: '+49', exactValue: '49', label: 'followers gained' },
  ],
  performanceNote:
    'Organic post. Metrics verified from the Sep. 13, 2026 LinkedIn single-post export.',
  performanceLastUpdated: 'Sep. 13, 2026',
};

export const contentFeaturedItems = [
  recruitingRadarPost,
  codePathPost,
  {
    slot: 'Judgment',
    tone: 'gold',
    theme: 'Opportunity Navigation / Judgment',
    format: 'LinkedIn Post',
    publishedDate: 'June 23, 2026',
    title: 'TechCongress + Hack Your Summer',
    image: null,
    imageAlt: '',
    previewText: 'TechCongress + Hack Your Summer',
    sample:
      'A comparison of two public-interest tech paths for students deciding where their work might fit.',
    demonstrates:
      'Strong content is not only finding opportunities; it is explaining tradeoffs and helping readers decide what fits.',
    href: 'https://www.linkedin.com/posts/kellychen0921_techcongress-a-congressional-innovation-share-7474567560928264192-VmNf',
    ctaLabel: 'View on LinkedIn',
    performance: [
      { value: '18.7K', exactValue: '18,696', label: 'impressions' },
      { value: '249', exactValue: '249', label: 'saves' },
      { value: '69', exactValue: '69', label: 'sends' },
      { value: '+71', exactValue: '71', label: 'followers gained' },
    ],
    performanceNote:
      'Saves and sends matter here because the post helped readers compare paths.',
    performanceLastUpdated: 'Sep. 13, 2026',
  },
  {
    slot: 'Access',
    tone: 'teal',
    theme: 'Conference Access',
    format: 'LinkedIn Post',
    publishedDate: 'August 4, 2026',
    title: 'Citadel GHC Travel Grant',
    image: null,
    imageAlt: '',
    previewText: 'Citadel GHC Travel Grant',
    sample:
      'A conference-access post helping students find and act on funding for Grace Hopper Celebration.',
    demonstrates:
      'Useful opportunity content can turn a specific program into something students save, send, and revisit.',
    href: 'https://www.linkedin.com/posts/kellychen0921_apply-for-the-grace-hopper-celebration-grant-share-7490403207614128130-teEb',
    ctaLabel: 'View on LinkedIn',
    performance: [
      { value: '17.9K', exactValue: '17,905', label: 'impressions' },
      { value: '175', exactValue: '175', label: 'saves' },
      { value: '80', exactValue: '80', label: 'sends' },
      { value: '+46', exactValue: '46', label: 'followers gained' },
    ],
    performanceNote:
      'Organic post. No paid partnership is implied by this sample.',
    performanceLastUpdated: 'Sep. 13, 2026',
  },
  {
    slot: 'Engineer story',
    tone: 'indigo',
    theme: 'Engineer Story + Community',
    format: 'LinkedIn Post',
    publishedDate: 'September 2, 2026',
    title: 'One Year Into Full-Time Software Engineering',
    image: '/assets/content/one-year-swe-qa-post-media.png',
    imageShape: 'square',
    imageAlt:
      'One Year Q&A graphic for a student and early-career software engineering discussion.',
    previewText: 'One Year Into Full-Time Software Engineering',
    sample:
      'A Q&A invitation for students and early-career engineers about my first year in full-time software engineering.',
    demonstrates:
      'People engage with my lived experience as an early-career engineer, not only opportunity lists.',
    href: 'https://www.linkedin.com/posts/kellychen0921_softwareengineering-earlycareer-techcareers-ugcPost-7501011850495479809-hG-c',
    ctaLabel: 'View on LinkedIn',
    performance: [
      { value: '4.6K', exactValue: '4,600', label: 'impressions' },
      { value: '68', exactValue: '68', label: 'profile viewers' },
      { value: '25', exactValue: '25', label: 'link engagements' },
      { value: '7', exactValue: '7', label: 'comments' },
    ],
    performanceNote:
      'This card is about personal credibility and engineering voice, not maximum reach.',
    performanceLastUpdated: 'Sep. 13, 2026',
  },
];

export const contentPostToToolRows = [
  {
    tone: 'gold',
    postLabel: 'Opportunity post',
    postTitle: 'Conference strategy posts',
    postScreenshot: null,
    postImageAlt: '',
    postSummary:
      'Public notes about timing, eligibility, funding, and access become inputs for tools students can use before deadlines sneak up.',
    toolLabel: 'ApplyFirst',
    toolTitle: 'Opportunity intelligence students can act on earlier',
    toolImage: '/assets/project-applyfirst-programs-desktop.png',
    toolImageAlt: 'ApplyFirst opportunity directory with searchable programs and filters.',
    resultTitle: 'Student use case',
    result:
      'A student can track recurring programs, eligibility, timing, and next actions in one place.',
    href: 'https://applyfirst-careers.pages.dev/',
    ctaLabel: 'Join ApplyFirst Waitlist',
  },
  {
    tone: 'teal',
    postLabel: 'Conference post',
    postTitle: 'Is a conference worth it this year?',
    postScreenshot: null,
    postImageAlt: '',
    postSummary:
      'Conference posts become a practical planning resource instead of staying as scattered advice in the feed.',
    toolLabel: 'Conference Leverage Planner',
    toolTitle: 'A planning system for rooms, sponsors, funding, and follow-up',
    toolImage: '/assets/conference-leverage-planner/01-full-strategy-cover.png',
    toolImageAlt: 'Conference Leverage Planner cover preview.',
    resultTitle: 'Speaking or workshop proof',
    result:
      'The same thinking can support a session with a checklist, funding map, or sponsor-list exercise.',
    href: 'mailto:kellychenmeiyi@gmail.com?subject=Conference%20Leverage%20Planner',
    ctaLabel: 'Request Planner Preview',
  },
];

export const contentAnalytics = {
  source: 'LinkedIn Aggregate Analytics',
  exportedOn: '2026-09-13',
  coverageStart: '2025-09-14',
  coverageEnd: '2026-09-13',
  followers: {
    value: 4627,
    display: '4,627',
    label: 'LinkedIn followers',
    asOf: '2026-09-13',
    period: 'As of Sep. 13, 2026',
  },
  recent30d: {
    start: '2026-08-15',
    end: '2026-09-13',
    period: 'Aug. 15-Sep. 13, 2026',
    impressions: 127393,
    impressionsDisplay: '127K+',
    engagements: 3590,
    engagementsDisplay: '3.59K',
    newFollowers: 567,
    newFollowersDisplay: '+567',
  },
  recent90d: {
    start: '2026-06-16',
    end: '2026-09-13',
    period: 'Jun. 16-Sep. 13, 2026',
    impressions: 199229,
    impressionsDisplay: '199K',
    engagements: 6886,
    engagementsDisplay: '6.9K',
    newFollowers: 1321,
    newFollowersDisplay: '+1,321',
  },
  annual: {
    start: '2025-09-14',
    end: '2026-09-13',
    period: 'Sep. 14, 2025-Sep. 13, 2026',
    impressions: 368420,
    impressionsDisplay: '368K+',
    membersReached: 138584,
    membersReachedDisplay: '138K+',
    engagements: 12163,
    engagementsDisplay: '12.2K',
    newFollowers: 2911,
    newFollowersDisplay: '+2,911',
  },
};

export const contentAudienceDemographics = {
  source: 'LinkedIn Audience Demographics',
  exportedOn: '2026-09-13',
  proofPoints: [
    {
      value: '39%',
      label: 'Entry-level seniority',
      exactLabel: '39% Entry seniority',
    },
    {
      value: '16%',
      label: 'Software Engineer title',
      exactLabel: '16% of followers list Software Engineer as their job title',
    },
    {
      value: '30%',
      label: 'Software Development',
      exactLabel: '30% Software Development industry',
    },
    {
      value: '21%',
      label: 'NYC Metro',
      exactLabel: '21% New York City Metropolitan Area',
    },
  ],
  supportLine:
    '22% Senior seniority · 8% SF Bay Area · 26% at 10,001+ employee organizations',
};

export const contentAudienceActions = {
  eyebrow: 'Audience action',
  title: 'People take the next step.',
  description:
    'The stronger signal is what happens after people see the work: students apply, join beta flows, and raise their hand for resources.',
  total: {
    value: '69',
    label: 'Applications + Signups',
    context:
      'Across the Recruiting Season Accelerator, ApplyFirst, and Conference Playbook interest flow.',
  },
  items: [
    {
      value: '26',
      label: 'Recruiting Accelerator applications',
      detail: 'Applications reviewed for the first cohort; 8 main mentorship seats.',
    },
    {
      value: '32',
      label: 'ApplyFirst unique sign-ups',
      detail: 'External waitlist and beta-interest sign-ups after removing tests and duplicates.',
    },
    {
      value: '11',
      label: 'Conference Playbook sign-ups',
      detail: 'Early-access interest submissions for the conference resource system.',
    },
  ],
  liveEvents:
    'Separate from that: 22+ registrations for current community sessions.',
  note:
    'These are verified application and sign-up actions, not a unique-person count. Event registrations are tracked separately because those forms are still live.',
};

export const linkedInArchive = 'https://www.linkedin.com/in/kellychen0921/recent-activity/all/';

export const contentAudienceProfile = {
  summary:
    'I write for students, emerging engineers, builders, and community organizers who want practical ways to make technical, career, and opportunity decisions less confusing.',
  growthModel: [
    {
      label: 'Notice',
      tone: 'blue',
      title: 'Notice the friction',
      description:
        'Recruiting rooms, conference access, AI hiring, opportunity timing, and product gaps.',
    },
    {
      label: 'Publish',
      tone: 'gold',
      title: 'Test the thinking publicly',
      description:
        'Posts that make the question, tradeoff, or next move easier to see.',
    },
    {
      label: 'Package',
      tone: 'teal',
      title: 'Package what helps',
      description:
        'The ideas that keep resonating become ApplyFirst, planner resources, or sessions.',
    },
  ],
  platforms: [
    {
      label: 'LinkedIn',
      href: linkedInArchive,
    },
  ],
  metrics: [
    {
      value: '4,627',
      label: 'LinkedIn followers',
      period: 'As of Sep. 13, 2026',
    },
    {
      value: '127K+',
      label: 'Latest 30 days impressions',
      period: 'Aug. 15-Sep. 13, 2026',
    },
    {
      value: '3.59K',
      label: 'Latest 30 days engagements',
      period: 'Aug. 15-Sep. 13, 2026',
    },
    {
      value: '+567',
      label: 'Latest 30 days new followers',
      period: 'Aug. 15-Sep. 13, 2026',
    },
  ],
  metricsNote:
    'Metrics are shown from the LinkedIn Aggregate Analytics export dated Sep. 13, 2026.',
  lastUpdated: 'September 13, 2026',
  audienceGroups: [
    {
      label: 'Students',
      tone: 'gold',
      title: 'Students and Emerging Engineers',
      description:
        'People navigating internships, new-grad roles, conferences, fellowships, scholarships, technical confidence, and early career direction.',
    },
    {
      label: 'Builders',
      tone: 'blue',
      title: 'Technical Builders',
      description:
        'Engineers and product-minded builders interested in fintech experiments, AI workflows, MVP architecture, and useful systems.',
    },
    {
      label: 'Communities',
      tone: 'indigo',
      title: 'Community and Program Leaders',
      description:
        'Organizers, student leaders, and partners looking for practical sessions, resource sharing, and thoughtful access work.',
    },
  ],
};

export const contentCredibility = [
  {
    label: 'Engineer',
    tone: 'blue',
    title: 'Grounded in Technical Work',
    description:
      'The content sits next to software engineering experience, fintech context, and technical projects rather than being a separate creator persona.',
    href: '#experience',
    ctaLabel: 'See Experience',
  },
  {
    label: 'Builder',
    tone: 'teal',
    title: 'Connected to Actual Products',
    description:
      'Projects like ApplyFirst, BeamCash, WebPilot, and WriteGuard keep the ideas tied to product decisions, users, and implementation.',
    href: '#projects',
    ctaLabel: 'See Projects',
  },
  {
    label: 'Organizer',
    tone: 'indigo',
    title: 'Informed by Community Work',
    description:
      'Girls Who Code, Rewriting the Code, conference trips, and student programming keep the resource work grounded in real community needs.',
    href: '#community',
    ctaLabel: 'See Community',
  },
  {
    label: 'Speaker',
    tone: 'rose',
    title: 'Built for Live Rooms Too',
    description:
      'The same themes show up in workshops, talks, and events around career leverage, technical growth, and opportunity access.',
    href: '#speaking',
    ctaLabel: 'See Speaking',
  },
];

export const contentResourceGroups = [
  {
    status: 'Live App / Private Beta',
    title: 'ApplyFirst',
    description:
      'A private-beta directory for early programs, fellowships, scholarships, and resources students often find too late.',
    image: '/assets/project-applyfirst-programs-desktop.png',
    imageAlt:
      'ApplyFirst opportunity directory showing searchable programs and saved status.',
    forLabel: 'For Students Tracking Opportunity Timing',
    proof: '32 unique external waitlist and beta-interest sign-ups.',
    href: 'https://applyfirst-careers.pages.dev/',
    ctaLabel: 'Join Waitlist',
    items: [
      {
        title: 'Searchable Program Directory',
        meta: 'Live direction',
        description: 'A searchable early-career resource layer for programs, fellowships, scholarships, prep programs, and high-signal opportunities.',
      },
      {
        title: 'Saved Programs',
        meta: 'Beta workflow',
        description: 'Shortlisting and tracking behavior for students who need to prepare before the application window opens.',
      },
      {
        title: 'Signal Model',
        meta: 'In validation',
        description: 'Timing, eligibility, confidence, source trust, and opening-soon signals are being tested before broader alerts.',
      },
    ],
  },
];

export const contentPipeline = [
  {
    tone: 'teal',
    title: 'Opportunity Timing Notes',
    description:
      'Notes on recurring openings, timing patterns, and what students should watch before applications go live.',
  },
  {
    tone: 'blue',
    title: 'Conference Leverage Planner Launch',
    description:
      'A clearer preview and request or download path for the beta planner once the final files and delivery flow are ready.',
  },
  {
    tone: 'rose',
    title: 'LinkedIn Notes into Guides',
    description:
      'Turning useful public posts into cleaner guides, checklists, templates, and resource notes.',
  },
  {
    tone: 'indigo',
    title: 'Workshops and Panels',
    description:
      'Possible future sessions around career leverage, conference prep, opportunity access, technical portfolios, and community events.',
  },
];

export const contentPartnerships = {
  title: 'Work Together',
  description:
    'Content, sessions, and resources for early-career tech.',
  philosophyLabel: 'Collaboration filter',
  philosophy:
    'The strongest fit teaches something concrete first. Distribution comes after the work is useful.',
  offerHeading: 'Build one useful thing people can read, use, or bring into a room.',
  brief: [
    {
      label: 'Fit',
      text: 'Developer tools, education programs, conferences, and early-career communities.',
    },
    {
      label: 'Bring',
      text: 'A program, tool, event, or student question worth explaining clearly.',
    },
    {
      label: 'Filter',
      text: 'Teach something useful first. Distribution comes after.',
    },
  ],
  goals: [
    'Grow practical systems for early-career opportunity access.',
    'Turn strong public notes into resources, sessions, and product feedback loops.',
  ],
  asks: [
    'Bring a program, tool, event, or student question worth explaining clearly.',
    'Collaborate on one useful artifact before asking for broad promotion.',
  ],
  fit:
    'Best fit: developer tools, education programs, student opportunities, technical communities, conferences, and early-career resources.',
  pricing:
    'Scoped around the goal, deliverable, timeline, usage rights, and whether the work involves writing, speaking, facilitation, or resource design.',
  options: [
    {
      label: 'Opportunity Education',
      tone: 'gold',
      title: 'Sponsored opportunity guide',
      description:
        'A LinkedIn post explaining who a program is for and how to apply.',
    },
    {
      label: 'Event Content',
      tone: 'teal',
      title: 'Conference coverage',
      description:
        'An attendee prep guide or a recap readers can put to use.',
    },
    {
      label: 'Workshop Resource',
      tone: 'indigo',
      title: 'Workshop and worksheet',
      description:
        'A hands-on session with a checklist, tracker, or worksheet to take home.',
    },
    {
      label: 'Product Education',
      tone: 'rose',
      title: 'Product walkthrough',
      description:
        'I try your tool on a real task and show readers what worked and where I got stuck.',
    },
  ],
  principles: [
    'Useful education comes first.',
    'Paid relationships should be disclosed.',
    'No forced positive verdicts or hidden rankings.',
    'Independent work does not imply employer or organization endorsement.',
  ],
  process: [
    'Share the goal and audience.',
    'Define the useful artifact.',
    'Align on disclosure and usage rights.',
    'Publish or deliver when audience-ready.',
  ],
};

export const conferencePlannerProduct = {
  label: 'Beta Resource Bundle',
  title: 'Conference Leverage Planner',
  description:
    'A beta planner for deciding whether a conference is worth it, finding funding paths, reading sponsor intent, and following up well.',
  image: '/assets/conference-leverage-planner/01-full-strategy-cover.png',
  imageAlt: 'Conference Leverage Planner cover preview.',
  forLabel: 'For Conference Planning And Funding Strategy',
  proof: '11 early-access interest submissions.',
  primaryCta: {
    label: 'Request Beta Planner',
    href: 'mailto:kellychenmeiyi@gmail.com?subject=Conference%20Leverage%20Planner%20Full%20Bundle',
  },
  secondaryCta: {
    label: 'Request Free Lite Kit',
    href: 'mailto:kellychenmeiyi@gmail.com?subject=Conference%20Leverage%20Planner%20Free%20Lite%20Kit',
  },
};

export const skillGroups = [
  { title: 'Languages', items: ['C++', 'Java', 'TypeScript', 'SQL'] },
  { title: 'Backend & systems', items: ['Spring Boot', 'REST APIs', 'Apache Kafka', 'Node.js'] },
  { title: 'Data & infrastructure', items: ['Cassandra', 'MongoDB', 'Oracle Database', 'Cloudflare Workers & D1'] },
  { title: 'AI tools & reliability', items: ['MCP agent tools', 'Structured model outputs', 'Idempotent writes', 'Provider reconciliation'] },
  { title: 'Engineering quality', items: ['Vitest', 'Browser regression tests', 'Workload & stress testing'] },
  { title: 'Frontend', items: ['React', 'Angular'] },
];
