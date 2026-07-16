export const site = {
  name: "Gani",
  role: "Performance Marketing Specialist & MarTech Enthusiast",
  tagline: "Scaling Businesses Through Data-Driven Performance Marketing",
  email: "hello@ganimarketing.com",
  linkedin: "https://linkedin.com/in/gani",
  whatsapp: "https://wa.me/919999999999",
  calendly: "https://calendly.com/gani/intro",
  location: "Bengaluru, India · Remote-friendly",
  availability: "Available for freelance & full-time",
};

export const stats = [
  { value: "₹10Cr+", label: "Ad budget managed" },
  { value: "20+", label: "Brands scaled" },
  { value: "100+", label: "Campaigns launched" },
  { value: "93", label: "Qualified leads in 26 days" },
];

export const brands = [
  "Acme Retail", "Northwind", "Lumen", "Pulse Fitness", "Everline",
  "Kaleido", "Bloomstack", "Vertex", "Orbital", "Rivet",
  "Sundial", "Halo Labs",
];

export const services = [
  {
    icon: "Target",
    title: "Paid Media Management",
    desc: "Meta, Google, LinkedIn & YouTube campaigns engineered for ROAS, not vanity metrics.",
  },
  {
    icon: "LineChart",
    title: "Analytics & Tracking",
    desc: "GA4, GTM, server-side tagging, and dashboards that answer 'so what?' in one glance.",
  },
  {
    icon: "MousePointerClick",
    title: "Conversion Rate Optimization",
    desc: "Landing pages, funnels, and experiments that turn traffic into revenue.",
  },
  {
    icon: "Workflow",
    title: "MarTech & Automation",
    desc: "CRM, lifecycle, and attribution stacks that make every rupee traceable.",
  },
];

export const caseStudies = [
  {
    slug: "meta-ads-fertility-full-funnel",
    title: "Rebuilt a flat Meta Ads account into a full-funnel system — CPL down 60%, lead volume up 9×",
    industry: "Healthcare · Fertility & IVF",
    metric: "CPL ▼ 60%",
    summary: "A fertility & IVF hospital in Chennai was running disconnected, always-on lead campaigns with rising costs. I restructured the account into a TOFU → MOFU → BOFU architecture across 3 ad accounts — and scaled spend while cost per lead fell.",
    challenge: "Legacy sprawl: 100+ overlapping ad-hoc campaigns across 3 ad accounts, no funnel logic, and rising CPL despite always-on spend. Optimization was firing on proxy clicks instead of real lead events.",
    strategy: "Archived the sprawl and rebuilt around a three-stage funnel. TOFU for authority + education, MOFU for warm retargeting, BOFU for instant-form and WhatsApp capture. Reweighted budget to the 25–44 core age band that drove 80% of leads.",
    tracking: "Rebuilt conversion tracking (Meta Pixel + GTM) so campaigns optimized on real lead events — form submits and WhatsApp conversation-started — not landing-page clicks.",
    optimization: "Weekly creative cadence anchored on patient-testimonial angles, which outperformed offer-led creative on both CTR and CPL. Scaled winning testimonial sets to 2,045 leads at ₹116 CPL.",
    platforms: ["Meta Ads", "WhatsApp Business", "Meta Pixel", "GTM", "Ads Manager"],
    kpis: [
      { label: "CPL", value: "₹127" },
      { label: "CPL change", value: "▼ 60%" },
      { label: "Leads / mo", value: "857" },
      { label: "Peak month", value: "1,132 @ ₹112" },
    ],
    learnings: "Efficiency was structural, not spend-dependent. When budget was cut 60% in June, CPL held at ₹118 instead of reverting — proof the architecture, not the ad spend, was doing the work.",
    extended: {
      caseNumber: "Case Study 01",
      tagline: "Meta Ads · Healthcare Lead Gen",
      eyebrow: "Full-Funnel Restructure · Meta Ads",
      role: "Performance Marketing Specialist",
      platform: "Meta Ads (FB + IG)",
      budget: "₹14.5L+ · 3 ad accounts",
      period: "Aug 2025 – Jun 2026",
      ledger: [
        { metric: "Cost per lead", sub: "Instant-form leads, primary account", before: "₹321", after: "₹127", delta: "▼ 60%" },
        { metric: "Leads per month", sub: "Average monthly volume", before: "92", after: "857", delta: "▲ 9.3×" },
        { metric: "Link CTR", sub: "Click-through on lead campaigns", before: "0.34%", after: "0.64%", delta: "▲ 1.9×" },
        { metric: "Peak month", sub: "Best single-month performance", before: "—", after: "1,132 leads @ ₹112", delta: "Apr 2026" },
      ],
      ledgerNote: "Before = final 2 months of legacy structure · After = 5 months post-restructure. Same account, same offer, same market.",
      statBand: [
        { n: "7,800+", l: "Patient inquiries (form leads + WhatsApp)" },
        { n: "₹27", l: "Cost per WhatsApp conversation started" },
        { n: "84M+", l: "Impressions across 3 accounts" },
        { n: "₹116", l: "CPL on testimonial creative (2,045 leads)" },
      ],
      chart: {
        months: ["Dec", "Jan", "Feb", "Mar", "Apr", "May", "Jun"],
        leads: [29, 154, 976, 1052, 1132, 766, 359],
        cpl: [235, 337, 116, 145, 112, 141, 118],
        restructureAfter: 1,
        note: "Primary account, instant-form lead campaigns. June reflects a planned budget reduction (−60% spend), yet CPL held at ₹118 — the efficiency gains were structural, not spend-dependent.",
      },
      funnel: [
        { tag: "TOFU", title: "Awareness & education", desc: "Fertility myths, symptoms, doctor authority and patient-story reels — building qualified reach at ₹6–15 CPM." },
        { tag: "MOFU", title: "Warm retargeting", desc: "Video viewers and engagers pushed toward consultation content and website lead forms." },
        { tag: "BOFU", title: "Capture", desc: "Instant forms, WhatsApp click-to-message and testimonial-led conversion campaigns for high-intent audiences." },
      ],
      execution: [
        "Consolidated 100+ legacy campaigns across 3 ad accounts into an 8-campaign full-funnel structure with clear naming and budget roles.",
        "Shifted creative strategy to **patient testimonials** after testing — they became the top lead driver (2,045 leads at ₹116 CPL).",
        "Added a **WhatsApp click-to-message layer** for lower-friction inquiries — 2,250+ conversations started at ~₹27 each.",
        "Rebuilt conversion tracking (Pixel + GTM) so optimization ran on real lead events, not proxy clicks.",
      ],
      insights: [
        "**Testimonials beat offers.** Real patient stories outperformed discount-led creative on both CTR and CPL in a trust-sensitive category.",
        "**25–44 drove 80% of leads.** Budget was reweighted to the core age band, cutting waste on low-intent segments.",
        "**Warm audiences convert cheaper.** Funnel sequencing meant BOFU campaigns hit pre-educated users — CPL held even as spend scaled 2.5×.",
        "**Efficiency was structural.** When budget was cut 60% in June, CPL stayed at ₹118 instead of reverting.",
      ],
      pullQuote: {
        text: "Most accounts see CPL rise when spend scales. This one scaled monthly lead volume 9× while CPL fell 60% — because the fix was architecture, not budget.",
        emphasis: "rise",
        label: "Key takeaway",
      },
      dataFootnote: "Data: Meta Ads Manager exports, 3 ad accounts, Aug 2025 – Jun 2026.",
      clientFootnote: "Client details anonymized · Healthcare (Fertility & IVF), Chennai",
    },
  },
  {
    slug: "d2c-fitness-93-leads",
    title: "93 qualified leads in 26 days for a D2C fitness brand",
    industry: "D2C · Fitness",
    metric: "3.4× ROAS",
    summary: "Rebuilt tracking, refreshed creatives, and launched a conversion-first funnel that cut CPL by 62%.",
    challenge: "Rising CAC, broken pixel data, and a landing page bouncing at 78%. Founders were about to pause ads.",
    strategy: "Full-funnel restructure with prospecting, retargeting, and warm-audience layers. Creative testing framework built around one hero UGC angle per week.",
    tracking: "Rebuilt GA4 + GTM with server-side tagging via Stape; enhanced conversions and CAPI for Meta.",
    optimization: "Weekly cadence: kill bottom 20%, scale top 20%, iterate creative angle. Landing page redesigned in Framer.",
    platforms: ["Meta Ads", "Google Ads", "GA4", "GTM", "Stape"],
    kpis: [
      { label: "Qualified leads", value: "93" },
      { label: "Timeframe", value: "26 days" },
      { label: "ROAS", value: "3.4×" },
      { label: "CPL reduction", value: "-62%" },
    ],
    learnings: "Creative velocity beats budget. One clear message shipped weekly outperformed 20 variants shipped monthly.",
  },
  {
    slug: "b2b-saas-pipeline",
    title: "₹4.2Cr pipeline sourced for a B2B SaaS in 6 months",
    industry: "B2B SaaS",
    metric: "4.2Cr pipeline",
    summary: "LinkedIn + Google intent stack with a lightweight lifecycle engine.",
    challenge: "Long sales cycles and no attribution beyond first-touch. Marketing and sales blamed each other.",
    strategy: "ICP-first ABM lists, gated intent assets, and a HubSpot lifecycle model with revenue attribution.",
    tracking: "HubSpot + GA4 + LinkedIn CAPI. Multi-touch attribution model shared weekly with sales.",
    optimization: "Bi-weekly pipeline reviews. Reallocated 40% of spend from awareness to intent within 90 days.",
    platforms: ["LinkedIn Ads", "Google Ads", "HubSpot", "GA4", "Segment"],
    kpis: [
      { label: "Pipeline", value: "₹4.2Cr" },
      { label: "SQL cost", value: "-48%" },
      { label: "Cycle length", value: "-22%" },
      { label: "Timeframe", value: "6 months" },
    ],
    learnings: "In B2B, attribution is a conversation, not a dashboard. Alignment > accuracy.",
  },
  {
    slug: "ecom-scale-2x",
    title: "2× revenue at flat blended CAC for a 7-figure e-comm brand",
    industry: "E-commerce",
    metric: "2× revenue",
    summary: "Consolidated 12 ad accounts, rebuilt creative testing, and shipped a Shopify CRO sprint.",
    challenge: "Diminishing returns on Meta, no incrementality signal, creative fatigue every 10 days.",
    strategy: "Consolidation + Advantage+ Shopping, incrementality testing via geo holdouts, weekly creative sprints.",
    tracking: "GA4, Triple Whale, Meta CAPI, post-purchase surveys for self-reported attribution.",
    optimization: "CRO sprint on PDP + checkout: +18% CVR. Email/SMS lifecycle drove 32% of revenue.",
    platforms: ["Meta Ads", "Google Ads", "Klaviyo", "Triple Whale", "Shopify"],
    kpis: [
      { label: "Revenue", value: "2×" },
      { label: "Blended CAC", value: "Flat" },
      { label: "PDP CVR", value: "+18%" },
      { label: "Email revenue", value: "32%" },
    ],
    learnings: "You cannot media-buy your way out of a broken funnel. Fix conversion first, then scale.",
  },
];

export const timeline = [
  {
    period: "2023 — Present",
    role: "Freelance Performance Marketing Consultant",
    org: "Independent",
    points: [
      "Managing ₹4Cr+ in annual ad spend across D2C, SaaS, and services brands.",
      "Built a repeatable growth playbook adopted by 8 client teams.",
      "Speaker at 2 marketing meetups on server-side tracking.",
    ],
  },
  {
    period: "2021 — 2023",
    role: "Senior Performance Marketing Manager",
    org: "Growth Agency (confidential)",
    points: [
      "Led a team of 5 across paid media, analytics, and CRO.",
      "Owned P&L for a portfolio of 12 accounts, avg ROAS 3.1×.",
      "Rolled out server-side tagging framework across all accounts.",
    ],
  },
  {
    period: "2019 — 2021",
    role: "Performance Marketing Executive",
    org: "In-house · Consumer Brand",
    points: [
      "Scaled Meta + Google spend from ₹8L to ₹65L/month at improving ROAS.",
      "Built the brand's first attribution dashboard in Looker Studio.",
    ],
  },
  {
    period: "2018 — 2019",
    role: "Digital Marketing Analyst",
    org: "Agency",
    points: ["Cut teeth on GA, Search Console, keyword research, and reporting."],
  },
];

export const skills = {
  Ads: ["Meta Ads", "Google Ads", "LinkedIn Ads", "YouTube", "Programmatic", "Apple Search Ads"],
  Analytics: ["GA4", "GTM", "Server-side tagging", "Looker Studio", "BigQuery", "Amplitude", "Mixpanel"],
  CRO: ["A/B testing", "Landing pages", "Heatmaps", "Session replay", "Funnel design", "Copywriting"],
  Marketing: ["Positioning", "ICP research", "Lifecycle", "Email/SMS", "SEO fundamentals", "Attribution"],
  Tools: ["HubSpot", "Klaviyo", "Segment", "Stape", "Triple Whale", "Framer", "Webflow", "Notion", "Zapier"],
};

export const certifications = [
  "Google Ads Search",
  "Google Ads Display",
  "Meta Blueprint",
  "GA4 Certified",
  "HubSpot Inbound",
  "CXL Growth Marketing",
];

export const testimonials = [
  {
    quote: "Gani rebuilt our tracking in a week and our funnel in a month. Our CPL is down 60% and we finally trust the numbers.",
    name: "Ritika S.",
    title: "Co-founder, D2C fitness",
  },
  {
    quote: "Rare combo of media buyer instincts and MarTech chops. He set up server-side tracking cleaner than any agency we've worked with.",
    name: "Aditya K.",
    title: "Head of Growth, B2B SaaS",
  },
  {
    quote: "Straightforward, data-first, and doesn't oversell. Exactly the kind of operator you want next to a founder.",
    name: "Meera P.",
    title: "CEO, Wellness brand",
  },
];

export const posts = [
  { slug: "server-side-tagging-primer", title: "Server-side tagging in 2026: a founder's primer", excerpt: "Why iOS 17, cookie decay, and platform APIs make server-side tagging non-negotiable — and how to ship it in a week.", date: "May 2026", read: "8 min" },
  { slug: "creative-velocity-beats-budget", title: "Creative velocity beats budget", excerpt: "The one metric that predicted growth better than ROAS across every account I ran last year.", date: "Apr 2026", read: "5 min" },
  { slug: "attribution-is-a-conversation", title: "Attribution is a conversation, not a dashboard", excerpt: "How to align marketing and sales on numbers everyone actually trusts.", date: "Mar 2026", read: "6 min" },
  { slug: "ga4-mistakes", title: "5 GA4 mistakes I still see every week", excerpt: "Silent errors that quietly destroy your reporting. Fix them in an afternoon.", date: "Feb 2026", read: "7 min" },
];

export const faqs = [
  { q: "Do you work full-time or freelance?", a: "Both. I'm open to senior full-time roles as well as fractional / project engagements with growing brands." },
  { q: "What industries do you specialize in?", a: "D2C, e-commerce, B2B SaaS, and services. I've also worked with fintech and wellness brands." },
  { q: "What's a typical engagement?", a: "Discovery week → 30/60/90 day plan → weekly ops with clear KPIs. Contracts start at 3 months for retainers." },
  { q: "Do you handle creative production?", a: "I run the strategy and briefs; I collaborate with vetted editors, designers, and UGC creators as needed." },
  { q: "How do you report progress?", a: "Weekly Looker Studio dashboard, weekly async Loom, and a bi-weekly working session." },
  { q: "Where are you based?", a: "Bengaluru, India — working with brands globally." },
];

export const pricing = [
  {
    tier: "Starter",
    price: "₹75k",
    period: "one-off",
    tagline: "Audit + 30-day plan",
    features: [
      "Full audit: ads, tracking, funnel",
      "Prioritized 30-day action plan",
      "GA4 + GTM health check",
      "Async Loom walkthrough",
    ],
    cta: "Book audit",
  },
  {
    tier: "Growth",
    price: "₹1.5L",
    period: "/ month",
    tagline: "Best for early-stage brands",
    features: [
      "1 primary channel managed",
      "Weekly optimization + reporting",
      "Landing page + creative briefs",
      "Bi-weekly working session",
    ],
    cta: "Start growth",
    featured: true,
  },
  {
    tier: "Scale",
    price: "₹2.75L",
    period: "/ month",
    tagline: "For brands at ₹25L+/mo spend",
    features: [
      "Multi-channel media management",
      "Server-side tracking + attribution",
      "CRO sprints (2 / quarter)",
      "Slack access + weekly calls",
    ],
    cta: "Scale with me",
  },
  {
    tier: "Enterprise",
    price: "Custom",
    period: "",
    tagline: "In-house embed / fractional lead",
    features: [
      "Fractional Head of Growth",
      "Team hiring + enablement",
      "MarTech architecture",
      "Board-level reporting",
    ],
    cta: "Let's talk",
  },
];

export const process = [
  { step: "01", title: "Discover", desc: "Deep audit of ads, tracking, funnel, and positioning. No fluff." },
  { step: "02", title: "Build", desc: "Ship tracking, landing pages, and creative briefs before we scale spend." },
  { step: "03", title: "Launch", desc: "Structured campaigns with hypothesis-first tests." },
  { step: "04", title: "Optimize", desc: "Weekly cadence: kill losers, scale winners, iterate creative." },
  { step: "05", title: "Scale", desc: "Compound wins with incrementality testing and lifecycle." },
];

export const industries = ["D2C & E-commerce", "B2B SaaS", "Fintech", "Health & Wellness", "Education", "Local services"];
