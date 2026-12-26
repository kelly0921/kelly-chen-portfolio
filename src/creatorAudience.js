// LinkedIn AggregateAnalytics_Kelly Chen_2026-09-05_2026-12-03.xlsx.
// Discovery, Followers, Audience Demographics and Content Demographics sheets.
export const creatorAudience = {
  periodStart: '2026-09-05',
  periodEnd: '2026-12-03',
  followerDate: '2026-12-03',
  followers: 6207,
  impressions: 439420,
  membersReached: 185273,
  // Content Analytics, Engagement breakdown for the same custom UTC range.
  saves: 2680,
  sends: 570,
  demographics: [
    { label: 'Entry-level seniority', followers: 39, viewers: 34 },
    { label: 'Software Engineer job title', followers: 15, viewers: 11 },
    { label: 'Software development industry', followers: 30, viewers: 24 },
    { label: 'New York City metro area', followers: 20, viewers: 12 },
  ],
};

// Each result belongs to the publication URL in the export. Most Recent Posts
// is a snapshot at export time. Top Posts counts activity in the selected period.
export const selectedPostEvidence = {
  'https://www.linkedin.com/posts/kellychen0921_ai-appliedai-careeropportunities-share-7533105444001624064-7LU9': {
    count: 723, metric: 'saves', asOf: '2026-12-03',
  },
  'https://www.linkedin.com/posts/kellychen0921_resumetips-softwareengineering-earlycareer-share-7510171993921495041-WlZF': {
    count: 64940, metric: 'impressions', start: '2026-09-05', end: '2026-12-03',
  },
  'https://www.linkedin.com/posts/kellychen0921_applyfirstfinds-internships-earlycareers-share-7501712366179393536-tzRY': {
    count: 1278, metric: 'engagements', start: '2026-09-05', end: '2026-12-03',
  },
};
