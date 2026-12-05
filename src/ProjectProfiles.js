export const projectProfiles = {
  beamcash: {
    heading: 'The moment someone stops at a stall',
    story: 'A street performer or pop-up vendor has a few seconds with a customer. I wanted someone carrying only a phone to be able to pay, even if they use a different payment app.',
    build: 'I built the seller setup and buyer checkout around one reusable QR sign. Each scan opens the seller’s page, where the buyer can check the recipient, choose an amount and review the payment. The demo uses Stripe test payments.',
    technology: ['Expo / React Native', 'Express', 'SQLite', 'Stripe'],
  },
  applyfirst: {
    heading: 'The gap between application cycles',
    story: 'By the time a student finds an opportunity list, the program they want may have closed. I wanted students to be able to follow a selective program while applications were still closed.',
    build: 'I built the searchable directory, student preferences and checks against official sources. When an official source confirms an opening, the private beta emails students whose preferences match. It also checks for approaching deadlines. Résumé Coach is a development preview, and Conferences has reached private staging.',
    technology: ['React', 'Cloudflare Workers', 'D1'],
    source: 'https://github.com/kelly0921/ApplyFirst',
  },
  writeguard: {
    heading: 'The refund went through. The reply didn’t.',
    story: 'A backend or agent developer sees a timeout and has to decide whether to retry. The customer may already have received the refund. I built WriteGuard to give that decision a record of what happened.',
    build: 'I designed a TypeScript SDK and CLI that remember an operation, check the provider’s records and decide whether another attempt is safe. The public demo uses a simulated provider. In a separate Stripe test-mode run, an unsafe retry issued two partial refunds. The guard reconciled the same two calls to one verified refund.',
    technology: ['TypeScript', 'PostgreSQL', 'Vitest'],
    source: 'https://github.com/kelly0921/writeguard',
  },
  curio: {
    heading: 'Finding the idea I saved weeks ago',
    story: 'I kept saving useful videos and links, then forgetting which app or folder held them. Curio grew out of wanting to search by the idea I remembered and still find the person who first shared it.',
    build: 'I built the mobile capture flow and research pipeline. A reader can follow a resource back to the original, distinguish the creator’s claims from cited research, and connect related saves. Each invited reader has a separate library.',
    technology: ['Expo / React Native', 'OpenAI', 'Better Auth', 'D1'],
    source: 'https://github.com/kelly0921/Curio',
  },
  commit: {
    heading: 'Agreeing to the trip is the easy part',
    story: 'A group can choose the same destination and still disagree about the price, room or split. I wanted everyone to be able to see precisely what they were agreeing to before anyone authorized a payment.',
    build: 'I built a rules-based comparison of feasible options and tied each person’s acceptance to a particular version of the terms. Changing those terms requires fresh consent. Each buyer separately authorizes their own share in PayPal Sandbox. The submitted prototype uses fictional inventory.',
    technology: ['TypeScript', 'Node.js', 'SQLite', 'PayPal Sandbox'],
    source: 'https://github.com/kelly0921/Commit',
  },
  skanpay: {
    heading: 'One handoff at the register',
    story: 'A shopper may have a voucher, a gift balance and a payment method ready, yet have to present them separately. We explored how a merchant could apply eligible value before the shopper paid the remainder.',
    build: 'As co-founder, I researched the merchant and customer handoff and mapped the redemption sequence. The storyboard follows a single voucher through the proposed checkout. The public site introduces the concept.',
    technology: ['QR redemption design', 'Astro site prototype'],
  },
  tandem: {
    heading: 'What does ambition look like to you?',
    story: 'Two people can both call themselves ambitious and mean very different things about time, priorities or a shared future. I built a small experiment for New York singles to explore those differences.',
    build: 'I designed the Ambition Archetype quiz, landing page and waitlist flow. Visitors can reflect on their own priorities and register interest. The concept is paused at this stage.',
    technology: ['HTML / CSS', 'JavaScript', 'Tally'],
  },
  webpilot: {
    heading: 'From a client comment to a deliverable',
    story: 'A consultant can leave a website review with screenshots, audit results and a client’s comments scattered across several tools. I wanted one editable record of what the client asked for and what the consultant planned to deliver.',
    build: 'I built the workflow that turns AI-generated recommendations for an existing WordPress site into a reviewed proposal and an implementation package. An operator edits suggestions and logs results manually. The paused local prototype uses a fictional client workflow.',
    technology: ['Next.js', 'TypeScript', 'OpenAI API', 'Local JSON storage'],
  },
};
