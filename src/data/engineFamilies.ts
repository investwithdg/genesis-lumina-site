export interface SubEngine {
  name: string;
  tagline: string;
  description: string;
  mechanism: string;
  impactMetric: string;
}

export interface DimensionCriteria {
  slug: string;
  dimension: "Reliability" | "Efficiency" | "Measurability" | "Transferability" | "Adaptability";
  question: string;
  healthyRead: string;
  impairedRead: string;
}

export interface EngineFamilyData {
  slug: string;
  number: string;
  name: string;
  shortName: string;
  tagline: string;
  iconName: string;
  edge: string;
  plainSummary: string;
  whatItGoverns: string[];
  governingThesis: string;
  warningSigns: {
    symptom: string;
    impact: string;
  }[];
  subEngines: SubEngine[];
  dimensions: DimensionCriteria[];
  caseStudy?: {
    slug: string;
    client: string;
    headline: string;
    description: string;
  };
  recommendedOffer: {
    badge: string;
    title: string;
    description: string;
    href: string;
    cta: string;
  };
}

export const ENGINE_FAMILIES_DATA: Record<string, EngineFamilyData> = {
  growth: {
    slug: "growth",
    number: "01",
    name: "Growth",
    shortName: "Growth",
    tagline: "How your business finds new customers, follows up consistently, and turns interest into steady revenue.",
    iconName: "TrendingUp",
    edge: "edge-green",
    plainSummary:
      "Your Growth engine covers everything that brings money through the door — from how people first hear about you, to how fast you follow up, to how reliably you close deals and earn referrals.",
    whatItGoverns: [
      "Finding and reaching ideal new customers every week",
      "Responding quickly when a new lead reaches out",
      "Following up consistently so good prospects don't go cold",
      "Turning happy clients into steady referrals and repeat business",
      "Knowing which sales efforts actually bring in profitable work",
    ],
    governingThesis:
      "Steady revenue shouldn't depend on whoever is working the hardest that month. When your Growth engine is built properly, new opportunities show up predictably and move cleanly to a yes or no.",
    warningSigns: [
      {
        symptom: "Only the founder can close deals",
        impact: "If you take a week off or get pulled into client work, new sales stop completely.",
      },
      {
        symptom: "Leads wait hours or days for a reply",
        impact: "Interested buyers move on to a faster competitor before your team even follows up.",
      },
      {
        symptom: "Feast-or-famine months",
        impact: "When you're busy delivering, prospecting stops — then two months later the pipeline is empty.",
      },
      {
        symptom: "Guessing what actually works",
        impact: "You spend money on marketing or outreach without clearly seeing which channels pay off.",
      },
    ],
    subEngines: [
      {
        name: "Steady Outbound System",
        tagline: "Consistent weekly prospecting",
        description:
          "A repeatable way to spot ideal prospects and reach out every week without relying on random bursts of effort.",
        mechanism: "Clear target list, automated research, and consistent daily outreach.",
        impactMetric: "Predictable new conversations every week without hiring more reps.",
      },
      {
        name: "Fast Lead Response",
        tagline: "Reply in minutes, not days",
        description:
          "Routes every inquiry immediately, qualifies the fit, and gets the right next step in front of the prospect right away.",
        mechanism: "Instant intake routing, automatic follow-ups, and clean CRM tracking.",
        impactMetric: "Dramatically fewer dropped inquiries and higher close rates.",
      },
      {
        name: "Referral & Partner Loop",
        tagline: "Turn good work into new introductions",
        description:
          "A simple, natural rhythm for asking satisfied clients and partners for introductions right after a win.",
        mechanism: "Post-project check-ins paired with easy referral prompts.",
        impactMetric: "Lower cost to win new clients and warmer sales conversations.",
      },
    ],
    dimensions: [
      {
        slug: "reliability",
        dimension: "Reliability",
        question: "Do new leads and deals come in steadily every month?",
        healthyRead: "New opportunities flow in consistently every week, even during busy delivery seasons.",
        impairedRead: "Sales swing wildly from month to month depending on how much time the owner has to sell.",
      },
      {
        slug: "efficiency",
        dimension: "Efficiency",
        question: "How much wasted time goes into chasing unqualified leads?",
        healthyRead: "Your team spends time talking to qualified buyers because bad fits are filtered early.",
        impairedRead: "Hours disappear every week into dead-end calls and manual follow-up emails.",
      },
      {
        slug: "measurability",
        dimension: "Measurability",
        question: "Can you see where every lead came from and where deals stall?",
        healthyRead: "One simple view shows lead volume, response time, close rate, and cost per customer.",
        impairedRead: "Leads live in scattered inboxes, sticky notes, and spreadsheets with no clear numbers.",
      },
      {
        slug: "transferability",
        dimension: "Transferability",
        question: "Could someone else run the sales process without the founder?",
        healthyRead: "A new salesperson can follow clear scripts, stages, and playbooks and close reliably.",
        impairedRead: "Every pitch and proposal lives solely in the founder's head.",
      },
      {
        slug: "adaptability",
        dimension: "Adaptability",
        question: "Can you test a new offer or market without starting from scratch?",
        healthyRead: "You can adjust messaging or target a new audience in days using the same sales process.",
        impairedRead: "Changing an offer feels chaotic and forces you to reinvent how you sell.",
      },
    ],
    caseStudy: {
      slug: "optimist",
      client: "Optimist Business Solutions",
      headline: "From Bottleneck to Breakthrough.",
      description:
        "Redesigned a slow 2-week manual intake process into a 1-day guided flow — cutting 51% of unnecessary steps.",
    },
    recommendedOffer: {
      badge: "START WITH CLARITY",
      title: "Audit by Lumina — $297",
      description: "Score your Growth engine alongside the rest of your business in 20 minutes.",
      href: "/field-guides/audit",
      cta: "Get Audit by Lumina ($297)",
    },
  },

  operations: {
    slug: "operations",
    number: "02",
    name: "Operations",
    shortName: "Operations",
    tagline: "How your business delivers on every promise — on time, on budget, and without constant firefighting.",
    iconName: "Cog",
    edge: "edge-blue",
    plainSummary:
      "Your Operations engine is the day-to-day machinery that turns a signed agreement into finished work. It covers onboarding, handoffs between team members, quality checks, and delivery.",
    whatItGoverns: [
      "Moving a new client smoothly from sale to kickoff",
      "Handing work between team members without details getting lost",
      "Keeping projects on schedule and catching delays early",
      "Maintaining consistent quality without the owner double-checking everything",
      "Handling support requests and exceptions calmly",
    ],
    governingThesis:
      "Growth shouldn't feel like punishment. When your Operations engine is healthy, taking on more clients increases your profit instead of creating chaos.",
    warningSigns: [
      {
        symptom: "The team copy-pastes data between tools all day",
        impact: "Skilled employees spend hours doing busywork across spreadsheets, email, and project apps.",
      },
      {
        symptom: "Details fall through the cracks at handoffs",
        impact: "Sales promises one thing, delivery hears another, and the client ends up frustrated.",
      },
      {
        symptom: "The owner has to rescue projects every week",
        impact: "Every exception escalates straight to leadership because the process isn't clear.",
      },
      {
        symptom: "Growing revenue requires hiring just to keep up",
        impact: "Margins stay flat because every new customer adds the same pile of manual work.",
      },
    ],
    subEngines: [
      {
        name: "Clean Client Onboarding",
        tagline: "Smooth start from day one",
        description:
          "Collects client information, sets up folders and tasks, and schedules kickoffs automatically as soon as a deal closes.",
        mechanism: "Single intake form that updates your tools and notifies the right people automatically.",
        impactMetric: "Cuts onboarding setup time from days down to minutes.",
      },
      {
        name: "Connected Handoff Pipeline",
        tagline: "Zero lost details between stages",
        description:
          "Connects each step of delivery so when one person finishes their part, the next person gets everything they need immediately.",
        mechanism: "Clear stage checklists and automated status updates between tools.",
        impactMetric: "Eliminates status-chasing meetings and missed deadlines.",
      },
      {
        name: "Built-In Quality Checks",
        tagline: "Catch mistakes before clients do",
        description:
          "Simple verification steps built right into the workflow so quality stays high without micromanagement.",
        mechanism: "Clear definitions of done and lightweight review checklists at key milestones.",
        impactMetric: "Fewer revisions, happier clients, and less rework.",
      },
    ],
    dimensions: [
      {
        slug: "reliability",
        dimension: "Reliability",
        question: "Do projects finish on time and at the same quality level every time?",
        healthyRead: "Clients get a consistent, smooth experience regardless of who on your team handles the work.",
        impairedRead: "Quality depends on who happened to catch the ball that week.",
      },
      {
        slug: "efficiency",
        dimension: "Efficiency",
        question: "How much team time goes to manual admin instead of real work?",
        healthyRead: "Routine updates and setup happen automatically so your team focuses on high-value tasks.",
        impairedRead: "People spend half their week updating trackers, chasing files, and re-typing information.",
      },
      {
        slug: "measurability",
        dimension: "Measurability",
        question: "Can you see what's stuck right now without asking around?",
        healthyRead: "One clear view shows project status, bottlenecks, and delivery times in real time.",
        impairedRead: "You only find out a project is behind when a client emails asking where things stand.",
      },
      {
        slug: "transferability",
        dimension: "Transferability",
        question: "Can a new hire learn how delivery works without shadowing the owner for months?",
        healthyRead: "Every core step has clear, simple instructions anyone qualified can follow.",
        impairedRead: "Critical steps live in one veteran employee's head — if they're out sick, work stops.",
      },
      {
        slug: "adaptability",
        dimension: "Adaptability",
        question: "Could your operations handle double the client volume tomorrow?",
        healthyRead: "Higher volume flows through the same organized process with minor adjustments.",
        impairedRead: "Adding three new clients at once pushes the team into burnout and late deliveries.",
      },
    ],
    caseStudy: {
      slug: "pst",
      client: "Preferred Solutions Transport",
      headline: "From Manual to Machine.",
      description:
        "Installed a connected 7-stage operations system in a live logistics business — built, launched, and handed cleanly to the team.",
    },
    recommendedOffer: {
      badge: "START WITH CLARITY",
      title: "Audit by Lumina — $297",
      description: "Pinpoint where your operations are leaking time and margin in 20 minutes.",
      href: "/field-guides/audit",
      cta: "Get Audit by Lumina ($297)",
    },
  },

  intelligence: {
    slug: "intelligence",
    number: "03",
    name: "Intelligence",
    shortName: "Intelligence",
    tagline: "How your business turns everyday information into clear numbers and confident decisions.",
    iconName: "Brain",
    edge: "edge-hover",
    plainSummary:
      "Your Intelligence engine makes sure important knowledge, customer data, and company numbers are easy to find and trust — so you make decisions based on facts instead of gut feelings.",
    whatItGoverns: [
      "Keeping company knowledge organized instead of buried in chat threads",
      "Giving leaders a clear weekly snapshot of business health",
      "Making sure numbers match across sales, operations, and finance",
      "Spotting problems early before they turn into expensive surprises",
      "Using AI safely on clean company information to speed up research and prep",
    ],
    governingThesis:
      "You shouldn't have to dig through five apps and three spreadsheets just to answer a basic question about how your business did this week.",
    warningSigns: [
      {
        symptom: "Important knowledge disappears in Slack or email",
        impact: "The team keeps re-answering the same questions and redoing work that was already figured out.",
      },
      {
        symptom: "Everyone brings different numbers to the meeting",
        impact: "Leadership wastes time arguing over which spreadsheet is right instead of making decisions.",
      },
      {
        symptom: "Reports take hours to pull together by hand",
        impact: "By the time someone builds the monthly update, the information is already weeks old.",
      },
      {
        symptom: "Flying blind until the end of the quarter",
        impact: "Problems in sales or margins go unnoticed until it's too late to course-correct quickly.",
      },
    ],
    subEngines: [
      {
        name: "Weekly Leadership Scorecard",
        tagline: "One clear view of the numbers that matter",
        description:
          "Pulls your core sales, delivery, and cash numbers into one simple weekly view so leaders can spot issues in five minutes.",
        mechanism: "Automated weekly summaries tied directly to the tools you already use.",
        impactMetric: "Saves hours of manual reporting and speeds up weekly decisions.",
      },
      {
        name: "Company Knowledge Hub",
        tagline: "One trusted home for how you work",
        description:
          "Organizes your playbooks, templates, and key decisions in one searchable place so nobody starts from zero.",
        mechanism: "Simple folder structure, clear ownership, and an easy capture habit.",
        impactMetric: "Faster onboarding and far fewer repeated internal questions.",
      },
      {
        name: "Early Warning Alerts",
        tagline: "Catch problems while they're still small",
        description:
          "Flags overdue tasks, stalled deals, or slipping margins automatically before they become emergencies.",
        mechanism: "Simple threshold checks that notify the right owner immediately.",
        impactMetric: "Replaces end-of-month surprises with calm weekly course corrections.",
      },
    ],
    dimensions: [
      {
        slug: "reliability",
        dimension: "Reliability",
        question: "Do you trust the numbers you're looking at?",
        healthyRead: "Reports update accurately on schedule and match reality across every department.",
        impairedRead: "Leaders constantly double-check spreadsheets because formulas break or data is stale.",
      },
      {
        slug: "efficiency",
        dimension: "Efficiency",
        question: "How long does it take to find an answer or pull a report?",
        healthyRead: "Key numbers and documents are two clicks away in seconds.",
        impairedRead: "Someone spends Friday afternoon copying numbers between tabs to build a summary.",
      },
      {
        slug: "measurability",
        dimension: "Measurability",
        question: "Are you tracking leading indicators, not just last month's bank balance?",
        healthyRead: "You see early warning signs weeks before they hit revenue or profit.",
        impairedRead: "You only see how the business performed after the month is already over.",
      },
      {
        slug: "transferability",
        dimension: "Transferability",
        question: "Can managers read the dashboard and act without the founder explaining it?",
        healthyRead: "Every metric has a clear owner and a simple explanation of what 'good' looks like.",
        impairedRead: "Only one person understands how the reporting spreadsheet actually works.",
      },
      {
        slug: "adaptability",
        dimension: "Adaptability",
        question: "Can you add a new metric or service line without breaking your reports?",
        healthyRead: "Tracking adjusts cleanly as your business adds offers, teams, or tools.",
        impairedRead: "Every small change breaks existing reports and causes weeks of cleanup.",
      },
    ],
    recommendedOffer: {
      badge: "START WITH CLARITY",
      title: "Audit by Lumina — $297",
      description: "See how clearly your business tracks and uses information in 20 minutes.",
      href: "/field-guides/audit",
      cta: "Get Audit by Lumina ($297)",
    },
  },

  people: {
    slug: "people",
    number: "04",
    name: "People",
    shortName: "People",
    tagline: "How your business hires great people, gets them up to speed quickly, and helps them succeed without hand-holding.",
    iconName: "Users",
    edge: "edge-cream",
    plainSummary:
      "Your People engine determines how easily you can grow your team. It covers defining roles clearly, hiring reliably, onboarding new team members smoothly, and setting clear expectations.",
    whatItGoverns: [
      "Knowing exactly what a role owns before you post a job",
      "Screening and hiring strong fits without wasting weeks on bad interviews",
      "Getting new hires productive in weeks instead of months",
      "Clear expectations, feedback, and accountability rhythms",
      "Growing leaders from within so the owner isn't managing everyone directly",
    ],
    governingThesis:
      "Great people struggle inside vague systems. When roles, training, and expectations are crystal clear, good hires thrive quickly and take weight off your shoulders.",
    warningSigns: [
      {
        symptom: "New hires take months to get up to speed",
        impact: "Because nothing is written down, every new employee drains the founder's calendar just to learn the basics.",
      },
      {
        symptom: "Unclear ownership causes finger-pointing",
        impact: "When something goes wrong, nobody is quite sure whose job it was to catch it.",
      },
      {
        symptom: "Hiring only happens in panic mode",
        impact: "You wait until everyone is overwhelmed, rush a hire, and end up paying for a mismatch.",
      },
      {
        symptom: "Good people burn out and leave",
        impact: "Strong performers get frustrated by constant firefighting and unclear priorities.",
      },
    ],
    subEngines: [
      {
        name: "Clear Role Scorecards",
        tagline: "Everyone knows what winning looks like",
        description:
          "Simple one-page scorecards defining each role's responsibilities, core numbers, and decision authority.",
        mechanism: "Plain-language role guides used for hiring, onboarding, and quarterly check-ins.",
        impactMetric: "Higher accountability and far fewer 'I thought someone else had it' moments.",
      },
      {
        name: "30-60-90 Day Onboarding Track",
        tagline: "Faster ramp without draining the founder",
        description:
          "A structured checklist and walkthrough library that teaches new hires how your company works step by step.",
        mechanism: "Short training videos, clear starter projects, and scheduled check-ins.",
        impactMetric: "Cuts new-hire ramp time in half while saving leadership hours every week.",
      },
      {
        name: "Repeatable Hiring Funnel",
        tagline: "Find the right people before you're desperate",
        description:
          "A consistent process for screening applicants, running practical work samples, and making confident offers.",
        mechanism: "Standard interview scorecards and real-world test tasks.",
        impactMetric: "Better hires, lower turnover, and less time lost in interviews.",
      },
    ],
    dimensions: [
      {
        slug: "reliability",
        dimension: "Reliability",
        question: "Do your hires consistently work out and hit expectations?",
        healthyRead: "Most new team members settle in smoothly and perform well within 90 days.",
        impairedRead: "Hiring feels like a coin flip — half the time it doesn't stick.",
      },
      {
        slug: "efficiency",
        dimension: "Efficiency",
        question: "How much leadership time gets eaten up training and re-explaining?",
        healthyRead: "Training materials handle the basics so leaders focus on coaching and judgment.",
        impairedRead: "The founder personally re-teaches the same tasks every time someone joins.",
      },
      {
        slug: "measurability",
        dimension: "Measurability",
        question: "Does every person know the 2–3 numbers that show they're succeeding?",
        healthyRead: "Performance reviews are objective and calm because everyone tracks clear outcomes.",
        impairedRead: "Feedback is subjective, delayed, or only happens when something breaks.",
      },
      {
        slug: "transferability",
        dimension: "Transferability",
        question: "Can managers hire and onboard onto their own teams?",
        healthyRead: "Department leads run the hiring and onboarding playbook without the founder in every step.",
        impairedRead: "No one gets hired or trained unless the owner personally runs the whole process.",
      },
      {
        slug: "adaptability",
        dimension: "Adaptability",
        question: "Can your team take on new tools or responsibilities smoothly?",
        healthyRead: "Clear training rhythms make it easy to upgrade skills as the business evolves.",
        impairedRead: "Every new tool or process change triggers pushback and confusion.",
      },
    ],
    recommendedOffer: {
      badge: "START WITH CLARITY",
      title: "Audit by Lumina — $297",
      description: "Score your team readiness and transferability across 50 practical questions.",
      href: "/field-guides/audit",
      cta: "Get Audit by Lumina ($297)",
    },
  },

  financial: {
    slug: "financial",
    number: "05",
    name: "Financial",
    shortName: "Financial",
    tagline: "How your business protects profit margins, collects cash on time, and invests where returns are highest.",
    iconName: "DollarSign",
    edge: "edge-green",
    plainSummary:
      "Your Financial engine turns top-line sales into real, usable cash in the bank. It governs pricing, invoicing, collections, margin visibility, and smart spending decisions.",
    whatItGoverns: [
      "Sending accurate invoices on time and collecting payments without chasing",
      "Knowing which clients and services actually make money (and which quietly lose money)",
      "Seeing cash flow clearly weeks ahead instead of checking the bank account nervously",
      "Controlling software, contractor, and overhead creep",
      "Pricing offers based on value delivered rather than guessing",
    ],
    governingThesis:
      "Revenue is vanity if profit slips out the back door. A healthy Financial engine makes sure every dollar you earn turns into predictable cash and healthy margins.",
    warningSigns: [
      {
        symptom: "Busy months that still feel tight on cash",
        impact: "Sales look strong on paper, yet late invoices or hidden delivery overruns squeeze your bank balance.",
      },
      {
        symptom: "Unprofitable clients hiding in plain sight",
        impact: "You don't track real delivery hours or costs per client, so your hardest accounts quietly drain margin.",
      },
      {
        symptom: "Manual invoicing and awkward payment chasing",
        impact: "Bills go out late and overdue balances sit untouched because nobody likes following up.",
      },
      {
        symptom: "Subscription and tool bloat",
        impact: "Monthly software and vendor charges stack up without anyone reviewing what's actually used.",
      },
    ],
    subEngines: [
      {
        name: "Automated Billing & Collections",
        tagline: "Get paid on time without chasing",
        description:
          "Ties invoicing directly to completed milestones or retainers with polite, automatic payment reminders.",
        mechanism: "Connected proposals, automated invoices, and clear payment terms.",
        impactMetric: "Faster cash collection and virtually zero forgotten invoices.",
      },
      {
        name: "Simple Margin Tracker",
        tagline: "Know which work actually makes money",
        description:
          "Tracks real delivery effort and direct costs against revenue for every service and client.",
        mechanism: "Monthly profitability snapshot by offer and account.",
        impactMetric: "Reveals underpriced services and helps lift net profit margins cleanly.",
      },
      {
        name: "13-Week Cash Forecast",
        tagline: "No more cash-flow surprises",
        description:
          "A straightforward forward-looking view of incoming receivables and upcoming expenses over the next quarter.",
        mechanism: "Weekly 15-minute cash review updated from live accounting numbers.",
        impactMetric: "Confident hiring, tax planning, and investment decisions.",
      },
    ],
    dimensions: [
      {
        slug: "reliability",
        dimension: "Reliability",
        question: "Do invoices go out accurately and get paid on schedule?",
        healthyRead: "Billing runs like clockwork and collections stay predictable every month.",
        impairedRead: "Invoices slip through the cracks or sit overdue for 45–60+ days.",
      },
      {
        slug: "efficiency",
        dimension: "Efficiency",
        question: "How much profit do you keep from every dollar of revenue?",
        healthyRead: "Overhead stays lean and pricing protects healthy margins on every engagement.",
        impairedRead: "Scope creep, unused software, and rework quietly eat away your profit.",
      },
      {
        slug: "measurability",
        dimension: "Measurability",
        question: "Do you know your real profit margin by service or client?",
        healthyRead: "Clear monthly financials show exact margins, cash runway, and cost trends.",
        impairedRead: "You only know whether you made money when your accountant finishes taxes.",
      },
      {
        slug: "transferability",
        dimension: "Transferability",
        question: "Do billing and financial reviews run without the founder touching every transaction?",
        healthyRead: "Clear approval limits and clean bookkeeping keep finances running smoothly.",
        impairedRead: "Every invoice, expense, and payment waits on the owner personally.",
      },
      {
        slug: "adaptability",
        dimension: "Adaptability",
        question: "Can you weather a slow quarter or fund a growth opportunity safely?",
        healthyRead: "Strong reserves and clear cash forecasting let you move quickly without panic.",
        impairedRead: "One late client payment creates immediate stress around payroll.",
      },
    ],
    recommendedOffer: {
      badge: "START WITH CLARITY",
      title: "Audit by Lumina — $297",
      description: "Uncover hidden margin leaks and operational drag across your business.",
      href: "/field-guides/audit",
      cta: "Get Audit by Lumina ($297)",
    },
  },

  customer: {
    slug: "customer",
    number: "06",
    name: "Customer",
    shortName: "Customer",
    tagline: "How your business keeps clients happy, renews relationships, and grows the value of every account.",
    iconName: "Heart",
    edge: "edge-blue",
    plainSummary:
      "Your Customer engine protects the hardest-won asset you have: existing clients. It covers regular check-ins, catching dissatisfaction early, securing renewals, and spotting natural ways to help clients further.",
    whatItGoverns: [
      "Proactive check-ins so clients feel cared for, not forgotten after kickoff",
      "Spotting unhappy or quiet accounts before they cancel",
      "Making renewals and repeat purchases easy and natural",
      "Collecting genuine client feedback and testimonials systematically",
      "Expanding healthy accounts into larger or longer-term relationships",
    ],
    governingThesis:
      "It's far easier to keep and grow a happy client than to constantly replace ones who quietly leave. Great retention turns steady sales into compounding growth.",
    warningSigns: [
      {
        symptom: "Surprise cancellations out of nowhere",
        impact: "Clients seem fine until the day they send a cancellation email — because nobody checked in early.",
      },
      {
        symptom: "You only hear from clients when something is wrong",
        impact: "Relationships become purely reactive firefighting instead of trusted partnerships.",
      },
      {
        symptom: "Missed opportunities to help existing clients more",
        impact: "Happy clients hire other vendors for adjacent work because they didn't realize you could help.",
      },
      {
        symptom: "Great wins never turn into reviews or case studies",
        impact: "You deliver strong results, then move straight to the next task without capturing proof.",
      },
    ],
    subEngines: [
      {
        name: "Proactive Check-In Rhythm",
        tagline: "Stay ahead of client expectations",
        description:
          "Scheduled review touchpoints that highlight results delivered, gather honest feedback, and confirm next priorities.",
        mechanism: "Simple 30/60/90-day check-in cadence with clear talking points.",
        impactMetric: "Stronger retention and far fewer surprise cancellations.",
      },
      {
        name: "Client Health Watchlist",
        tagline: "Spot quiet risks early",
        description:
          "A simple green/yellow/red pulse on active accounts based on communication, results, and engagement.",
        mechanism: "Weekly 10-minute account health review with clear rescue steps for yellow accounts.",
        impactMetric: "Saves at-risk accounts months before renewal comes up.",
      },
      {
        name: "Feedback & Proof Capture",
        tagline: "Turn results into reputation",
        description:
          "A lightweight post-project check-in that gathers candid feedback, testimonials, and referral introductions.",
        mechanism: "Short feedback form triggered right after a milestone win.",
        impactMetric: "Steady stream of real reviews and word-of-mouth referrals.",
      },
    ],
    dimensions: [
      {
        slug: "reliability",
        dimension: "Reliability",
        question: "Do clients get consistent communication throughout the entire relationship?",
        healthyRead: "Every client receives regular updates and check-ins — not just right after they sign.",
        impairedRead: "Attention drops off sharply once onboarding finishes.",
      },
      {
        slug: "efficiency",
        dimension: "Efficiency",
        question: "Can your team manage client relationships smoothly without endless ad-hoc calls?",
        healthyRead: "Clear update rhythms keep clients informed and cut down on reactive inbox interruptions.",
        impairedRead: "The team spends all day putting out preventable client communication fires.",
      },
      {
        slug: "measurability",
        dimension: "Measurability",
        question: "Do you track retention, repeat business, and client satisfaction?",
        healthyRead: "You know your renewal rate, average client lifespan, and satisfaction scores clearly.",
        impairedRead: "Retention is a guess until you notice revenue dipped.",
      },
      {
        slug: "transferability",
        dimension: "Transferability",
        question: "Are clients loyal to your company, or only to the founder?",
        healthyRead: "Clients trust your team and systems, even when the owner isn't on every call.",
        impairedRead: "Clients refuse to talk to anyone except the founder.",
      },
      {
        slug: "adaptability",
        dimension: "Adaptability",
        question: "Do client feedback and changing needs shape how you improve?",
        healthyRead: "Client suggestions feed directly into better service and stronger offers.",
        impairedRead: "Feedback sits in emails and the same complaints pop up quarter after quarter.",
      },
    ],
    recommendedOffer: {
      badge: "START WITH CLARITY",
      title: "Audit by Lumina — $297",
      description: "Evaluate how well your business retains and grows client relationships.",
      href: "/field-guides/audit",
      cta: "Get Audit by Lumina ($297)",
    },
  },

  product: {
    slug: "product",
    number: "07",
    name: "Product",
    shortName: "Product",
    tagline: "How your business designs, packages, and improves what you sell so it's clear to buy and repeatable to deliver.",
    iconName: "Package",
    edge: "edge-hover",
    plainSummary:
      "Whether you sell a physical product, software, or a professional service, your Product engine defines what you offer, how it's packaged, and how you improve it over time without reinventing the wheel for every customer.",
    whatItGoverns: [
      "Packaging your core offers so buyers understand them immediately",
      "Standardizing what's included so scope doesn't creep endlessly",
      "Turning repeated custom requests into repeatable, higher-margin offerings",
      "Testing and launching improvements without breaking what already works",
      "Retiring outdated offers that drain time without paying off",
    ],
    governingThesis:
      "Customizing everything from scratch for every client caps your growth. Packaging your best work into clear, repeatable offers makes it easier to sell and far easier to deliver.",
    warningSigns: [
      {
        symptom: "Every proposal starts from a blank page",
        impact: "Sales takes forever and delivery has to reinvent the wheel for every single customer.",
      },
      {
        symptom: "Scope creep happens on almost every job",
        impact: "Because boundaries aren't clearly packaged, free extras quietly destroy your profit margin.",
      },
      {
        symptom: "Buyers are confused about what you actually sell",
        impact: "Too many vague options slow down decisions and stall deals.",
      },
      {
        symptom: "Improvements never get finished",
        impact: "Good ideas for better offers stay stuck in brainstorming notes while daily busywork wins.",
      },
    ],
    subEngines: [
      {
        name: "Clear Offer Packaging",
        tagline: "Easy to understand, easy to buy",
        description:
          "Turns messy custom services into clear, well-defined tiers with obvious deliverables, timelines, and boundaries.",
        mechanism: "Standard scope sheets, pricing tiers, and clear definitions of done.",
        impactMetric: "Faster sales cycles and cleaner expectations from day one.",
      },
      {
        name: "Structured Improvement Loop",
        tagline: "Make your offer better every quarter",
        description:
          "Captures lessons from real client deliveries and rolls the best improvements into your standard offer.",
        mechanism: "Short post-project reviews feeding a prioritized quarterly roadmap.",
        impactMetric: "Your service gets faster and more valuable every time you deliver it.",
      },
      {
        name: "Quality Release Checklist",
        tagline: "Ship updates without breaking things",
        description:
          "A simple test-and-review routine before rolling out new services, features, or pricing changes.",
        mechanism: "Pre-launch checklist covering pricing, team training, and client messaging.",
        impactMetric: "Smoother launches with fewer headaches for staff and clients.",
      },
    ],
    dimensions: [
      {
        slug: "reliability",
        dimension: "Reliability",
        question: "Does your product or service consistently deliver the promised result?",
        healthyRead: "Clients reliably get the outcome you promised without endless workarounds.",
        impairedRead: "Results vary widely from customer to customer.",
      },
      {
        slug: "efficiency",
        dimension: "Efficiency",
        question: "How much of your offer is repeatable versus built from scratch each time?",
        healthyRead: "80% of the work uses proven templates and systems; only the last 20% is tailored.",
        impairedRead: "Every single customer feels like a brand-new custom project.",
      },
      {
        slug: "measurability",
        dimension: "Measurability",
        question: "Do you know which offers drive the most profit and client satisfaction?",
        healthyRead: "You clearly see adoption, margins, and results for every product or service tier.",
        impairedRead: "You keep offering low-margin services out of habit because you haven't measured them.",
      },
      {
        slug: "transferability",
        dimension: "Transferability",
        question: "Can your team explain, sell, and deliver the offer without the founder?",
        healthyRead: "Clear packaging and playbooks let your team represent and deliver the offer confidently.",
        impairedRead: "Only the founder can explain what the company actually does.",
      },
      {
        slug: "adaptability",
        dimension: "Adaptability",
        question: "Can you refine or launch an offer smoothly as customer needs shift?",
        healthyRead: "You test small improvements regularly and evolve your offers with minimal disruption.",
        impairedRead: "Updating your offers feels overwhelming so things stay outdated for years.",
      },
    ],
    recommendedOffer: {
      badge: "START WITH CLARITY",
      title: "Audit by Lumina — $297",
      description: "Score how repeatable, clear, and scalable your core offers really are.",
      href: "/field-guides/audit",
      cta: "Get Audit by Lumina ($297)",
    },
  },

  leadership: {
    slug: "leadership",
    number: "08",
    name: "Leadership",
    shortName: "Leadership",
    tagline: "How your business sets priorities, makes decisions, and stays aligned without the owner micromanaging everything.",
    iconName: "Compass",
    edge: "edge-cream",
    plainSummary:
      "Your Leadership engine is the steering wheel of the company. It sets clear quarterly priorities, runs focused meetings, defines who can make which decisions, and keeps every department pulling in the same direction.",
    whatItGoverns: [
      "Choosing the 2–3 priorities that matter most each quarter",
      "Running short, useful weekly meetings that solve real blockers",
      "Giving managers clear authority so every decision doesn't bottleneck at the top",
      "Keeping teams aligned on company goals and standards",
      "Preparing the business to run smoothly even when the founder steps back",
    ],
    governingThesis:
      "You can't scale a company if every choice waits in the owner's inbox. Strong leadership systems turn founder vision into steady, company-wide execution.",
    warningSigns: [
      {
        symptom: "Everything still waits on the owner's approval",
        impact: "Small day-to-day choices pile up on your desk, slowing down the entire team.",
      },
      {
        symptom: "Too many priorities at once — nothing finishes",
        impact: "The team chases ten half-finished initiatives every quarter instead of completing three big wins.",
      },
      {
        symptom: "Meetings feel long, repetitive, and unfocused",
        impact: "Hours vanish into status updates without clear owners, deadlines, or decisions.",
      },
      {
        symptom: "The business couldn't survive if you took a month off",
        impact: "Even after years of hard work, the company still feels like a stressful job you can't step away from.",
      },
    ],
    subEngines: [
      {
        name: "Quarterly Priority Cadence",
        tagline: "Fewer goals, actually finished",
        description:
          "A simple quarterly planning rhythm that locks in the top 3 company priorities, clear owners, and measurable milestones.",
        mechanism: "One-page quarterly plan reviewed briefly every week.",
        impactMetric: "Major projects actually cross the finish line instead of stalling halfway.",
      },
      {
        name: "Clear Decision Playbook",
        tagline: "Stop being the bottleneck for daily choices",
        description:
          "Defines which decisions team leads can make on their own, which ones just need a heads-up, and which truly need the owner.",
        mechanism: "Simple decision-rights matrix shared across leadership.",
        impactMetric: "Frees 10+ hours of founder time every week and speeds up execution.",
      },
      {
        name: "Focused Weekly Operating Rhythm",
        tagline: "Short meetings that solve real problems",
        description:
          "A crisp 30–45 minute weekly leadership check-in centered on scorecard numbers, stuck items, and next week's commitments.",
        mechanism: "Standard agenda tied directly to your company scorecard.",
        impactMetric: "Replaces endless ad-hoc interruptions with one calm weekly rhythm.",
      },
    ],
    dimensions: [
      {
        slug: "reliability",
        dimension: "Reliability",
        question: "Do quarterly plans and leadership commitments actually get completed?",
        healthyRead: "The leadership team consistently finishes what it commits to each quarter.",
        impairedRead: "Big plans get announced in January and quietly forgotten by March.",
      },
      {
        slug: "efficiency",
        dimension: "Efficiency",
        question: "Are meetings and decisions fast and clear?",
        healthyRead: "Meetings end on time with clear decisions, owners, and due dates.",
        impairedRead: "The same issues get talked around week after week without resolution.",
      },
      {
        slug: "measurability",
        dimension: "Measurability",
        question: "Does leadership steer the business using objective numbers?",
        healthyRead: "Every leadership meeting starts with a clear 5-minute review of core company metrics.",
        impairedRead: "Discussions are driven by whoever spoke loudest or whatever fire happened that morning.",
      },
      {
        slug: "transferability",
        dimension: "Transferability",
        question: "Could the business run smoothly if the founder stepped away for 30 days?",
        healthyRead: "Managers know the priorities, own the numbers, and make sound decisions independently.",
        impairedRead: "Stepping away for a week leaves a mountain of stalled decisions and fires.",
      },
      {
        slug: "adaptability",
        dimension: "Adaptability",
        question: "Can leadership pivot calmly when the market changes?",
        healthyRead: "Clear rhythms let you re-align the whole team around a new direction in days.",
        impairedRead: "Changes create months of confusion, mixed messages, and stalled momentum.",
      },
    ],
    recommendedOffer: {
      badge: "START WITH CLARITY",
      title: "Audit by Lumina — $297",
      description: "Measure how well your business runs independently of the founder.",
      href: "/field-guides/audit",
      cta: "Get Audit by Lumina ($297)",
    },
  },
};

export const ALL_ENGINE_FAMILIES: EngineFamilyData[] = Object.values(ENGINE_FAMILIES_DATA);

export function getEngineFamilyBySlug(slug: string): EngineFamilyData | undefined {
  return ENGINE_FAMILIES_DATA[slug.toLowerCase()];
}
