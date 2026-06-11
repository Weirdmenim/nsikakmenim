export type EvidenceItem = {
  label: string;
  value: string;
  type: "score" | "live" | "output" | "limitation" | "learning";
};

export type ProjectLink = {
  label: string;
  href: string;
  type: "live" | "evidence" | "download";
};

export type VisualArtifact = {
  title: string;
  description: string;
  image?: string;
  fallbackText: string;
};

export type Project = {
  slug: string;
  title: string;
  shortTitle: string;
  category: string;
  stage?: string;
  summary: string;
  challenge: string;
  contribution: string[];
  insight: string;
  approach: string[];
  deliverables: string[];
  evidence: EvidenceItem[];
  intendedImpact: string[];
  learning: string;
  improvements: string[];
  tags: string[];
  links: ProjectLink[];
  visualArtifacts: VisualArtifact[];
  featured?: boolean;
  hasCaseStudy?: boolean;
};

const emptyLinks: ProjectLink[] = [];

export const projects: Project[] = [
  {
    slug: "ohealth",
    title: "OHealth — Product Marketing and Pre-Launch GTM",
    shortTitle: "OHealth",
    category: "Product Marketing and Pre-Launch GTM",
    stage: "Stage 3 and Stage 4B",
    summary:
      "Trust-led positioning, customer validation, early-access strategy, and founder communication for a pre-launch healthcare platform.",
    challenge:
      "OHealth was a pre-launch healthcare platform that needed to build trust, test demand, learn from potential users, and communicate responsibly before broad market launch.",
    contribution: [
      "Product and customer analysis",
      "Audience segmentation",
      "Trust-led positioning",
      "Lagos-first validation strategy",
      "Early-access funnel planning",
      "Founder-led content direction",
      "Channel integration",
      "Measurement framework",
    ],
    insight: "OHealth needed evidence of demand and confidence before a loud launch.",
    approach: [
      "Define audience segments and trust barriers.",
      "Position the product around confidence, access, and responsible support.",
      "Use founder-led communication to build credibility.",
      "Start with Lagos-first validation before expansion.",
      "Design an early-access path to capture intent and learning.",
      "Connect content, channels, and measurement.",
    ],
    deliverables: [
      "Pre-launch marketing strategy",
      "Positioning and messaging framework",
      "Early-access conversion plan",
      "Founder-led marketing strategy",
      "Content and channel plan",
      "KPI framework",
      "30/60/90-day roadmap",
    ],
    evidence: [
      { label: "Stage 3", value: "8.25/10", type: "score" },
      { label: "Output", value: "Strategy and channel plan produced", type: "output" },
      { label: "Output", value: "Founder-led marketing work completed", type: "output" },
    ],
    intendedImpact: [
      "Improve early user learning.",
      "Build trust before launch.",
      "Support responsible healthcare messaging.",
      "Create a clearer route from awareness to early-access interest.",
    ],
    learning:
      "Healthcare marketing requires more than visibility. It requires trust, responsible claims, careful sequencing, and proof that users understand the product before scale.",
    improvements: [
      "Add stronger evidence from real user interviews.",
      "Connect early-access interest to product-event tracking.",
      "Use clearer post-signup learning loops.",
    ],
    tags: ["Product Marketing", "GTM", "Healthcare", "Positioning", "Validation"],
    links: [
      {
        label: "View OHealth Submission",
        href: "https://drive.google.com/drive/folders/1Yn2danymtkjjo8p79X8s2dRbgEYv72lU?usp=drive_link",
        type: "evidence",
      },
    ],
    visualArtifacts: [
      {
        title: "Audience and trust-barrier map",
        image: "/images/evidence/ohealth-audience-trust-map.svg",
        description: "A structured view of the users, concerns, and trust gaps OHealth needed to address before launch.",
        fallbackText: "Audience segments → trust barriers → confidence-building messages.",
      },
      {
        title: "Early-access funnel",
        image: "/images/evidence/ohealth-early-access-funnel.svg",
        description: "A staged path from awareness to early access, designed to capture demand signals and user learning.",
        fallbackText: "Awareness → education → early-access intent → feedback loop.",
      },
      {
        title: "Founder-led content system",
        image: "/images/evidence/ohealth-founder-content-system.svg",
        description: "A content structure for responsible trust-building around the founder and product promise.",
        fallbackText: "Founder credibility → user concern → proof point → safe call to action.",
      },
      {
        title: "Measurement framework",
        image: "/images/evidence/ohealth-measurement-framework.svg",
        description: "A simple framework for tracking awareness, trust, early-access interest, and learning quality.",
        fallbackText: "Reach, qualified interest, conversion intent, and feedback quality.",
      },
    ],
    featured: true,
    hasCaseStudy: true,
  },
  {
    slug: "buildguard-ai",
    title: "BuildGuard AI — Enterprise B2B Growth",
    shortTitle: "BuildGuard AI",
    category: "Enterprise B2B Growth",
    stage: "Stage 6",
    summary:
      "ICP development, buyer-committee messaging, lead qualification, pipeline strategy, and sales-marketing alignment for a construction-risk platform.",
    challenge:
      "BuildGuard AI needed a credible B2B growth architecture for a construction-risk and margin-intelligence platform with multiple decision-makers and a complex sales process.",
    contribution: [
      "ICP definition",
      "Buyer-committee mapping",
      "Demand creation and demand capture strategy",
      "Lead-scoring logic",
      "Role-based messaging",
      "Sales-marketing handoff",
      "Deal-rescue triggers",
      "90-day growth priorities",
    ],
    insight:
      "Enterprise marketing must address the different concerns of users, technical evaluators, financial decision-makers, and executive buyers.",
    approach: [
      "Map the buying committee.",
      "Define high-fit customer profiles.",
      "Separate demand creation from demand capture.",
      "Design role-specific messaging.",
      "Build lead qualification around readiness, fit, and urgency.",
      "Align marketing signals with sales follow-up.",
      "Identify deal-rescue triggers.",
    ],
    deliverables: [
      "Enterprise B2B growth framework",
      "ICP and buyer-committee structure",
      "Lead-scoring model",
      "Role-based nurture logic",
      "Pipeline and handoff recommendations",
      "Measurement assumptions",
      "90-day roadmap",
    ],
    evidence: [
      { label: "Output", value: "Enterprise B2B growth system completed", type: "output" },
      { label: "Strength", value: "Acquisition and sales architecture", type: "output" },
      { label: "Limitation", value: "Post-sale strategy needed more depth", type: "limitation" },
    ],
    intendedImpact: [
      "Improve qualified pipeline.",
      "Reduce sales friction.",
      "Strengthen buyer confidence.",
      "Support clearer marketing and sales coordination.",
    ],
    learning:
      "B2B growth depends on more than lead generation. A strong system must connect buyer roles, qualification, sales readiness, handoff quality, and post-sale expansion.",
    improvements: [
      "Deepen customer-success and expansion planning.",
      "Add clearer partner-growth motions.",
      "Strengthen proof assets for each buyer role.",
    ],
    tags: ["B2B Growth", "ICP", "Pipeline", "Sales Alignment", "GTM"],
    links: [
      {
        label: "View BuildGuard Submission",
        href: "https://docs.google.com/document/d/1Q6idBeSNrVh8D1AVSJmHyMLdCP0l1CnYxvHJdgX3pv4/edit?usp=drive_link",
        type: "evidence",
      },
    ],
    visualArtifacts: [
      {
        title: "Buyer-committee map",
        image: "/images/evidence/buildguard-buyer-committee-map.svg",
        description: "A view of how users, technical reviewers, finance stakeholders, and executives shape the purchase decision.",
        fallbackText: "User need → technical confidence → financial case → executive approval.",
      },
      {
        title: "Lead-scoring table",
        image: "/images/evidence/buildguard-lead-scoring-table.svg",
        description: "A qualification model based on fit, urgency, readiness, and stakeholder involvement.",
        fallbackText: "Fit + urgency + authority + implementation readiness.",
      },
      {
        title: "GTM funnel",
        image: "/images/evidence/buildguard-gtm-funnel.svg",
        description: "A pipeline structure connecting demand creation, demand capture, qualification, handoff, and deal rescue.",
        fallbackText: "Awareness → qualification → sales conversation → deal rescue → pipeline review.",
      },
      {
        title: "90-day roadmap",
        image: "/images/evidence/buildguard-90-day-roadmap.svg",
        description: "A staged execution path for sharpening market focus, messaging, pipeline systems, and measurement.",
        fallbackText: "Month 1: focus. Month 2: activate. Month 3: measure and refine.",
      },
    ],
    featured: true,
    hasCaseStudy: true,
  },
  {
    slug: "gomentum",
    title: "Gomentum — Community, Lifecycle and Conversion Growth",
    shortTitle: "Gomentum",
    category: "Community, Lifecycle and Conversion Growth",
    stage: "Stage 7 and Stage 8",
    summary:
      "A connected growth system covering community participation, product adoption, seven-email lifecycle automation, SEO, website messaging, and conversion optimisation.",
    challenge:
      "Gomentum supports users who struggle to begin tasks and maintain momentum. The growth challenge was to create a system that could move users from discovery to small action, community participation, product adoption, lifecycle communication, and conversion.",
    contribution: [
      "Community-led growth strategy",
      "Reddit and Discord channel roles",
      "Participation and accountability system",
      "Seven-email lifecycle automation",
      "Segmentation and branching logic",
      "Website messaging",
      "SEO recommendations",
      "Conversion optimisation",
      "Measurement framework",
    ],
    insight:
      "Task-initiation paralysis requires a growth system built around small actions, accountability, behavioural support, and measurable product adoption.",
    approach: [
      "Connect discovery to community participation.",
      "Use small actions as the bridge from interest to product adoption.",
      "Support user momentum through lifecycle email.",
      "Use website messaging to make the value proposition clear.",
      "Treat SEO, CRO, lifecycle, and community as one system.",
    ],
    deliverables: [
      "Community-led growth strategy",
      "Reddit and Discord participation plan",
      "Seven-email lifecycle sequence",
      "Segmentation and automation logic",
      "Website messaging and structure",
      "SEO and CRO recommendations",
      "Live multi-page website",
    ],
    evidence: [
      { label: "Stage 7", value: "8.92/10", type: "score" },
      { label: "Live", value: "Gomentum website available", type: "live" },
      { label: "Output", value: "Seven-email lifecycle sequence developed", type: "output" },
      { label: "Limitation", value: "Deeper product-event tracking required", type: "limitation" },
    ],
    intendedImpact: [
      "Increase user participation.",
      "Support product adoption.",
      "Improve lifecycle communication.",
      "Strengthen conversion clarity.",
      "Create better measurement discipline.",
    ],
    learning:
      "Growth work becomes stronger when community, lifecycle communication, website conversion, and measurement are treated as one connected system rather than separate tactics.",
    improvements: [
      "Add product-event tracking beyond click proxies.",
      "Strengthen segmentation evidence.",
      "Build deeper SEO content and conversion QA.",
      "Improve retention measurement.",
    ],
    tags: ["Community", "Lifecycle", "SEO", "CRO", "Product Adoption"],
    links: [
      {
        label: "Visit Live Website",
        href: "https://gomentum-website.vercel.app/",
        type: "live",
      },
      {
        label: "View Gomentum Submission",
        href: "https://drive.google.com/drive/folders/1NJ9gWfxDlohpM55XFAWvNJ0bsUeloQ0m?usp=drive_link",
        type: "evidence",
      },
    ],
    visualArtifacts: [
      {
        title: "Growth-system flow",
        image: "/images/evidence/gomentum-growth-system-flow.svg",
        description: "The system moves users from discovery to small action, adoption, lifecycle communication, conversion, and measurement.",
        fallbackText: "Discovery → Community → Small Action → Adoption → Lifecycle → Conversion → Measurement.",
      },
      {
        title: "Community journey",
        image: "/images/evidence/gomentum-community-journey.svg",
        description: "A participation model designed around accountability, small wins, and behaviour support.",
        fallbackText: "Observe → participate → commit → act → return.",
      },
      {
        title: "Email lifecycle sequence",
        image: "/images/evidence/gomentum-email-lifecycle-sequence.svg",
        description: "A seven-email flow intended to help users understand, activate, and continue using the product.",
        fallbackText: "Welcome → problem framing → small action → proof → adoption prompt → retention nudge → reactivation.",
      },
      {
        title: "Website and CRO evidence",
        image: "/images/evidence/gomentum-website-cro-evidence.svg",
        description: "A live website and conversion recommendations that support clearer product understanding and next action.",
        fallbackText: "Message clarity, CTA flow, SEO structure, and conversion-path review.",
      },
    ],
    featured: true,
    hasCaseStudy: true,
  },
  {
    slug: "techiesmatch",
    title: "TechiesMatch — Crisis Communication and Brand Recovery",
    shortTitle: "TechiesMatch",
    category: "Crisis Communication and Brand Recovery",
    stage: "Stage 5",
    summary:
      "A crisis-response and recovery project focused on stakeholder risk, escalation logic, user-facing communication, and trust-recovery planning.",
    challenge:
      "TechiesMatch required a coordinated response to a product-related crisis that could affect user trust, privacy perception, and brand credibility.",
    contribution: [
      "Crisis-scenario analysis",
      "Stakeholder-risk mapping",
      "Response priorities",
      "Escalation logic",
      "Audience-specific communication",
      "Trust-recovery planning",
      "Crisis metrics and monitoring requirements",
    ],
    insight:
      "Crisis communication is strongest when response speed, ownership, audience clarity, and recovery proof are planned together.",
    approach: [
      "Define the crisis risk.",
      "Identify affected stakeholders.",
      "Prioritise communication needs.",
      "Create leadership and user-facing messaging.",
      "Map escalation and ownership.",
      "Plan transparent recovery actions.",
      "Define monitoring and trust-recovery metrics.",
    ],
    deliverables: [
      "Crisis-response strategy",
      "Leadership statement",
      "User communication",
      "Campaign explainer",
      "Trust-recovery assets",
      "Operating and escalation plan",
      "Evidence appendix",
    ],
    evidence: [
      { label: "Stage 5", value: "Crisis communication task completed", type: "output" },
      { label: "Output", value: "Written crisis-response assets produced", type: "output" },
      { label: "Output", value: "Stakeholder communication system developed", type: "output" },
    ],
    intendedImpact: [
      "Reduce confusion.",
      "Protect stakeholder trust.",
      "Improve response coordination.",
      "Support transparent recovery.",
    ],
    learning:
      "Effective crisis communication requires speed, clarity, defined ownership, audience-specific messaging, and a credible path to rebuilding trust.",
    improvements: [
      "Add more detailed response-time SLAs.",
      "Create clearer internal ownership tables.",
      "Strengthen post-crisis monitoring dashboards.",
    ],
    tags: ["Crisis Communication", "Brand Recovery", "Stakeholder Mapping", "Risk", "Messaging"],
    links: [
      {
        label: "View TechiesMatch Submission",
        href: "https://drive.google.com/drive/folders/1Tb1rLnmw2_zwhyHIlA2w9PdfMZU-7BRv?usp=drive_link",
        type: "evidence",
      },
    ],
    visualArtifacts: [
      {
        title: "Stakeholder-risk map",
        image: "/images/evidence/techiesmatch-stakeholder-risk-map.svg",
        description: "A view of the affected stakeholders, their concerns, and the communication requirements for each group.",
        fallbackText: "Users, partners, team, public audience → concerns → response priority.",
      },
      {
        title: "Escalation flow",
        image: "/images/evidence/techiesmatch-escalation-flow.svg",
        description: "A structured response path for ownership, approvals, communication timing, and next actions.",
        fallbackText: "Issue detected → verify → assign owner → approve message → communicate → monitor.",
      },
      {
        title: "Response-message structure",
        image: "/images/evidence/techiesmatch-response-message-structure.svg",
        description: "A message architecture for leadership, users, and public-facing recovery communication.",
        fallbackText: "Acknowledge → explain safely → state action → provide update path.",
      },
      {
        title: "Trust-recovery timeline",
        image: "/images/evidence/techiesmatch-trust-recovery-timeline.svg",
        description: "A staged recovery plan moving from immediate response to evidence of fixes and ongoing monitoring.",
        fallbackText: "Immediate response → corrective action → proof update → trust rebuild.",
      },
    ],
    hasCaseStudy: true,
  },
  {
    slug: "freshnest",
    title: "FreshNest — Campaign Strategy and Commercial Learning",
    shortTitle: "FreshNest",
    category: "Campaign Strategy and Commercial Learning",
    stage: "Stage 2",
    summary:
      "A learning case showing how a creative campaign concept evolved into stronger customer, funnel, conversion, and measurement discipline.",
    challenge:
      "FreshNest required an engaging campaign for a product considered ordinary or difficult to market.",
    contribution: [
      "Creative repositioning",
      "Campaign idea development",
      "Audience communication",
      "Promotional direction",
      "Reflection on commercial weakness and improvement",
    ],
    insight:
      "The creative concept was stronger than the commercial path, so the strategy needed a clearer connection to demand, conversion, and revenue logic.",
    approach: [
      "Develop a creative repositioning angle.",
      "Clarify audience communication.",
      "Review where the campaign needed stronger commercial logic.",
      "Apply the lesson to later funnel and measurement work.",
    ],
    deliverables: [
      "Campaign concept",
      "Audience message direction",
      "Promotional idea",
      "Commercial learning reflection",
    ],
    evidence: [{ label: "Score", value: "6.25/10", type: "score" }],
    intendedImpact: [
      "Show commercial development across the internship.",
      "Connect creativity to customer need and conversion behaviour.",
      "Use early feedback to improve later strategy work.",
    ],
    learning:
      "Creativity is useful only when it is connected to customer need, conversion behaviour, and business outcomes.",
    improvements: [
      "Define the target customer more sharply.",
      "Make the conversion action clearer.",
      "Connect the campaign idea to revenue logic and measurement.",
    ],
    tags: ["Campaign Strategy", "Commercial Learning", "Funnel", "Messaging", "Reflection"],
    links: [
      {
        label: "View FreshNest Submission",
        href: "https://drive.google.com/drive/folders/1MV5d1vN7Vkkvj6WwsUBu9teSa6sigr9d?usp=drive_link",
        type: "evidence",
      },
    ],
    visualArtifacts: [
      {
        title: "Learning comparison",
        image: "/images/evidence/freshnest-learning-comparison.svg",
        description: "A three-column structure showing what was proposed, what needed improvement, and what changed afterwards.",
        fallbackText: "What I proposed → what needed improvement → what changed afterwards.",
      },
    ],
    hasCaseStudy: true,
  },
  {
    slug: "mtn-nigeria",
    title: "MTN Nigeria — Marketing Funnel Analysis",
    shortTitle: "MTN Nigeria",
    category: "Marketing Funnel Analysis",
    stage: "Stage 0",
    summary:
      "Awareness-to-retention journey, acquisition and conversion analysis, channel observations, and customer-experience review.",
    challenge:
      "Analyse a major consumer brand's funnel and identify how awareness, acquisition, conversion, retention, and customer experience connect.",
    contribution: ["Funnel review", "Channel observation", "Customer-experience analysis"],
    insight: "A strong brand still needs clear paths from attention to activation, retention, and repeated value.",
    approach: ["Map the funnel stages.", "Review acquisition and retention touchpoints.", "Identify experience observations."],
    deliverables: ["Marketing funnel analysis", "Customer journey observations", "Channel review"],
    evidence: [{ label: "Output", value: "Funnel analysis completed", type: "output" }],
    intendedImpact: ["Improve understanding of full-funnel marketing logic."],
    learning: "Funnel thinking helps connect brand awareness to measurable customer behaviour.",
    improvements: ["Add stronger supporting data for each funnel stage."],
    tags: ["Brand Strategy", "Funnel", "Customer Journey"],
    links: emptyLinks,
    visualArtifacts: [],
    hasCaseStudy: false,
  },
  {
    slug: "remedial-health",
    title: "Remedial Health — Brand Definition and Customer Journey",
    shortTitle: "Remedial Health",
    category: "Brand Definition and Customer Journey",
    stage: "Stage 1",
    summary:
      "Audience definition, positioning, brand promise, customer journey, and competitive observations.",
    challenge:
      "Clarify how a healthcare distribution brand could communicate its audience, positioning, and customer journey.",
    contribution: ["Audience definition", "Brand positioning", "Customer journey mapping"],
    insight: "Brand clarity improves when the audience, promise, and journey are treated as connected decisions.",
    approach: ["Define core audience groups.", "Clarify brand promise.", "Map customer journey and competitive observations."],
    deliverables: ["Brand definition", "Customer journey", "Competitive observations"],
    evidence: [{ label: "Output", value: "Brand and journey work completed", type: "output" }],
    intendedImpact: ["Create a clearer foundation for healthcare brand communication."],
    learning: "Positioning must be tied to the people the brand serves and the journey they experience.",
    improvements: ["Add more voice-of-customer evidence."],
    tags: ["Brand Strategy", "Customer Journey", "Healthcare"],
    links: emptyLinks,
    visualArtifacts: [],
    hasCaseStudy: false,
  },
  {
    slug: "ohealth-founder-led-marketing",
    title: "OHealth Founder-Led Marketing — Founder Positioning and Content Strategy",
    shortTitle: "OHealth Founder-Led Marketing",
    category: "Founder Positioning and Content Strategy",
    stage: "Stage 4B",
    summary:
      "Founder narrative, trust-safe communication, content pillars, and early-access conversion for the OHealth project.",
    challenge:
      "Use founder-led communication to build credibility and support trust before market expansion.",
    contribution: ["Founder narrative", "Content pillars", "Trust-safe communication", "Early-access conversion"],
    insight: "Founder communication can build trust when it is specific, responsible, and tied to user concerns.",
    approach: ["Clarify the founder narrative.", "Build content around user concerns.", "Connect communication to early-access conversion."],
    deliverables: ["Founder-led content plan", "Content pillars", "Early-access messaging"],
    evidence: [{ label: "Output", value: "Founder-led strategy completed", type: "output" }],
    intendedImpact: ["Support credible pre-launch communication for OHealth."],
    learning: "Founder-led marketing works best when it builds trust rather than personality-led noise.",
    improvements: ["Add stronger content-performance measurement."],
    tags: ["Product Marketing", "Founder-Led Marketing", "Content Strategy"],
    links: emptyLinks,
    visualArtifacts: [],
    hasCaseStudy: false,
  },
];

export const featuredProjects = projects.filter((project) => project.featured);
export const fullCaseStudyProjects = projects.filter((project) => project.hasCaseStudy);
export const supportingProjects = projects.filter((project) => !project.hasCaseStudy);

export function getProjectBySlug(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export function getCaseStudyProjectBySlug(slug: string) {
  return fullCaseStudyProjects.find((project) => project.slug === slug);
}
