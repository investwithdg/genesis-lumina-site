export interface EngineDimensionData {
  slug: string;
  number: string;
  name: string;
  shortDesc: string;
  headline: string;
  plainSummary: string;
  coreQuestion: string;
  whyItMatters: string;
  signsWeak: {
    title: string;
    detail: string;
  }[];
  signsHealthy: string[];
  realExample: {
    before: string;
    after: string;
  };
  howAuditScoresIt: string;
}

export const ENGINE_DIMENSIONS_DATA: Record<string, EngineDimensionData> = {
  reliability: {
    slug: "reliability",
    number: "01",
    name: "Reliability",
    shortDesc: "Consistent output, no surprises.",
    headline: "Does it work the same way every single time?",
    plainSummary:
      "Reliability measures whether a part of your business produces consistent results week after week — without someone having to step in at the last minute to save it.",
    coreQuestion: "If we run this process ten times, do we get the same quality result all ten times?",
    whyItMatters:
      "When a business isn't reliable, leaders spend their whole week firefighting. Customers notice inconsistency quickly, and your team gets exhausted fixing preventable mistakes.",
    signsWeak: [
      {
        title: "Quality depends on who did the work",
        detail: "One team member nails it every time, while another misses key details because there is no standard way of working.",
      },
      {
        title: "Frequent last-minute scrambles",
        detail: "Deadlines get met through late nights and heroics rather than calm, predictable execution.",
      },
      {
        title: "Recurring mistakes keep coming back",
        detail: "You fix a problem once, only to see the exact same issue pop up again two months later.",
      },
      {
        title: "Clients have to remind you about next steps",
        detail: "Follow-ups, updates, or deliverables slip through the cracks whenever the week gets busy.",
      },
    ],
    signsHealthy: [
      "Clients get the same high-quality experience no matter who handles their account",
      "Standard checklists catch small mistakes before work ever reaches the client",
      "Deadlines are hit calmly without heroic weekend saves",
      "When something goes wrong once, the process gets updated so it doesn't happen again",
    ],
    realExample: {
      before: "New clients got completely different onboarding depending on which manager had time that week. Important info was forgotten half the time.",
      after: "Every signed client automatically triggers the exact same kickoff checklist, intake form, and welcome schedule — zero missed steps.",
    },
    howAuditScoresIt:
      "In Audit by Lumina, we ask one Reliability question about each of your eight engines: how repeatable the outcome is and how often work slips. Those eight answers make your Reliability score out of 100.",
  },

  efficiency: {
    slug: "efficiency",
    number: "02",
    name: "Efficiency",
    shortDesc: "Minimal wasted effort per unit of value.",
    headline: "How much wasted effort does it take to get the job done?",
    plainSummary:
      "Efficiency measures how much time, money, and manual back-and-forth it takes to produce a result. Great engines don't make people work harder — they strip out unnecessary steps.",
    coreQuestion: "Are skilled people spending their hours on real work, or on copy-pasting and chasing updates?",
    whyItMatters:
      "Inefficiency quietly eats your profit margins. When a simple job takes twice as many steps as it should, growing your sales only creates more burnout and payroll cost.",
    signsWeak: [
      {
        title: "Endless copy-pasting between apps",
        detail: "The same customer name, email, or order gets typed into three or four different tools by hand.",
      },
      {
        title: "Too many internal status check-ins",
        detail: "People spend half their day messaging each other to ask 'Did this get done?' or 'Where is that file?'",
      },
      {
        title: "Long turnaround times for simple tasks",
        detail: "Work sits waiting in inboxes for days between steps even though the actual work only takes an hour.",
      },
      {
        title: "Busy teams with flat profit",
        detail: "Everyone feels maxed out, yet net margins barely move when revenue goes up.",
      },
    ],
    signsHealthy: [
      "Unnecessary steps have been removed before anything is automated",
      "Information is entered once and flows cleanly wherever else it's needed",
      "Turnaround times are fast because handoffs happen immediately",
      "Your team can handle more volume without proportionally adding headcount",
    ],
    realExample: {
      before: "Client intake took two weeks of back-and-forth emails, manual PDFs, and re-entering notes into spreadsheets.",
      after: "Half the steps were cut completely and the rest were routed cleanly — dropping a 2-week delay down to a single day.",
    },
    howAuditScoresIt:
      "In Audit by Lumina, we ask one Efficiency question about each of your eight engines: where time and capacity are lost. Those eight answers make your Efficiency score out of 100.",
  },

  measurability: {
    slug: "measurability",
    number: "03",
    name: "Measurability",
    shortDesc: "Observable, clear numbers instead of guesswork.",
    headline: "Can you actually see how it's performing right now?",
    plainSummary:
      "Measurability means you have a few clear, honest numbers showing whether an engine is healthy or slipping — without having to guess, dig through five spreadsheets, or wait until the end of the quarter.",
    coreQuestion: "Could you tell in five minutes today whether this part of your business is winning or losing?",
    whyItMatters:
      "You can't fix what you can't see. Without simple numbers, leaders make expensive decisions based on gut feelings or whoever spoke loudest in the last meeting.",
    signsWeak: [
      {
        title: "Decisions run on gut feel",
        detail: "You 'think' sales are fine or margins are okay, but you don't have current numbers to confirm it.",
      },
      {
        title: "Reports take hours to build manually",
        detail: "Someone has to spend half a day pulling numbers from different apps just to see how the month went.",
      },
      {
        title: "Conflicting numbers across the team",
        detail: "Sales, operations, and accounting all show different totals for the same month.",
      },
      {
        title: "Surprises show up too late",
        detail: "You only discover a drop in leads, quality, or cash after it has already hurt the quarter.",
      },
    ],
    signsHealthy: [
      "Every core engine has 2–4 plain, meaningful numbers reviewed weekly",
      "Numbers update automatically from the tools your team already uses",
      "Everyone looks at the same single source of truth",
      "Early warning signs trigger quick fixes while problems are still small",
    ],
    realExample: {
      before: "Leadership only saw profitability once a quarter from the accountant — months after underpriced projects drained cash.",
      after: "A simple weekly scorecard tracks lead speed, active workload, and project margins in five minutes every Monday.",
    },
    howAuditScoresIt:
      "In Audit by Lumina, we ask one Measurability question about each of your eight engines: whether you can see how it is doing. Those eight answers make your Measurability score out of 100.",
  },

  transferability: {
    slug: "transferability",
    number: "04",
    name: "Transferability",
    shortDesc: "Does not depend on one person.",
    headline: "Could someone else run this if you stepped away?",
    plainSummary:
      "Transferability measures whether your business knowledge lives in clear playbooks and systems — or trapped inside the founder's head (or one irreplaceable employee's head).",
    coreQuestion: "If the owner or a key manager took a three-week vacation tomorrow, would this engine keep running smoothly?",
    whyItMatters:
      "This is the single biggest factor separating a stressful job from a valuable, sellable asset. Buyers, investors, and future leaders pay for systems that work without the founder in every room.",
    signsWeak: [
      {
        title: "Everything bottlenecks at the owner",
        detail: "Approvals, client questions, and pricing decisions stall whenever you're unavailable.",
      },
      {
        title: "Key processes live only in someone's memory",
        detail: "If a veteran employee leaves or gets sick, nobody else knows how their work gets done.",
      },
      {
        title: "New hires take months of shadowing",
        detail: "There are no simple guides or walkthroughs, so onboarding steals weeks of leadership time.",
      },
      {
        title: "Clients insist on dealing only with the founder",
        detail: "Relationships and trust haven't been transferred to your team or your company brand.",
      },
    ],
    signsHealthy: [
      "Core processes are documented in plain language with short video walkthroughs",
      "Clear decision rules empower managers to handle daily choices confidently",
      "New hires can follow existing playbooks and contribute quickly",
      "The founder can step away for weeks without revenue or quality dropping",
    ],
    realExample: {
      before: "Every project quote, client escalation, and final sign-off waited in the founder's inbox.",
      after: "Clear playbooks, pricing guardrails, and ownership handoffs freed 15+ hours a week and let the team run delivery independently.",
    },
    howAuditScoresIt:
      "In Audit by Lumina, we ask one Transferability question about each of your eight engines: whether it runs without the founder. Those eight answers make your Transferability score out of 100.",
  },

  adaptability: {
    slug: "adaptability",
    number: "05",
    name: "Adaptability",
    shortDesc: "Improves without being rebuilt.",
    headline: "Can it grow and evolve without breaking?",
    plainSummary:
      "Adaptability measures how well your systems handle growth, new tools, or market shifts. Fragile businesses break every time they double in size or change a vendor; adaptable businesses adjust cleanly.",
    coreQuestion: "If your business doubled in size or switched a major software tool next year, would your systems bend or break?",
    whyItMatters:
      "Markets, customer expectations, and technology (especially AI) change fast. Adaptable engines let you upgrade one piece at a time without tearing down your whole operation.",
    signsWeak: [
      {
        title: "Growth breaks everything you built",
        detail: "A process that worked at $500K completely collapses at $2M and forces a painful rebuild.",
      },
      {
        title: "Locked into fragile, tangled tools",
        detail: "Nobody dares change a spreadsheet or automation because nobody knows what else might break.",
      },
      {
        title: "Slow to respond when the market shifts",
        detail: "Rolling out a new service, price change, or AI workflow takes months of confusion.",
      },
      {
        title: "Past fixes stay frozen in time",
        detail: "Once something is set up, nobody reviews or tunes it as the company grows.",
      },
    ],
    signsHealthy: [
      "Systems are modular — you can swap one tool or step without breaking everything else",
      "Regular quarterly tune-ups keep processes aligned with your current size",
      "New capabilities (including AI) plug cleanly into existing workflows",
      "Your team owns the systems and knows how to extend them without hiring outside help every time",
    ],
    realExample: {
      before: "A tangle of undocumented scripts broke every time the team added a new client type or changed a form field.",
      after: "A clean, well-documented structure lets the team add new service lines or swap tools in an afternoon without starting over.",
    },
    howAuditScoresIt:
      "In Audit by Lumina, we ask one Adaptability question about each of your eight engines: how it copes with growth and change. Those eight answers make your Adaptability score out of 100.",
  },
};

export const ALL_ENGINE_DIMENSIONS: EngineDimensionData[] = Object.values(ENGINE_DIMENSIONS_DATA);

export function getEngineDimensionBySlug(slug: string): EngineDimensionData | undefined {
  return ENGINE_DIMENSIONS_DATA[slug.toLowerCase()];
}
