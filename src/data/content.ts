/**
 * ═══════════════════════════════════════════════════════════════════
 *  SINGLE SOURCE OF TRUTH — every word on the site lives in this file.
 *  (Constitution, Article II)
 *
 *  HOW TO EDIT: change values here; never edit copy inside components.
 *  Anything marked  TODO  or  [Placeholder]  MUST be replaced with your
 *  real information before the site goes live (Constitution, Article IV
 *  — serious reviewers read this site; nothing may look real that isn't).
 * ═══════════════════════════════════════════════════════════════════
 */

/* ------------------------------ Types ------------------------------ */

export interface Social {
  label: string;
  url: string;
  /** shown as mono text, e.g. "gh" */
  short: string;
}

export interface Stat {
  value: string;
  label: string;
  hint?: string;
}

export interface SkillGroup {
  category: string;
  /** decorative syntax color token for the group header */
  color: 'blue' | 'violet' | 'orange' | 'green' | 'red';
  items: string[];
}

export interface EducationItem {
  degree: string;
  school: string;
  years: string;
  details?: string;
}

export interface ProjectLanguage {
  name: string;
  /** GitHub-convention language color */
  color: string;
  /** percentage 0–100; a project's languages should sum to 100 */
  pct: number;
}

export interface Project {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  /** measurable outcomes — reviewers trust numbers over adjectives */
  impact: string[];
  stack: string[];
  languages: ProjectLanguage[];
  status: 'active' | 'shipped' | 'research';
  featured: boolean;
  /** proprietary code → links are optional (writeups, demos) */
  links: { label: string; url: string }[];
}

export interface ExperienceItem {
  role: string;
  org: string;
  /** the employer's public site, when linkable */
  orgUrl?: string;
  /**
   * Collapsible deep-dive groups under the card (the ai-2027 expandable
   * aside pattern): the card's highlights carry the headlines, these
   * carry the full record for reviewers doing diligence.
   */
  details?: { title: string; bullets: string[] }[];
  /** verifiable references for this role (lab pages, team pages) */
  links?: { label: string; url: string }[];
  start: string;
  end: string;
  location: string;
  summary: string;
  highlights: string[];
  tags: string[];
}

export interface Publication {
  title: string;
  venue: string;
  year: string;
  authors: string;
  type: 'journal' | 'conference' | 'preprint' | 'article';
  /** authoritative link (publisher DOI) */
  link?: string;
  /** overrides the type-derived label on `link` (e.g. a thesis) */
  linkLabel?: string;
  /** open-access preprint (arXiv) of the same work */
  preprint?: string;
  note?: string;
}

export interface Talk {
  /** small badge, e.g. "invited guest lecture" */
  badge: string;
  title: string;
  subtitle?: string;
  course: string;
  org: string;
  audience?: string;
  year: string;
  link?: string;
  /** the talk's abstract, as submitted to the host */
  abstract?: string;
  /** one-line run of show */
  outline?: string;
}

export interface Award {
  title: string;
  issuer: string;
  year: string;
  description: string;
}

export interface PressItem {
  outlet: string;
  title: string;
  year: string;
  link?: string;
}

export interface JudgingItem {
  role: string;
  org: string;
  year: string;
  description: string;
}

export interface Membership {
  org: string;
  level: string;
  year: string;
}

export interface Testimonial {
  quote: string;
  name: string;
  title: string;
  org: string;
  relationship: string;
}


export interface TeachingItem {
  code: string;
  title: string;
  level: 'Graduate' | 'Undergraduate';
  role: string;
  org: string;
  term: string;
}

/* ------------------------------ Content ---------------------------- */

export const profile = {
  // Name and links per Carol's CV (30 Nov 2026).
  // Display name (owner choice, 30 Nov): "Carol Gudumotu" everywhere on
  // the site. Publication bylines are NOT touched — they must match the
  // published record (C. E. Gudumotu / "Gudumotou [sic]").
  name: 'Carol Gudumotu',
  firstName: 'Carol',
  initials: 'CG',
  title: 'ML Research · Software Engineering · Quantitative Finance',
  /** The byline, clickable: ML Research stays on the story, Software
   *  Engineering goes to the roles, Quantitative Finance lands on the
   *  story's "what's next" beat (owner's three words, 30 Nov). */
  titleLinks: [
    { label: 'ML Research', to: '/' },
    { label: 'Software Engineering', to: '/engineering' },
    { label: 'Quantitative Finance', to: '/#next' },
  ],
  // The typewriter in the hero cycles through these lines
  typewriterLines: [
    'pip install uqcalibrate',
    'uncertainty quantification for deep learning',
    'building a production FinTech platform',
    'open to research collaborations',
  ],
  // Hero intro (owner request, 1 Dec): the full arc — the research, the
  // package, the math itself, the founding-engineer chapter, where the
  // research heads next (quant finance), and life beyond the code.
  heroIntro: [
    'I work on uncertainty quantification — getting deep-learning models to ' +
      "admit how sure they really are. That research became my master's " +
      'thesis, peer-reviewed publications, and uqcalibrate, an open-source ' +
      'toolkit on PyPI for testing regression uncertainty. What keeps me ' +
      'hooked is the mathematics underneath it: calibration, Bayesian ' +
      'inference, and what a 95% interval actually promises.',
    'As a founding engineer I built a production FinTech platform end to ' +
      'end — the role where I became well-versed in system design and ' +
      'engineering principles, and the one that drew me to quantitative ' +
      'finance, where I want to do research next. Outside of work, I give ' +
      'my time to faith-rooted philanthropy and entrepreneurial pursuits.',
  ],
  location: 'Long Beach, CA',
  timezone: 'PT (UTC-7)',
  email: 'caroleunicetr@gmail.com',
  /** The "get in touch" button writes here (owner request, spec 009). */
  contactEmail: 'carol.g@enigentgrp.com',
  availability: 'Open to collaborations, interviews & speaking',
  socials: [
    // Links as printed in the 30 Nov 2026 CV
    { label: 'GitHub', url: 'https://github.com/cgudumotu', short: 'gh' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/caroleunice/', short: 'in' },
    { label: 'Google Scholar', url: 'https://scholar.google.com/citations?user=Wafg1TYAAAAJ', short: 'gs' },
    { label: 'Email', url: 'mailto:caroleunicetr@gmail.com', short: '@' },
  ] satisfies Social[],
};

/**
 * The menu (spec 010): FOUR headings, like ai-2027's EN · AI 2040 ·
 * Supplements · About. The research story is the HOMEPAGE (the name is
 * the way back to it), and everything supplementary lives under the
 * `appendix` dropdown — rename it by editing one label below.
 */
export interface NavItem {
  label: string;
  to: string;
}

export const nav: NavItem[] = [
  // `research` leads the menu and goes HOME — the story is the research
  // (owner request, 2 Dec; replaces the short-lived `writing` tab).
  { label: 'research', to: '/' },
  { label: 'engineering', to: '/engineering' },
  { label: 'software', to: '/software' },
  // `appendix` renders as a dropdown between software and about — see
  // the `appendix` export below for its items.
  { label: 'about', to: '/about' },
];

/** One dropdown item: internal route (`to`) OR plain link (`href`). */
export interface AppendixItem {
  label: string;
  to?: string;
  href?: string;
  /** browsers download instead of navigating (the CV pdf) */
  download?: boolean;
  /** small badge, e.g. "soon" */
  note?: string;
}

export const appendix: {
  label: string;
  items: AppendixItem[];
  ventures: AppendixItem[];
} = {
  label: 'appendix', // ← the "Supplements" word; change it here alone
  items: [
    // One combined page (owner request, 30 Nov); /talks redirects there.
    { label: 'teaching & talks', to: '/teaching' },
    { label: 'publications', to: '/publications' },
    { label: 'cv (pdf)', href: '/cv.pdf', download: true },
  ],
  // The two venture sections, below the divider (owner request, 30 Nov).
  ventures: [
    { label: 'faith & philanthropy', to: '/ventures#faith' },
    { label: 'entrepreneurship', to: '/ventures#entrepreneurship' },
  ],
};

/* The "reviewing my credentials?" band was removed on owner request
   (30 Nov) — navigation already covers it. */

export const about = {
  paragraphs: [
    'I’m Carol — a software engineer who cares most about one question: how ' +
      'sure is the software, and can it prove it? My M.S. thesis asked that of ' +
      'deep neural networks; uqcalibrate, my open-source package, turns the ' +
      'question into pip-installable checks; and my day job applies the same ' +
      'discipline to a production FinTech platform.',
    'The work I’m proudest of is an erratum: when my own reproduction pipeline ' +
      'disagreed with a number in my published thesis, I traced the error, ' +
      'corrected it by the law of total variance, and published the correction — ' +
      'reproducible with one command.',
    'Long-term, I want to keep working where rigorous uncertainty meets real ' +
      'systems — research collaborations welcome.',
  ],
  /** lines rendered inside the "currently" terminal window */
  currently: [
    { cmd: 'cat focus.txt', out: 'uqcalibrate · production FinTech platform (Enigma)' },
    { cmd: 'cat research.txt', out: 'Uncertainty quantification for deep learning' },
    { cmd: 'cat status.txt', out: 'Open to collaborations & interviews' },
  ],
  education: [
    {
      degree: 'M.S. Computer Science — GPA 3.9/4.0',
      school: 'California State University, Long Beach',
      years: 'May 2024',
      details: 'Thesis: Uncertainty Quantification in Deep Neural Networks · Advisor: Dr. Arash Sarshar',
    },
    {
      degree: 'B.E. Computer Science & Engineering — CGPA 9.11/10',
      school: 'Vasavi College of Engineering, Osmania University',
      years: 'Jul 2021',
    },
  ] satisfies EducationItem[],
  skills: [
    {
      category: 'Languages & Core',
      color: 'blue',
      items: ['Python (NumPy, PyTorch, pandas, pytest)', 'TypeScript', 'SQL'],
    },
    {
      category: 'Research & UQ',
      color: 'orange',
      items: ['Uncertainty quantification', 'Conformal prediction', 'Proper scoring rules', 'Reproducible pipelines'],
    },
    {
      category: 'Engineering',
      color: 'violet',
      items: ['FastAPI', 'React', 'PostgreSQL', 'PyPI packaging'],
    },
    {
      category: 'Infra & CI',
      color: 'green',
      items: ['GitHub Actions CI', 'Docker', 'AWS', 'Git'],
    },
  ] satisfies SkillGroup[],
  interests: [
    'uncertainty quantification',
    'scientific ML',
    'teaching & mentoring',
    'open-source',
  ],
};

/* GitHub-convention language colors */
const LANG = {
  python: '#3572A5',
  typescript: '#3178C6',
  sql: '#E38C00',
  shell: '#89E051',
};

export const projects: Project[] = [
  // All real — source: CV (30 Nov 2026). Open-source work links to public
  // repos/PyPI; employer systems are proprietary (no links, by design).
  {
    slug: 'uqcalibrate',
    name: 'uqcalibrate',
    tagline: 'Calibration checks for regression uncertainty',
    description:
      'An open-source, NumPy-only Python package that answers one question: ' +
      'can you trust your model’s error bars? Wilson-interval verdicts, ' +
      'proper scoring rules, a closed-form scaling fix, and a ' +
      'two-standard-error rule for comparing models.',
    impact: [
      'v0.1.0 on PyPI — pip install uqcalibrate',
      '107 tests at 100% line coverage; CI on Ubuntu & Windows across Python 3.10–3.14',
      'Signed releases via PyPI Trusted Publishing',
    ],
    stack: ['Python', 'NumPy', 'pytest', 'GitHub Actions'],
    languages: [
      { name: 'Python', color: LANG.python, pct: 97 },
      { name: 'Shell', color: LANG.shell, pct: 3 },
    ],
    status: 'active',
    featured: true,
    links: [
      { label: 'PyPI', url: 'https://pypi.org/project/uqcalibrate/' },
      { label: 'GitHub', url: 'https://github.com/cgudumotu/uq' },
      // Internal deep-dive page (spec 012) — plain href is fine: the
      // SPA fallback serves it on a full load.
      { label: 'deep dive', url: '/uqcalibrate' },
    ],
  },
  {
    slug: 'thesis-erratum',
    name: 'uncertainty-quantification-dnn',
    tagline: 'A seeded reproduction pipeline — and a published erratum — for my own thesis',
    description:
      'I rebuilt every experiment from my M.S. thesis as a tested, seeded ' +
      'pipeline — and when the pipeline disagreed with a published number, ' +
      'I traced the error and corrected the public record.',
    impact: [
      'Reproduced all 15 published coverage values within 3 standard errors, with one command',
      'Traced the headline 89% coverage to an error in combining uncertainty components — corrected by the law of total variance, it is 64.5%',
      'Published an approved erratum — every corrected number independently re-checked',
    ],
    stack: ['Python', 'NumPy', 'pytest'],
    languages: [
      { name: 'Python', color: LANG.python, pct: 95 },
      { name: 'Shell', color: LANG.shell, pct: 5 },
    ],
    status: 'shipped',
    featured: true,
    links: [
      { label: 'Repository', url: 'https://github.com/cgudumotu/uncertainty-quantification-dnn' },
      { label: 'Erratum', url: 'https://github.com/cgudumotu/uq/blob/main/ERRATA.md' },
    ],
  },
  // fintech-platform and rag-chatbot cards removed on owner request
  // (30 Nov): /software now shows open-source & research work only —
  // employer systems live on the engineering page's timeline.
  {
    slug: 'operator-network-uq',
    name: 'operator-network-uq',
    tagline: 'Can an operator network state uncertainty you can trust?',
    description:
      'Graduate research with Dr. Arash Sarshar (CSULB): a DeepONet-style ' +
      'operator network with a noise-injected trunk and a variance head, ' +
      'benchmarked against four standard methods inside and outside the ' +
      'training range, over 10 runs each. The groundwork for our CPC 2025 paper.',
    impact: [
      'Published as "Deep operator networks for Bayesian parameter estimation in PDEs" (Computer Physics Communications, 2025)',
    ],
    stack: ['PyTorch', 'DeepONet', 'Uncertainty quantification'],
    languages: [{ name: 'Python', color: LANG.python, pct: 100 }],
    status: 'research',
    featured: false,
    links: [{ label: 'Paper (DOI)', url: 'https://doi.org/10.1016/j.cpc.2025.109853' }],
  },
  {
    slug: 'linkedin-ad-generator',
    name: 'linkedin_ad_generator',
    tagline: 'AI-generated LinkedIn ads — full-stack, provider-swappable',
    description:
      'A full-stack app that turns company details into professional LinkedIn ' +
      'ad creatives — React/TypeScript front end, FastAPI back end, GPT-4o for ' +
      'the copy and DALL·E for the imagery.',
    impact: [
      'Layered backend — routes, controllers, services, DTOs — wired with FastAPI dependency injection',
      'AI providers sit behind interfaces, so swapping models touches one layer, not the app',
    ],
    stack: ['Python', 'FastAPI', 'React', 'TypeScript', 'OpenAI'],
    languages: [
      { name: 'TypeScript', color: LANG.typescript, pct: 70 },
      { name: 'Python', color: LANG.python, pct: 30 },
    ],
    status: 'shipped',
    featured: false,
    links: [{ label: 'GitHub', url: 'https://github.com/cgudumotu/linkedin_ad_generator' }],
  },
];

export const experience: ExperienceItem[] = [
  // Source: CV (30 Nov 2026) — most recent first
  {
    role: 'Founding Full Stack Engineer',
    org: 'Enigma Entertainment Group',
    orgUrl: 'https://www.enigentgrp.com/',
    start: 'Jan 2026',
    end: 'present',
    location: 'Long Beach, CA',
    summary:
      'Took a production options-trading platform from an early baseline to ' +
      'daily operation — and own every layer: a Python/FastAPI + PostgreSQL ' +
      'back end, a multithreaded trading engine on EC2, a nightly AWS Lambda ' +
      'pipeline, and a React/TypeScript dashboard.',
    highlights: [
      '~3,000 tests gate every merge (ruff, mypy, tsc) — verified by mutation testing: 134 planted faults, 132 caught, the remaining two proven equivalent',
      'Multithreaded five-second engine: per-symbol rules in parallel, snapshot-under-lock state, and a watchdog that turns a silent hang into a visible ERRORED state with bounded auto-restart',
      'Risk plane with durable halts: order-cap circuit breaker, daily-loss halt, spread guard, liquidity floor, exposure caps — and every dropped trade explains itself in the decision log',
      'Nightly ten-step Lambda pipeline: 519 securities → indicators → scoring → archive → S3 retention in about five minutes, behind digest-verified deploys',
      'Diagnosed a four-day pipeline outage from CloudWatch alone — a floating dependency had moved SQLAlchemy and changed the database driver — and confirmed the 2,076-row backfill to the row',
    ],
    tags: ['Python', 'FastAPI', 'PostgreSQL', 'React', 'TypeScript', 'AWS Lambda', 'Docker'],
  },
  {
    role: 'Solutions Architect',
    org: 'Jeeva.ai',
    start: 'Oct 2024',
    end: 'Jan 2026',
    location: 'South San Francisco, CA',
    // Scoped to what Carol actually did (her correction, 30 Nov):
    // involved in the pipeline, owner of the regression suite, QA, support.
    summary:
      'An AI-chatbot company where I wore many hats — retrieval-pipeline ' +
      'work, test automation, QA, and working directly with customers.',
    highlights: [
      'Helped build the RAG pipeline: created Pinecone embeddings and ingested source content from XML files',
      'Created the automated regression test suite with Playwright, verifying the UI worked as expected on every new deployment',
      'Served on the QA team and supported customers directly',
    ],
    tags: ['RAG', 'Pinecone', 'Playwright', 'Python', 'QA'],
  },
  {
    role: 'Graduate Research & Teaching Assistant',
    org: 'California State University, Long Beach',
    start: 'Aug 2023',
    end: 'May 2024',
    location: 'Long Beach, CA',
    summary:
      'Member of Dr. Arash Sarshar’s Computational Science and Machine ' +
      'Learning Lab (CSML): can an operator network state uncertainty you ' +
      'can trust? Built a DeepONet-style network with a noise-injected ' +
      'trunk and a variance head.',
    links: [{ label: 'CSML team page ↗', url: 'https://sarshar.dev/team/' }],
    highlights: [
      'Benchmarked against four standard methods, inside and outside the training range, over 10 runs each — the groundwork for the CPC 2025 paper',
      'TA for Pattern Recognition (CECS 550) and NLP (CECS 590) at graduate level, plus AI (CECS 451) and Machine Learning (CECS 456)',
    ],
    tags: ['Uncertainty quantification', 'DeepONet', 'PyTorch', 'Teaching'],
  },
  {
    role: 'Machine Learning Engineer',
    org: 'Wavelabs Technologies',
    start: 'Sep 2021',
    end: 'Jul 2022',
    location: 'Hyderabad, India',
    summary: 'Conversational AI with custom named-entity recognition.',
    highlights: ['Built NER-driven dialogue systems with RASA, spaCy and PyTorch'],
    tags: ['RASA', 'spaCy', 'PyTorch', 'NLP'],
  },
];

/*
 * Teaching note: these arrays get an explicit type annotation (`: Publication[]`)
 * rather than `satisfies`, because pages read OPTIONAL fields like `link`.
 * With `satisfies`, TypeScript keeps the exact literal shape (no `link` key at
 * all), so `pub.link` is a compile error. An annotation widens each entry to
 * the full interface — optional fields exist and are simply `undefined`.
 */
const publications: Publication[] = [
  // Real, verified citation (journal version is primary; the arXiv preprint is
  // the same work, so it's listed as a link — never as a second publication).
  {
    title: 'Deep operator networks for Bayesian parameter estimation in PDEs',
    venue: 'Computer Physics Communications, Vol. 317, Art. 109853 (Elsevier)',
    year: '2025',
    // Byline reproduced EXACTLY as published — "Gudumotou" is the journal's
    // misspelling of Gudumotu; do not "fix" it here or the citation stops
    // matching the DOI record.
    authors: 'A. Raj, S. Bun, K. Srinivasa, C. E. Gudumotou [sic], A. Sarshar',
    type: 'journal',
    link: 'https://doi.org/10.1016/j.cpc.2025.109853',
    preprint: 'https://arxiv.org/abs/2501.10684',
    note: 'Open access · Special issue "Advances in Physics-Aware Machine Learning" · Byline misspells the author name; correct spelling is Gudumotu',
  },
  {
    title: 'Uncertainty quantification of text classification in a multi-label setting for risk-sensitive systems',
    venue: 'RANLP 2023 — Recent Advances in Natural Language Processing (ACL Anthology)',
    year: '2023',
    authors: 'J. Hwang, C. Gudumotu, B. Ahmadnia',
    type: 'conference',
    link: 'https://aclanthology.org/2023.ranlp-1.59/',
  },
  {
    title: 'A survey on deep learning models to detect hate speech and bullying in social media',
    venue: 'Springer (book chapter)',
    year: '2023',
    authors: 'C. E. Gudumotu, S. R. Nukala, K. Reddy, A. Konduri, C. Gireesh',
    type: 'article',
    link: 'https://link.springer.com/chapter/10.1007/978-3-031-12419-8_2',
  },
  // ── The remaining Google Scholar entries (owner request, 30 Nov) ──
  {
    title: 'Uncertainty Quantification in Deep Neural Networks',
    venue: 'M.S. thesis — California State University, Long Beach',
    year: '2024',
    authors: 'C. Gudumotu',
    type: 'article',
    link: 'https://github.com/cgudumotu/uncertainty-quantification-dnn',
    linkLabel: 'thesis repository →',
    note: 'The thesis behind The 95% Problem — corrected tables and the approved erratum live in the repository.',
  },
  {
    title: 'She-Safe: An IoT Prototype for Providing Security Using Arduino Uno, Node-RED and MQTT',
    venue: 'Smart Intelligent Computing and Applications, Vol. 2 (Springer)',
    year: '2022',
    authors: 'C. Eunice Gudumotu, M. Sai Kolluri, M. S. V. Sashi Kumar',
    type: 'conference',
    linkLabel: 'proceedings →',
  },
];

const talks: Talk[] = [
  // Title, abstract and agenda as submitted to the host (Carol's email
  // to Prof. Ahmadnia), lightly condensed.
  {
    badge: 'invited guest lecture',
    title: 'How Sure Is Your Model?',
    subtitle: 'Uncertainty in deep neural networks — and how I turned my thesis into a Python package',
    course: 'CSC 481/581 · Software Engineering',
    org: 'California State University, Dominguez Hills',
    audience: '70 students',
    year: '2026',
    abstract:
      'A model that says “95% sure” is making a promise, and few people check ' +
      'whether it keeps it. The talk covers how deep networks can report two ' +
      'kinds of uncertainty — noise in the data and gaps in what the model ' +
      'knows — and how to measure whether those reports are honest: five ' +
      'architectures on a benchmark with a known answer, a ten-run procedure, ' +
      'and uqcalibrate, the tested, documented package the thesis became.',
  },
];

export const research = {
  intro:
    'Where my engineering meets the academic world — papers, preprints, and talks. ' +
    'Full texts and slides available on request.',
  publications,
  talks,
};

/* ------------------------------------------------------------------ */
/* The research NARRATIVE (/research, spec 009)                        */
/* ------------------------------------------------------------------ */
/* Carol's documented story framing ("The 95% Problem"): teach the      */
/* science with authority first, the twist lands mid-story, and the     */
/* correction reads as a confident chapter — never the headline. One    */
/* calm dek clause discloses the connection from the first screen.      */
/* Every number below is in the approved erratum / public repo README.  */

export interface NarrativeBeat {
  /** element id — the rail's sub-dots anchor here */
  id: string;
  /** short label for the rail */
  label: string;
  kicker: string;
  heading: string;
  body: string[];
  /**
   * Single figure that rides beside this beat in the sticky stage
   * (desktop) and inline under the prose (mobile).
   */
  figure?: { src: string; alt: string; caption: string };
  /**
   * Multi-panel evidence, split into INDIVIDUAL full-width figures
   * stacked after the beat's prose (owner request, 30 Nov: side-by-side
   * panels were unreadable — "push the other one down and enlarge it").
   * Pipeline artifacts are cropped, never redrawn; captions carry the
   * provenance and each panel's own numbers.
   */
  panels?: { src: string; alt: string; caption: string }[];
}

export const researchNarrative = {
  title: 'The 95% Problem',
  dek:
    'How I test whether a deep network’s confidence can be trusted — a story ' +
    'that runs through my own thesis, its correction, and the package that ' +
    'came out of it.',
  beats: [
    {
      id: 'question',
      label: 'the question',
      kicker: '01',
      heading: 'How sure is your model?',
      body: [
        'A model that predicts a number is easy to grade. A model that predicts a ' +
          'number and a confidence is making a second, subtler promise — that the ' +
          'confidence itself is honest. When a trading model says a stock should ' +
          'close between $98 and $102 with 95% confidence, it is promising that ' +
          'on about nineteen such days in twenty, the close really lands in that ' +
          'range. A regression network reporting a mean and a standard deviation ' +
          'makes the same promise — roughly 95% of true values inside its ' +
          'two-sigma band.',
        'That promise is testable. Coverage — the fraction of truths that ' +
          'actually land inside the band — is a number you can measure, and for ' +
          'deep networks it is routinely far from the number advertised. A band ' +
          'that is too narrow does not just look wrong in a plot. In a portfolio ' +
          'it understates risk and sizes positions too large. My research lives ' +
          'in that gap.',
      ],
      // No figure here: the static 95%-Problem numbers card opens the
      // stage (owner request), and the graphs take over from beat 02.
    },
    {
      id: 'benchmark',
      label: 'the benchmark',
      kicker: '02',
      heading: 'Five architectures, one scoreboard',
      body: [
        'My M.S. thesis at CSU Long Beach — written as a member of Dr. Arash ' +
          'Sarshar’s Computational Science and Machine Learning Lab (CSML) — put ' +
          'five uncertainty methods on the same noisy regression task — a simple ' +
          'network, a Bayesian neural network, Monte Carlo dropout, a deep ' +
          'ensemble, and a DeepONet-style operator network with a noise-injected ' +
          'trunk and a variance head. Ten runs each, inside and outside the ' +
          'training range, scored on the coverage of their 95% intervals.',
        // Theory from the thesis (Ch. 1): the aleatoric/epistemic split,
        // placed HERE so the method descriptions below can lean on it
        // (owner request, 30 Nov).
        'Two kinds of uncertainty are in play, and the distinction decides what ' +
          'each architecture can even attempt. Aleatoric uncertainty is the ' +
          'noise in the data itself — measurement error, genuinely random ' +
          'outcomes, the spread of returns on a volatile day. More data does ' +
          'not remove it; a model can only estimate it honestly. Epistemic ' +
          'uncertainty is the model’s own ignorance — uncertainty about the ' +
          'model, not the world. It shrinks with more data and better models, ' +
          'and it is the part that should flare up when the model is asked ' +
          'about conditions it has never seen.',
        // Theory from the thesis (Ch. 1–2): what each architecture does.
        'The five cover the standard answers to a hard question — where should ' +
          'the uncertainty come from? The simple network takes the direct route. ' +
          'Two output heads, a mean μ(x) and a standard deviation σ(x), trained ' +
          'with the Gaussian negative log-likelihood, a loss that punishes ' +
          'claiming too little noise and claiming too much alike. That captures ' +
          'the aleatoric part, the noise in the data itself.',
        'The Bayesian family goes after the epistemic part instead. A Bayesian ' +
          'neural network puts a prior distribution over the weights and infers ' +
          'a posterior — every sampled set of weights is a slightly different ' +
          'model, and their disagreement is uncertainty about the model itself. ' +
          'Monte Carlo dropout approximates the same idea at a fraction of the ' +
          'cost, leaving dropout switched on at prediction time so that each ' +
          'stochastic pass acts as a posterior sample. A deep ensemble reaches a ' +
          'similar end by brute force — train several networks from different ' +
          'random starts and let their spread speak.',
        'The thesis’s headline architecture, a DeepONet-style operator network, ' +
          'learns through two sub-networks — a branch and a trunk — with noise ' +
          'injected into the trunk and a variance head on the output, aiming to ' +
          'carry both kinds of uncertainty at once.',
        'The same line of work grew into our paper on deep operator networks for ' +
          'Bayesian parameter estimation in PDEs, published in Computer Physics ' +
          'Communications (2025).',
      ],
      panels: [
        {
          src: '/figures/bands-1-simple-nn.png',
          alt: 'Simple NN: published and corrected bands on the same trained model',
          caption:
            'Simple NN — published band (±2σ) 67.0% inside · corrected (±1.96σ) ' +
            '66.0%. Run 0, from the reproduction pipeline (github.com/cgudumotu/uq).',
        },
        {
          src: '/figures/bands-2-deep-operator-nn.png',
          alt: 'Deep operator NN: the wide published band against the narrower corrected band',
          caption:
            'Deep operator NN — published 91.0% inside · corrected 65.0%. The ' +
            'headline model, before and after the σ fix, on the same weights.',
        },
        {
          src: '/figures/bands-3-deep-ensemble.png',
          alt: 'Deep ensemble: published and corrected bands',
          caption:
            'Deep ensemble — published 47.5% · corrected 66.5%: two separate σ ' +
            'errors had been partly cancelling each other.',
        },
        {
          src: '/figures/bands-4-bayesian-nn.png',
          alt: 'Bayesian NN, epistemic only: a band far too narrow',
          caption:
            'Bayesian NN (epistemic only) — 15.0% inside either way: with no ' +
            'observation-noise term, the band cannot reach the promise.',
        },
        {
          src: '/figures/bands-5-mc-dropout.png',
          alt: 'MC dropout, epistemic only: published and corrected bands',
          caption:
            'MC dropout (epistemic only) — published 44.5% · corrected 43.5%. ' +
            'Epistemic-only models are reported, never ranked against the rest.',
        },
      ],
    },
    {
      id: 'rules',
      label: 'ground rules',
      kicker: '03',
      heading: 'What a fair comparison requires',
      body: [
        'Comparing uncertainty methods is easy to get wrong in quiet ways, so the ' +
          'rules have to be mechanical. Every model’s predictive spread is combined ' +
          'by the law of total variance — one function computes it, and every model ' +
          'uses that function. A “95%” interval is mean ± 1.96 sigma, never a ' +
          'rounded 2. Coverage is judged with a Wilson confidence interval rather ' +
          'than a bare percentage, proper scoring rules sit beside coverage, and a ' +
          'model that cannot express observation noise is labeled epistemic-only ' +
          'and never ranked against those that can.',
        'The law of total variance is the one to hold onto. A model’s total ' +
          'predictive variance is the average of its noise variances plus the ' +
          'variance of its means — the aleatoric part plus the epistemic part, ' +
          'added as variances. Standard deviations do not add; variances do. ' +
          'Keeping that one line straight is, as the next beat shows, worth ' +
          'twenty-five points of coverage.',
        'None of these rules is exotic. The discipline is in applying all of them, ' +
          'every time, by construction rather than by care.',
      ],
      figure: {
        src: '/figures/coverage-promise.png',
        alt: 'A 95% prediction band over noisy data with points inside and outside marked',
        caption:
          'What following the rules looks like: a 95% band that delivers — points ' +
          'outside marked in red. Band, coverage and verdict computed with ' +
          'uqcalibrate 0.1.0.',
      },
    },
    {
      id: 'twist',
      label: 'the twist',
      kicker: '04',
      heading: 'The thesis was mine',
      body: [
        'In 2026 I rebuilt every experiment from the thesis as a tested, seeded ' +
          'pipeline that regenerates each table with one command. The published ' +
          'numbers reproduced almost exactly — and that is what made the problem ' +
          'visible. The headline result, an 89.05% coverage that appeared to beat ' +
          'every baseline, survived reproduction but not inspection. Two ' +
          'uncertainty components had been combined by adding square roots instead ' +
          'of adding variances.',
        'The error had two separate parts. A square root had been applied to a ' +
          'quantity that was already a standard deviation — a dimensional ' +
          'mistake, like taking the square root of a distance and still calling ' +
          'it a distance. And standard deviations had been added linearly, where ' +
          'the law of total variance adds variances in quadrature. Together they ' +
          'left the bands about 1.6 times too wide — wide enough to swallow ' +
          'nearly everything, which is exactly what a 91% reading on a “95%” ' +
          'band looks like.',
        'Corrected by the law of total variance, 89% became 64.5%. And the ' +
          'benchmark’s own noise imposes a ceiling near 65% — even a perfect model ' +
          'could not have scored much higher. Judged under one sigma definition ' +
          'and proper scores, the five architectures are statistically ' +
          'indistinguishable.',
      ],
      panels: [
        {
          src: '/figures/ladder-1-rung1-published.png',
          alt: 'Rung 1: the band produced by the published formulas, 91.0% of points inside',
          caption:
            'Rung 1 — the published formulas: 91.0% inside. One trained model, ' +
            'from the reproduction pipeline (github.com/cgudumotu/uq).',
        },
        {
          src: '/figures/ladder-2-rung2-total-variance.png',
          alt: 'Rung 2: the band after applying the law of total variance, 66.0% inside',
          caption: 'Rung 2 — + the law of total variance: 66.0% inside. The two-line fix, applied.',
        },
        {
          src: '/figures/ladder-3-rung3-196sigma.png',
          alt: 'Rung 3: the band at exactly 1.96 sigma, 65.0% inside',
          caption: 'Rung 3 — + a true 1.96σ band: 65.0% inside. The honest number.',
        },
      ],
    },
    {
      id: 'correction',
      label: 'the correction',
      kicker: '05',
      heading: 'Correcting the record',
      body: [
        'I published the correction the way engineers publish postmortems — ' +
          'blameless, specific, and reproducible. The thesis repository now ' +
          'carries the corrected tables, and an approved erratum documents every ' +
          'changed number, each one re-checked independently of the pipeline that ' +
          'produced it. Fifteen published coverage values reproduce within three ' +
          'standard errors, with one command.',
        'The erratum is not a note. It is a ledger. Every corrected value ' +
          'carries its spread over ten runs. An independent script recomputes ' +
          'the tables from the saved samples without touching the pipeline’s own ' +
          'code, and a second, separately written notebook lands on the same ' +
          'numbers. One result was withdrawn outright — the three-input Ishigami ' +
          'extension, whose inputs had been sorted during data generation, ' +
          'quietly collapsing a three-dimensional problem into a one-dimensional ' +
          'one.',
        'A result you can regenerate is worth more than a result you can only ' +
          'defend.',
      ],
      figure: {
        src: '/figures/published-vs-corrected.png',
        alt: 'Slope chart of published versus corrected coverage for all five models; the deep operator network falls from 89.05 to 64.5, joining the others near the 65% ceiling',
        caption:
          'Published → corrected, all five models (thesis repo README, Table 32): ' +
          'under one σ definition the outlier comes home to the benchmark’s ≈65% ' +
          'ceiling.',
      },
    },
    {
      id: 'package',
      label: 'the package',
      kicker: '06',
      heading: 'From erratum to pip install',
      body: [
        'The checks that caught the error were too useful to leave in a thesis ' +
          'repository, so I distilled them into uqcalibrate — an open-source, ' +
          'NumPy-only Python package. evaluate(y, mean, std) reports promised ' +
          'against delivered coverage with a verdict; a closed-form scaling fix ' +
          'recalibrates on held-out data; comparisons name a winner only when the ' +
          'lead clears two standard errors.',
        'The scaling fix works because miscalibration of this kind is often a ' +
          'single temperature — every σ too small by roughly one factor. ' +
          'Minimizing the Gaussian negative log-likelihood over that one factor ' +
          'has a closed-form answer, so the correction is exact, fast, and ' +
          'auditable.',
        'Version 0.1.0 is on PyPI with 107 tests at 100% line coverage, continuous ' +
          'integration across Python 3.10–3.14 on Ubuntu and Windows, and signed ' +
          'releases through Trusted Publishing.',
      ],
      panels: [
        {
          src: '/figures/package-1-before.png',
          alt: 'An overconfident band delivering 73.0% against a 95% promise',
          caption:
            'Before — evaluate() flags OVERCONFIDENT: 95% promised, 73.0% ' +
            'delivered on held-out data. Computed live with uqcalibrate 0.1.0.',
        },
        {
          src: '/figures/package-2-after.png',
          alt: 'The same model after fit_scaling, delivering 94.5%',
          caption:
            'After — fit_scaling() finds ×1.75 in closed form, and the same ' +
            'model keeps its promise: 94.5% delivered.',
        },
      ],
    },
    {
      id: 'next',
      label: 'what’s next',
      kicker: '07',
      heading: 'Open problems, where trading meets uncertainty',
      body: [
        'The question at the heart of my thesis — how far to trust a model — ' +
          'extends naturally to markets. If a model’s uncertainty is honest, it ' +
          'can reveal which of its forecasts are most reliable, and therefore ' +
          'which to prioritize. Markets add their own difficulty, because prices ' +
          'behave like random processes whose patterns keep shifting.',
        'The problems I most want to work on sit at that intersection, and many ' +
          'remain open. Calibrating trading signals when markets are ' +
          'non-stationary and correlated. Separating a real edge from noise when ' +
          'many strategies are tested on the same history. Stating the ' +
          'uncertainty of learned pricing and risk models before capital is ' +
          'committed.',
        'My own thesis showed me the sharpest version of the problem — a model ' +
          'that had learned the noise in its data but could not tell when it was ' +
          'extrapolating. Extending this research in the quantitative direction ' +
          'is where I’m headed. If it overlaps with your work, my inbox is open.',
      ],
    },
  ] satisfies NarrativeBeat[],
  /** The sticky instrument panel beside the narrative. */
  panel: {
    pill: 'THE 95% PROBLEM',
    rows: [
      { label: 'promised coverage', value: '95%' },
      { label: 'published (thesis)', value: '89.05%' },
      { label: 'corrected', value: '64.5%' },
      { label: 'benchmark ceiling', value: '≈65%' },
    ],
    notes: [
      'prediction bands were ≈1.6× too wide',
      '15 published values reproduce within 3 SE',
      '107 tests · 100% line coverage',
    ],
    caption: 'every number regenerates with one command · github.com/cgudumotu/uq',
  },
};

/* ------------------------------------------------------------------ */
/* Teaching (/#teaching) — real courses only, per CV                   */
/* ------------------------------------------------------------------ */

export const teaching = {
  intro:
    'Teaching assistant across four computer-science courses at CSULB — two of ' +
    'them graduate — and invited guest lecturer at CSU Dominguez Hills (see talks).',
  courses: [
    {
      code: 'CECS 550',
      title: 'Pattern Recognition',
      level: 'Graduate',
      role: 'Teaching Assistant',
      org: 'California State University, Long Beach',
      term: '2023',
    },
    {
      code: 'CECS 590',
      title: 'Natural Language Processing',
      level: 'Graduate',
      role: 'Teaching Assistant',
      org: 'California State University, Long Beach',
      term: '2023',
    },
    {
      code: 'CECS 451',
      title: 'Artificial Intelligence',
      level: 'Undergraduate',
      role: 'Teaching Assistant',
      org: 'California State University, Long Beach',
      term: '2023',
    },
    {
      code: 'CECS 456',
      title: 'Machine Learning',
      level: 'Undergraduate',
      role: 'Teaching Assistant',
      org: 'California State University, Long Beach',
      term: '2023',
    },
  ] satisfies TeachingItem[],
};

/* ------------------------------------------------------------------ */
/* CV (/#cv) — compact on-page CV + the authoritative PDF             */
/* ------------------------------------------------------------------ */

/* ------------------------------------------------------------------ */
/* Ventures (/ventures) — work beyond the day job                      */
/* ------------------------------------------------------------------ */
/* Only what Carol has stated — one honest line each. Real links drop  */
/* in here the moment each venture has a public home.                  */

export interface Venture {
  /** element id, also an anchor target */
  id: string;
  name: string;
  /** what the organization does, IN ITS OWN WORDS (owner rule, 30 Nov:
   *  descriptions come from each venture's site — no "I built this") */
  blurb: string;
  /** optional public link, when one exists */
  href?: string;
  /** inline burgundy link rendered as part of the blurb's last sentence */
  tail?: { pre: string; label: string; url: string; post?: string };
  /** e.g. "coming soon" */
  badge?: string;
}

export interface VentureGroup {
  /** anchor id — the appendix dropdown deep-links here */
  id: string;
  title: string;
  items: Venture[];
}

/* Annotated (not `satisfies`): pages read OPTIONAL fields. Blurbs below
   are condensed from each site's own copy (fetched 30 Nov 2026). */
export const ventures: { title: string; groups: VentureGroup[] } = {
  title: 'Ventures',
  groups: [
    {
      id: 'faith',
      title: 'Faith & Philanthropy',
      // Order is layout (owner request, 30 Nov): ISF and ZOE Life side by
      // side on the first row, faithbot below ISF.
      items: [
        {
          id: 'isf',
          name: 'ISF — International Student Fellowship',
          blurb:
            'A recognized club at CSU Long Beach — Americans helping ' +
            'international students settle into life in the US. Free dinners, ' +
            'beach days, and real friendships; everyone welcome.',
          href: 'https://isfbeach.org',
        },
        {
          id: 'zoe',
          name: 'ZOE Life',
          // Condensed from zoelifecoaching.org (rendered 30 Nov 2026).
          blurb:
            'ZOE — Greek for abundant, divine life. A Christ-centered ' +
            'discipleship journey for women in Broken Arrow, OK: Daughters of ' +
            'Valor, a 12-week in-person journey of weekly small-group ' +
            'gatherings, a guided workbook, and a commissioning at the end — ' +
            '“peace, joy, and freedom are found in Christ.”',
          href: 'https://zoelifecoaching.org',
        },
        {
          id: 'faithbot',
          name: 'faithbot',
          // Carol's wording, verbatim (30 Nov).
          blurb:
            'Faithbot is an AI chatbot for international students exploring ' +
            'Christianity. It answers questions about the faith only from an ' +
            'approved library of Scripture and trusted Christian teaching. ' +
            'Every answer cites a source, and if it has no answer, it says so. ' +
            'Students open it by tapping their phone on an NFC tag, with no ' +
            'app to install.',
          badge: 'coming soon',
        },
      ],
    },
    {
      id: 'entrepreneurship',
      title: 'Entrepreneurship',
      items: [
        {
          id: 'saintandsage',
          name: 'Saint & Sage Labs',
          // Wording per Laura's guidance (30 Nov): the PERFUME was
          // submitted to the competition; the site was a requirement,
          // not the submission. The competition link lives INLINE in the
          // sentence (owner request) — no separate button.
          blurb:
            'A fragrance house “elevating scent to a sacred experience” — a ' +
            'perfume collection designed to speak to the wearer’s true self.',
          tail: {
            pre: ' Submitted to ',
            label: 'The Institute for Art and Olfaction’s perfume competition',
            url: 'https://thegoldenpears.com/home',
            post: '.',
          },
          href: 'https://saintandsagelabs.com',
        },
      ],
    },
  ],
};

/* ------------------------------------------------------------------ */
/* Google Scholar stats (/publications side panel)                     */
/* ------------------------------------------------------------------ */
/* Copied from Carol's Scholar profile, 30 Nov 2026 — update the        */
/* numbers here when Scholar changes.                                   */

export const scholarStats = {
  asOf: 'November 2026',
  citations: 17,
  hIndex: 3,
  perYear: [
    { year: '2023', count: 1 },
    { year: '2024', count: 4 },
    { year: '2025', count: 5 },
    { year: '2026', count: 7 },
  ],
};

export const cv = {
  /** Carol ships the real PDF as public/cv.pdf — the site never generates
   *  a CV of its own; her document is the authoritative one. */
  pdf: '/cv.pdf',
  updatedLabel: 'updated Nov 2026',
  blurb:
    'Education, appointments, publications, and software on one page — the ' +
    'same facts as this site, in the format committees file.',
};

const press: PressItem[] = [
  {
    outlet: '[Placeholder] Publication Name',
    title: 'Headline of the article that features or quotes you',
    year: '2025',
  },
];

export const recognition = {
  intro:
    'Awards, media coverage, judging service, and memberships — the paper trail of ' +
    'peer recognition.',
  awards: [
    // TODO: real awards only — issuer, year, why it was given
    {
      title: '[Placeholder] Award or Honor Name',
      issuer: 'Issuing Organization',
      year: '2025',
      description: 'One line on what the award recognizes and how selective it is.',
    },
    {
      title: '[Placeholder] Scholarship / Hackathon / Grant',
      issuer: 'Organization',
      year: '2024',
      description: 'Selection ratio or jury details make this stronger (e.g. "top 3 of 400 teams").',
    },
  ] satisfies Award[],
  press,
  judging: [
    {
      role: '[Placeholder] Hackathon Judge / Peer Reviewer',
      org: 'Event or Journal',
      year: '2025',
      description: 'Judging the work of others is a distinct O-1A criterion — list every instance.',
    },
  ] satisfies JudgingItem[],
  memberships: [
    {
      org: '[Placeholder] Professional Association (e.g. ACM, IEEE)',
      level: 'Member',
      year: '2024 – present',
    },
  ] satisfies Membership[],
};

export const testimonials = {
  intro:
    'Short excerpts from people I’ve studied and built with. Complete signed ' +
    'letters are available to reviewers on request.',
  items: [
    // TODO: real quotes with written permission from each person
    {
      quote:
        '[Placeholder] “Two or three sentences from a professor or collaborator about ' +
        'what makes your work exceptional — specific, not generic.”',
      name: 'Prof. Firstname Lastname',
      title: 'Assistant Professor, Computer Science',
      org: 'University Name',
      relationship: 'Research advisor',
    },
    {
      quote:
        '[Placeholder] “A colleague or founder on what it’s like to ship ' +
        'production systems with you.”',
      name: 'Firstname Lastname',
      title: 'CTO',
      org: 'Company',
      relationship: 'Collaborator',
    },
    {
      quote:
        '[Placeholder] “A third voice — ideally someone independent and senior in ' +
        'your field.”',
      name: 'Firstname Lastname',
      title: 'Senior Engineer',
      org: 'Company',
      relationship: 'Mentor',
    },
  ] satisfies Testimonial[],
};

export const contact = {
  headline: 'Let’s build something.',
  body:
    'Whether you’re an investor doing diligence, a researcher with an idea, ' +
    'or a reviewer verifying credentials — my inbox is open. I typically reply ' +
    'within 48 hours.',
  openTo: [
    'Research collaborations in uncertainty quantification & ML',
    'Technical interviews & speaking invitations',
    'FinTech engineering conversations',
  ],
};

export const footer = {
  line: 'Carol Gudumotu',
};
