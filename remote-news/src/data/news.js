export const newsPosts = [
  {
    id: 1,
    title: 'Q1 2026 Town Hall Recap',
    excerpt:
      'Key highlights from our quarterly all-hands meeting including revenue milestones and product roadmap updates.',
    content: `Our Q1 town hall brought the entire company together to celebrate a strong start to the year. CEO Lisa Park shared that we've exceeded our revenue targets by 12% and welcomed three new enterprise clients.

The product team unveiled the roadmap for the next quarter, with a focus on improving our core platform performance and launching the much-anticipated collaboration features. Engineering lead Sarah Chen demonstrated the new real-time dashboard that will ship in March.

Looking ahead, we're planning to expand our Austin office and open a new hub in Berlin. The People team will share more details about relocation opportunities in the coming weeks.`,
    authorId: 2,
    publishedAt: '2026-02-05T10:00:00Z',
    category: 'company',
    featured: true,
  },
  {
    id: 2,
    title: 'New PTO Policy Effective March 1st',
    excerpt:
      'We are updating our time-off policy to offer more flexibility and better support work-life balance.',
    content: `Starting March 1st, we're moving to a flexible PTO model. Instead of accruing days, all full-time employees will have access to unlimited paid time off, with a minimum of 15 days per year.

The key changes include: no more rollover tracking, simplified approval through your direct manager, and a new "recharge week" in August where the entire company takes a week off together.

Please review the full policy document in the HR portal and reach out to Priya Patel with any questions.`,
    authorId: 5,
    publishedAt: '2026-02-03T14:30:00Z',
    category: 'hr',
    featured: false,
  },
  {
    id: 3,
    title: 'Engineering Team Wins Innovation Award',
    excerpt:
      'Our platform team received the TechForward Innovation Award for the real-time analytics engine.',
    content: `We're thrilled to announce that our engineering team has been recognized with the 2026 TechForward Innovation Award for their work on the real-time analytics engine.

The project, led by David Kim and Tom Anderson, processes over 2 million events per second with sub-100ms latency. The judges highlighted our novel approach to stream processing and the elegant API design.

Congratulations to the entire platform team! The award ceremony will be held at the TechForward Conference in San Jose on March 15th.`,
    authorId: 4,
    publishedAt: '2026-01-28T09:00:00Z',
    category: 'engineering',
    featured: false,
  },
  {
    id: 4,
    title: 'Welcome Our 3 New Team Members',
    excerpt:
      'Meet the newest additions to the Acme family joining Engineering and Design this February.',
    content: `Please join us in welcoming three talented individuals who started this month:

Alex Rivera joins the Engineering team as a Full-Stack Developer. He comes from Stripe where he worked on payment infrastructure for three years. Alex is based in our SF office.

Nina Kowalski joins the Design team as a Visual Designer. She previously led brand design at a YC startup and brings a keen eye for typography and motion design. Nina will be working remotely from Portland.

Ray Tanaka joins Engineering as a QA Engineer. With 5 years of experience in test automation at Microsoft, Ray will help us build out our testing infrastructure. He's based in our New York office.`,
    authorId: 5,
    publishedAt: '2026-01-24T11:00:00Z',
    category: 'company',
    featured: false,
  },
  {
    id: 5,
    title: 'Office Sustainability Initiative Launched',
    excerpt:
      'Our new green initiative aims to reduce office carbon footprint by 40% by end of year.',
    content: `We're excited to launch our Office Sustainability Initiative, a company-wide effort to reduce our environmental impact.

Key programs include: transitioning to 100% renewable energy in all offices by Q3, replacing single-use items in kitchens with reusable alternatives, and partnering with a carbon offset provider for all business travel.

James Wilson from Marketing will be leading the communications around this initiative. If you'd like to join the Green Committee, sign up through the internal portal. Our first meeting is February 20th.`,
    authorId: 6,
    publishedAt: '2026-01-20T16:00:00Z',
    category: 'company',
    featured: false,
  },
]

export function getNewsById(id) {
  return newsPosts.find((n) => n.id === id)
}

export function getNewsByCategory(category) {
  if (!category || category === 'all') return newsPosts
  return newsPosts.filter((n) => n.category === category)
}

export const categories = [...new Set(newsPosts.map((n) => n.category))]
