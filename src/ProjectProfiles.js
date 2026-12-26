import { beamCashDemo, curioCaseStudy, projects } from './portfolioData.js';

// The illustrated clip uses Curio's sample transcript. Keep the product views
// below it tied to the original, uncropped screenshots in the case study.
export const curioCover = '/assets/project-previews/curio-work-log.webp';
export const curioClip = '/assets/project-previews/curio-work-log.mp4';
function curioScreen(name, notes) {
  const { src, alt } = curioCaseStudy.images.find(image => image.title === name);
  return { src, alt, ...notes };
}

// Captures of ApplyFirst's WelcomeSetup controls with a sample student profile.
export const applyFirstSetup = {
  blank: '/assets/project-previews/large/applyfirst-blank.webp',
  chosen: '/assets/project-previews/large/applyfirst-chosen.webp',
  enable: '/assets/project-previews/large/applyfirst-enable.webp',
};

export const tandemArt = {
  cafe: '/assets/project-previews/tandem-cafe.webp',
  builder: '/assets/project-previews/tandem-builder.webp',
  mark: '/assets/tandem-mark-option3.png',
};

// The four shares and room prices come from the portfolio's cabin demo.
export const cabinGroup = [
  { name: 'Quinn', message: 'Can I get a private room?', item: 'Private room A', share: 405 },
  { name: 'Mina', message: 'Me too, if it fits my budget.', item: 'Private room B', share: 405, limit: 419 },
  { name: 'Noah', message: 'I’ll share. I need gear too.', item: 'Shared room + gear', share: 350 },
  { name: 'Tess', message: 'I’ll take the other bed!', item: 'Shared room', share: 295 },
];

// A single change to the cabin example. The original screenshots always
// show version 1, even when someone explores the lower price.
export function cabinQuote(includeRental) {
  const original = cabinGroup.reduce((sum, friend) => sum + friend.share, 0);
  const rental = 55;
  return {
    rental,
    total: includeRental ? original : original - rental,
    version: includeRental ? 1 : 2,
    accepted: includeRental ? 2 : 0,
  };
}

const skanPay = projects.find(project => project.slug === 'skanpay');
// One illustrated order, shared by the scroll sequence and the original storyboard.
const bill = 10;
const voucher = 2;
export const skanPayOrder = { bill, voucher, balance: bill - voucher };

function agreementStatus(includeRental) {
  const { total, accepted, version } = cabinQuote(includeRental);
  return ['Quote ' + version + ' · $' + total.toLocaleString('en-US'), accepted + ' of ' + cabinGroup.length + ' agreed'];
}

export const projectProfiles = {
  beamcash: {
    build: 'I built BeamCash so vendors don’t lose sales when customers use a different payment app.',
    scenario: 'Maria’s Tamales · $10 market order in test mode',
    screens: [
      {
        label: 'QR sign',
        src: beamCashDemo.sign,
        alt: 'Maria’s Tamales QR sign with options to print, download or copy the checkout link.',
        title: 'One sign for every order',
        caption: 'Maria can keep the same sign on her table all weekend, even when every order costs something different.',
        facts: [['On the sign', 'Maria’s Tamales'], ['At checkout', 'Buyer enters the price']],
        detail: 'I linked the QR code to the shop. Maria can print the sign or share the same checkout link directly.',
      },
      {
        label: 'Amount',
        src: beamCashDemo.checkout,
        alt: 'The buyer sees Maria’s Tamales and selects $10 from the suggested amounts.',
        title: 'What if we use different apps?',
        caption: 'The scan opens Maria’s checkout in a browser. The buyer can pay without installing BeamCash or creating an account.',
        facts: [['Quick amounts', '$5, $10, $20'], ['Other orders', 'Enter a custom amount']],
        detail: 'I carried the chosen amount into the review screen so the buyer can check the total before paying.',
      },
      {
        label: 'Review',
        src: beamCashDemo.review,
        alt: 'Maria’s Tamales, the $10 total, wallet and card options, and the Use Test Payment button.',
        title: 'Is this the right shop?',
        caption: 'At a crowded market, a buyer can easily scan the sign at the next stall. I put the shop name beside the total for one last check.',
        facts: [['Paying', 'Maria’s Tamales'], ['Total', '$10.00']],
        detail: 'I connected the checkout to Stripe in test mode, using PaymentSheet on mobile and Elements on the web.',
      },
      {
        label: 'Receipt',
        src: beamCashDemo.receipt,
        alt: 'BeamCash test receipt marked Paid for $10.00 to Maria’s Tamales.',
        title: 'Did the payment go through?',
        caption: 'I ran a $10 test payment. The buyer gets a receipt with Maria’s shop name, the time and a reference for that order.',
        facts: [['Method', 'Card'], ['Buyer’s receipt', 'Paid · $10.00']],
        detail: 'I included the payment reference so the buyer can tell two orders for the same amount apart.',
      },
      {
        label: 'Activity',
        src: beamCashDemo.activity,
        alt: 'Maria’s dashboard shows $10 received today and the same $10 test payment marked Confirmed.',
        title: 'Back at the counter',
        caption: 'Maria can confirm the sale on her own phone while the buyer puts theirs away.',
        figures: [['Before', '$0'], ['Test sale', '+$10'], ['Today', '$10']],
        detail: 'I put recent payments beside the daily total. Maria can match the confirmed $10 entry to the order she just handed over.',
      },
    ],
    technology: ['Expo / React Native', 'Express', 'SQLite', 'Stripe'],
  },
  applyfirst: {
    build: 'I built ApplyFirst for students who find the right program just after applications close.',
    scenario: 'Maya’s search for an early engineering program',
    screens: [
      {
        label: 'Directory',
        src: '/assets/project-previews/large/applyfirst.webp',
        alt: 'ApplyFirst directory with program filters, timing and shortlist actions.',
        title: 'What if applications are closed?',
        caption: 'Maya can save Microsoft Explore now and come back when the next application opens.',
        facts: [['Program', 'Microsoft Explore'], ['Directory status', 'Watching']],
        detail: 'I kept closed programs searchable by class year and role, with the official source beside each listing.',
      },
      {
        label: 'My Focus',
        src: '/assets/project-previews/large/applyfirst-preferences.webp',
        alt: 'My Focus settings for class year, career interest, alert timing and email delivery.',
        title: 'Choose what to follow',
        caption: 'Maya wants to hear about programs that fit her first year of college. She can add deadline reminders later.',
        facts: [['Class year', 'Freshman'], ['Role', 'Software Engineering']],
        detail: 'I built a preview of the matching programs so students can check what they’ll hear about before turning on email.',
      },
      {
        label: 'Timing',
        src: '/assets/project-previews/large/applyfirst-timing.webp',
        alt: 'Program list with Watching, Opening soon, Open now and Deadline soon labels.',
        title: 'When should Maya get an alert?',
        caption: 'A program usually opens this month. Is that enough to email everyone who follows it?',
        choice: {
          label: 'Official posting confirms the opening',
          on: ['Open now', 'Send the alert'],
          off: ['Watching', 'Hold the alert'],
          explanation: 'The usual application season is a clue. I hold uncertain updates for review until the official source confirms the opening.',
        },
        detail: 'I check the official source before sending an opening alert to students whose preferences match.',
      },
      {
        label: 'Email',
        src: '/assets/project-previews/large/applyfirst-email.webp',
        alt: 'Sample ApplyFirst email for First Play explaining the freshman software engineering match and linking to the official source.',
        title: 'Why did I get this email?',
        caption: 'This sample email tells Maya why First Play fits her interests and takes her straight to the official posting.',
        facts: [['Applications', 'Open'], ['Deadline', 'Not confirmed yet']],
        detail: 'I track opening and deadline information separately so a missing date doesn’t hold up a verified opening.',
      },
    ],
    technology: ['React', 'Cloudflare Workers', 'D1'],
    source: 'https://github.com/kelly0921/ApplyFirst',
  },
  writeguard: {
    heading: 'The refund went through.\nThe reply didn’t.',
    build: 'I built WriteGuard because an AI agent’s retry can turn one refund into two.',
    scenario: 'Simulated refund · The provider’s reply gets lost',
    screens: [
      {
        label: 'Refund',
        src: '/assets/project-previews/large/writeguard.webp',
        alt: 'WriteGuard sits between the AI agent and the payment provider to track actions across retries.',
        title: 'One refund, several attempts',
        caption: 'An agent can give every attempt a new ID, even when it’s trying to refund the same purchase.',
        facts: [['Request ID', 'Changes on retry'], ['Refund identity', 'Stays the same']],
        detail: 'I built WriteGuard to track the refund across attempts. PostgreSQL keeps the outcome available to the next request.',
      },
      {
        label: 'Rules',
        src: '/assets/project-writeguard-product-journey.png',
        alt: 'A developer reviews suggested rules before WriteGuard generates the integration and its checks.',
        title: 'Who sets the rules?',
        caption: 'AI suggests which fields identify a refund. A developer decides which suggestions to use.',
        facts: [['During setup', 'Developer approval'], ['During a refund', 'Generated rules']],
        detail: 'I turned the approved rules into TypeScript code and failure tests. The refund path runs without calling a model.',
      },
      {
        label: 'Retry',
        src: '/assets/project-previews/large/writeguard-comparison.webp',
        alt: 'In the simulation, retrying immediately issues two refunds. Checking the provider first leaves one refund.',
        title: 'Should the agent try again?',
        caption: 'The provider issued the refund, but the agent never heard back. What happens next?',
        choice: {
          label: 'Check the provider before retrying',
          on: ['Original refund found', '1 refund'],
          off: ['Immediate retry', '2 refunds'],
          explanation: 'In this simulation the second request has a new ID. The provider processes it again and the customer gets paid twice.',
        },
        detail: 'I mark the outcome as unknown after a timeout. WriteGuard finds the original refund and stops the retry.',
      },
      {
        label: 'Evidence',
        src: '/assets/project-previews/large/writeguard-receipt.webp',
        alt: 'Verification receipt listing the checks that passed, limitations and provider checks that did not run.',
        title: 'What did the test prove?',
        caption: 'The generated tests passed against a simulated provider. The receipt spells out how far that evidence goes.',
        facts: [['Simulated adapter', 'Passed'], ['Real provider', 'Not run']],
        detail: 'I included the checks that didn’t run so a developer can see exactly what to verify with their payment provider.',
      },
    ],
    technology: ['TypeScript', 'PostgreSQL', 'Vitest'],
    source: 'https://github.com/kelly0921/writeguard',
  },
  curio: {
    build: 'I built Curio because I kept losing good ideas in my saved videos.',
    scenario: 'From a saved video to a work log',
    reading: { label: 'Example source · Julia Evans', href: 'https://jvns.ca/blog/brag-documents/' },
    screens: [
      curioScreen('Capture', {
        label: 'Capture',
        title: 'What if the video is private?',
        caption: 'Paste a link once. Curio keeps the original so you can revisit the creator’s work later.',
        facts: [['Accessible video', 'Extract the evidence'], ['Restricted video', 'Save the link']],
        detail: 'I check captions, transcripts and visible text. If there’s too little to go on, Curio saves the source without inventing a summary.',
      }),
      curioScreen('Learning Resource', {
        label: 'Guide',
        title: 'Whose advice is this?',
        caption: 'The video suggests a three-line note at the end of the day. Julia Evans offers a way to use those notes months later.',
        facts: [['Video', 'Decision, outcome, lesson'], ['Research', 'Keep a brag document']],
        detail: 'I separated the creator’s advice from the research Curio adds, with a citation readers can check for themselves.',
      }),
      curioScreen('Library', {
        label: 'Library',
        title: 'Find it by idea',
        caption: 'You remember the tip about keeping a work log. Who posted it, and on which app?',
        facts: [['Search for', 'Work log'], ['Guide', 'Document outcomes while context is fresh']],
        detail: 'I made transcripts and text inside videos searchable alongside the guides, so a phrase can lead back to the original save.',
      }),
      curioScreen('For You', {
        label: 'For You',
        title: 'When is a save worth revisiting?',
        caption: 'The work log comes back with a reason to open it. Those notes could help with a review or a mentoring conversation.',
        facts: [['Saved idea', 'A daily work log'], ['Next use', 'Prepare for a review']],
        detail: 'I built For You to connect related ideas across the library and show which saves each suggestion came from.',
      }),
    ],
    technology: ['Expo / React Native', 'OpenAI', 'Better Auth', 'D1'],
    source: 'https://github.com/kelly0921/Curio',
  },
  commit: {
    build: 'I built Commit so one friend doesn’t have to front the cost of a group trip.',
    scenario: 'Fictional cabin trip · Simulated payments',
    screens: [
      {
        label: 'Quote',
        src: '/assets/project-previews/large/commit.webp',
        alt: 'The cabin quote for February 12–14 lists shared spaces, private rooms, shared beds and rental gear.',
        title: 'Why does Noah pay $55 more?',
        caption: 'Noah and Tess share a room. The $55 gear rental goes on Noah’s share alone.',
        detail: 'AI helps interpret requests. I wrote the rules that enforce budgets, rank eligible stays and check that the four shares add up to $1,455.',
      },
      {
        label: 'Share',
        src: '/assets/project-previews/large/commit-acceptance.webp',
        alt: 'Mina reviews her $405 share for private room B against her private $419 limit.',
        title: 'What stays private?',
        caption: 'The group sees Mina’s $405 share for a private room. Only Mina sees her limit.',
        detail: 'I kept private limits out of the data sent to friends. If a stay is too expensive, Commit rules it out without saying whose budget it exceeded.',
      },
      {
        label: 'Agreement',
        src: '/assets/project-previews/large/commit-accepted.webp',
        alt: 'Mina has accepted the same terms as one other person. Two friends still need to agree.',
        title: 'What if the price drops?',
        caption: 'I tied each person’s consent to one quote. Try removing Noah’s rental.',
        choice: {
          label: 'Include Noah’s $' + cabinQuote(true).rental + ' rental',
          on: agreementStatus(true),
          off: agreementStatus(false),
          explanation: 'The group saves $55, but the old approvals no longer count. All four must accept the new split before anyone can authorize payment.',
        },
        detail: 'Once all four agree, each friend authorizes their share in PayPal Sandbox. The organizer confirms collection separately.',
      },
    ],
    technology: ['TypeScript', 'Node.js', 'SQLite', 'PayPal Sandbox'],
    source: 'https://github.com/kelly0921/Commit',
  },
  skanpay: {
    scenario: 'A proposed checkout for vouchers and gift credit',
    build: 'I co-founded SkanPay to let shoppers use their rewards and pay the balance in one checkout.',
    screens: [{
      label: skanPay.previewLabel,
      src: '/assets/project-previews/large/skanpay.webp',
      alt: skanPay.previewAlt,
      title: 'One handoff at the register',
      caption: 'A shopper has a $2 voucher and a $10 bill. Could they use the voucher and pay the balance in one visit to the register?',
        figures: [['Bill', '$' + bill], ['Voucher', '−$' + voucher], ['To pay', '$' + skanPayOrder.balance]],
        detail: 'I researched and mapped the handoff. The cashier scans one code, applies the voucher and collects the remaining $8.',
    }],
    technology: ['QR redemption design', 'Astro site prototype'],
  },
  tandem: {
    build: 'I built Tandem because two ambitious people can want very different lives.',
    scenario: 'Nina’s answers · A sample run of the local quiz',
    screens: [
      {
        label: 'Quiz',
        src: '/assets/project-previews/large/tandem-quiz.webp',
        alt: 'Nina selects Building something, High risk / high upside, Startup chaos and Emotionally grounded.',
        title: 'What does ambition look like?',
        caption: 'Nina likes startup chaos. She wants someone who brings a little steadiness to her day.',
        facts: [['Her routine', 'Startup chaos'], ['In a partner', 'Emotionally grounded']],
        detail: 'I asked about work, risk and routines separately from what someone wants in a partner. The answers can point in different directions.',
      },
      {
        label: 'Result',
        src: '/assets/project-previews/large/tandem-result.webp',
        alt: 'The local prototype shows Builder as Nina’s ambition archetype on the waitlist confirmation screen.',
        title: 'How Nina got Builder',
        caption: 'Building something, taking a big risk and living with startup chaos each give Nina a Builder point.',
        figures: [['Builder', '3'], ['Accelerator', '1'], ['Stabilizer', '1']],
        detail: 'I let answers count toward more than one type. High risk also scores for Accelerator, and a grounded partner adds a Stabilizer point.',
      },
      {
        label: 'Types',
        src: '/assets/project-previews/large/tandem-types.webp',
        alt: 'Tandem’s six illustrated archetypes are Builder, Stabilizer, Accelerator, Creator, Operator and Explorer.',
        title: 'Six ways to be ambitious',
        caption: 'Someone who loves starting projects might enjoy sharing a life with someone who likes making plans stick.',
        facts: [['Builder', 'Starts new projects'], ['Operator', 'Turns plans into routines']],
        detail: 'I designed the six illustrated types as a way to start a conversation about how two people’s priorities might fit together.',
      },
      {
        label: 'Home',
        src: '/assets/project-previews/large/tandem.webp',
        alt: 'Tandem’s landing page invites New York singles to take the quiz above an illustration of a couple at a table.',
        title: 'Testing the idea in New York',
        caption: 'Would New York singles in their twenties find this a useful way to describe themselves?',
        facts: [['Available', 'Quiz and waitlist'], ['Still an idea', 'Matching people']],
        detail: 'I built a landing page and connected the quiz to a waitlist to test interest before building a matching service.',
      },
    ],
    technology: ['HTML / CSS', 'JavaScript', 'Tally'],
  },
  webpilot: {
    build: 'I built WebPilot to turn scattered website feedback into a plan a developer can follow.',
    scenario: 'Smith Accounting · A fictional client review and WordPress plan',
    screens: [
      {
        label: 'Review',
        src: '/assets/project-previews/large/webpilot-review.webp',
        alt: 'WebPilot compares the original homepage copy with the proposal and lets the client approve, request changes or reject it.',
        title: 'What would a visitor read?',
        caption: 'Smith Accounting wants more consultation requests. The proposed headline gives a visitor a reason to book.',
        facts: [['Before', 'Welcome to Smith Accounting.'], ['Proposed', 'Get clear answers about your business finances.']],
        detail: 'I put the draft beside the original so the client can approve it, ask for edits or reject the change.',
      },
      {
        label: 'Plan',
        src: '/assets/project-previews/large/webpilot-plan.webp',
        alt: 'The Smith Accounting WordPress implementation package with approved copy, heading order, suggested blocks and booking button details.',
        title: 'From approval to WordPress',
        caption: 'Once the client approves the wording, the developer needs to know where it goes and what the button should do.',
        facts: [['Page section', 'Homepage hero'], ['Primary button', 'Schedule a Consultation']],
        detail: 'I grouped the approved copy, heading order, suggested blocks and links into a plan. A developer applies it in WordPress.',
      },
      {
        label: 'Brief',
        src: '/assets/project-previews/large/webpilot.webp',
        alt: 'A sample WebPilot workspace with the client brief, audience, business goals and open questions.',
        title: 'What does the draft draw on?',
        caption: 'A new assignment usually starts with familiar questions. Who is this page for, and what should they do next?',
        facts: [['Client brief', 'Audience, voice and goals'], ['Page evidence', 'Captures and notes']],
        detail: 'I saved that context with each website so an AI draft can use the same brief across a copy edit, an audit or a new FAQ.',
      },
      {
        label: 'Checks',
        src: '/assets/project-previews/large/webpilot-delivery.webp',
        alt: 'WebPilot delivery checks flag missing human review and unfinished delivery notes in a sample project.',
        title: 'Is the handoff ready?',
        caption: 'Five of seven checks are ready in this example. Two things still need the consultant’s attention.',
        facts: [['Human review', 'Confirm approval'], ['Delivery notes', 'Add a client note']],
        detail: 'I linked each check to the unfinished work so the consultant can resolve open requests before sending the package.',
      },
    ],
    technology: ['Next.js', 'TypeScript', 'OpenAI API', 'Local JSON storage'],
  },
};
