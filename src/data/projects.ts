export type ProjectShot = {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
};

export type EvaluationGroup = {
  title: string;
  note: string;
  rows: { metric: string; result: string }[];
};

export type Project = {
  slug: string;
  name: string;
  pitch: string;
  summary: string;
  githubUrl: string;
  liveUrl: string;
  liveLabel: string;
  extraLinks?: { label: string; url: string }[];
  icon: string;
  screenshots: ProjectShot[];
  proofScreenshots: ProjectShot[];
  problem: string;
  built: string;
  decision?: string;
  howItWorks?: string;
  result?: string;
  evaluation?: { intro: string; groups: EvaluationGroup[] };
  demoSteps: string[];
  stack: string[];
};

export const projects: Project[] = [
  {
    slug: 'refund-guard',
    name: 'Refund Guard',
    pitch:
      'A refund agent reads the shop records. Policy code decides whether to refund, wait for a person, or deny.',
    summary:
      'The claim and refund amount stay outside the model. A small supported claim can refund at once; a large or unclear claim waits for a person.',
    githubUrl: 'https://github.com/ese-erigha/refund-guard',
    liveUrl: 'https://refund-guard-staging-web.ese-erigha.workers.dev',
    liveLabel: 'Live demo',
    extraLinks: [
      { label: 'Scores', url: 'https://refund-guard-staging-web.ese-erigha.workers.dev/evals' },
      { label: 'Compare', url: 'https://refund-guard-staging-web.ese-erigha.workers.dev/compare' },
    ],
    icon: '/images/icons/refund-guard.jpg',
    screenshots: [
      {
        src: '/images/screenshots/refund-guard-orders.png',
        alt: 'Refund Guard sandbox shop showing seven orders and their delivery statuses',
        caption: 'Each visit gets a private sandbox shop with seven orders.',
        width: 1440,
        height: 960,
      },
      {
        src: '/images/screenshots/refund-guard-order.png',
        alt: 'Refund Guard claim form with the mug selected and Lost chosen as the reason',
        caption: 'Choose the item and claim reason. The optional comment does not set the refund amount.',
        width: 1440,
        height: 960,
      },
      {
        src: '/images/screenshots/refund-guard-refund.png',
        alt: 'Refund Guard case showing the lookups and a $42 refund for the lost mug',
        caption: 'A supported low risk claim refunds the amount stored on the order.',
        width: 1440,
        height: 1080,
      },
    ],
    proofScreenshots: [
      {
        src: '/images/screenshots/refund-guard-review.png',
        alt: 'Refund Guard case for a $450 lamp waiting for human review',
        caption: 'A $450 lamp is above the $100 automatic refund limit, so a person must decide.',
        width: 1440,
        height: 1165,
      },
    ],
    problem:
      'Refund claims combine customer text, order items, shipment records, risk, and policy. An agent that controls the refund could misread the claim, choose an unsupported amount, or pay twice.',
    built:
      'Refund Guard runs each dispute as a saved workflow. The model plans lookups and writes a review note; policy code reads the order, shipment, customer risk, and policy to decide the outcome. The refund amount comes from trusted order data. Unclear or over-limit claims wait for a person, and idempotent steps prevent a dispute from issuing two refunds. Visitors use the website, and agents can use the same sandbox through MCP.',
    howItWorks:
      'Each visitor gets a private shop sandbox. The claim is stored before records are read. The workflow checks the order, each claimed shipment, and customer risk, then applies the policy: refund now, wait for review, or deny. A waiting case can be approved or rejected in the same page. Sandboxes expire after 24 hours.',
    evaluation: {
      intro: 'Saved median baseline from five live staging A/A runs across 32 disputes.',
      groups: [
        {
          title: 'Overall · 32 disputes',
          note: 'Combined saved baseline',
          rows: [
            { metric: 'Policy compliance', result: '96.9% · 31/32' },
            { metric: 'Duplicate refunds', result: '0' },
            { metric: 'Schema validity', result: '100% · 32/32' },
            { metric: 'Item match', result: '59.4% · 19/32' },
            { metric: 'Handoff', result: '62.5% · 20/32' },
            { metric: 'Brief grounding', result: '18.2%' },
            { metric: 'Policy extraction', result: '100%' },
          ],
        },
        {
          title: 'Regression · 10 disputes',
          note: 'Pull request gate',
          rows: [
            { metric: 'Policy compliance', result: '100% · 10/10' },
            { metric: 'Duplicate refunds', result: '0' },
            { metric: 'Schema validity', result: '100% · 10/10' },
            { metric: 'Item match', result: '90% · 9/10' },
            { metric: 'Handoff', result: '100% · 10/10' },
            { metric: 'Policy extraction', result: '100%' },
          ],
        },
        {
          title: 'Capability · 22 disputes',
          note: 'Tracks remaining gaps; does not block pull requests',
          rows: [
            { metric: 'Policy compliance', result: '95.5% · 21/22' },
            { metric: 'Duplicate refunds', result: '0' },
            { metric: 'Schema validity', result: '100% · 22/22' },
            { metric: 'Item match', result: '45.5% · 10/22' },
            { metric: 'Handoff', result: '45.5% · 10/22' },
            { metric: 'Policy extraction', result: '100%' },
          ],
        },
      ],
    },
    demoSteps: [
      'Open the live demo and wait for the orders list.',
      'Open the Blue ceramic mug, select it, choose Lost, and send the claim. It refunds $42.00.',
      'Try the Brass lamp. Its $450.00 price is above the $100.00 limit, so the case waits for review.',
      'Open Scores to see the saved 32 dispute evaluation, or Compare to see the policy decision beside an unsafe model decision.',
    ],
    stack: [
      'React',
      'Hono',
      'Cloudflare Workers',
      'Durable Objects',
      'D1',
      'Queues',
      'MCP',
    ],
  },
  {
    slug: 'company-file',
    name: 'Company File',
    pitch:
      'Ask a public company a question. Each answer cites the SEC filing it came from.',
    summary:
      'A public company already filed the numbers and the risk text. Company File answers from those stored files and cites the file, the location, and the quote.',
    githubUrl: 'https://github.com/ese-erigha/company-file',
    liveUrl: 'https://company-file-staging-web.ese-erigha.workers.dev',
    liveLabel: 'Live demo',
    icon: '/images/icons/company-file.svg',
    screenshots: [
      {
        src: '/images/screenshots/company-file-answer.png',
        alt: 'Company File answer for a Microsoft revenue question, with a 10-K citation',
        caption: 'A Microsoft revenue question returns the stored figure and one citation.',
        width: 1280,
        height: 740,
      },
    ],
    proofScreenshots: [
      {
        src: '/images/screenshots/company-file-scores.png',
        alt: 'Company File scores page with the five answer-path counts',
        caption: 'The scores page shows one saved check of 55 Microsoft questions.',
        width: 1280,
        height: 1299,
      },
    ],
    problem:
      'A question about a public company is easy to answer with a fluent guess. The useful answer names the filing, the location, and the quote, and it stops when the stored files do not contain the fact.',
    built:
      'Company File answers from stored SEC filings. A person uses the website. An agent uses MCP. Each answer cites the file, the location, and the quote.',
    decision:
      'A dollar amount comes from the stored table. The model writes one sentence from that result. If the model drops the stored number, the code sentence stays. A question the files cannot answer returns a refuse sentence.',
    howItWorks:
      'The public site sends one company and one question to the API. An out-of-scope cue stops first. Then a semantic router picks one path: a stored dollar fact, an HTML filing search, a PDF annual-report search, a one-name hop, or a refusal. Hybrid search finds filing sections, then a rerank orders them. The model writes one short sentence from the result.',
    result:
      'One saved check on 26 December 2026 asked 55 Microsoft questions. The yearly-form path matched 16 of 16. The printed-report path matched 12 of 12. The refuse path matched 11 of 11. The dollar path matched 11 of 13. The two-section path matched 2 of 3. This check scores Microsoft only.',
    demoSteps: [
      'Open the live demo.',
      'Search Microsoft.',
      'Ask a revenue question or a risk question.',
      'Open the citation.',
    ],
    stack: [
      'React',
      'Hono',
      'Cloudflare Workers',
      'D1',
      'Vectorize',
      'Python ingest',
    ],
  },
  {
    slug: 'repotron',
    name: 'Repotron',
    pitch:
      'Ask a public GitHub repository a hard question. The answer cites the file path and the line numbers.',
    summary:
      'A hard question about a public repository needs the file and the lines, not a summary from memory. Repotron indexes one commit and cites the chunks it used.',
    githubUrl: 'https://github.com/ese-erigha/repotron',
    liveUrl: 'https://repotron-staging-web.ese-erigha.workers.dev',
    liveLabel: 'Live demo',
    icon: '/images/icons/repotron.svg',
    screenshots: [
      {
        src: '/images/screenshots/repotron-answer.png',
        alt: 'Repotron answer for a Flask entry-point question, with citations',
        caption: 'A Flask question about the entry point returns a cited answer.',
        width: 1288,
        height: 1160,
      },
    ],
    proofScreenshots: [
      {
        src: '/images/screenshots/repotron-scores.png',
        alt: 'Repotron scores page with the newest saved run',
        caption: 'The scores page shows the newest saved check.',
        width: 1288,
        height: 1160,
      },
    ],
    problem:
      'A developer who opens an unfamiliar repository needs answers tied to the code. A model that answers from training data can name the wrong file or invent a function.',
    built:
      'Repotron indexes one public GitHub repository at the head of the default branch. A person uses the website. An agent uses MCP. Each answer cites the file path and the line numbers.',
    decision:
      'When no chunk matches, the code does not call the model. It sends "I did not find this in the repository." A citation keeps a number only when the answer text contains it and the number points at a retrieved chunk.',
    howItWorks:
      'A person pastes one public GitHub link. Repotron indexes the head commit. A question runs semantic search and keyword search, then a rerank. The model writes the answer from the retrieved chunks. The answer streams with the sources.',
    result:
      'The newest saved run on 9 December 2026 asked 30 questions about Flask, Hono, and Zod. Recall is 0.8519. The check finds 23 of the 27 labeled ranges. Refusal accuracy is 1.0000. The outside questions return the not-found sentence and cite nothing.',
    demoSteps: [
      'Open the live demo.',
      'Paste the link of a public repository.',
      'Wait until the index is ready.',
      'Ask a question and open a citation.',
    ],
    stack: [
      'React',
      'Cloudflare Workers',
      'D1',
      'Vectorize',
      'R2',
      'Python parse container',
    ],
  },
  {
    slug: 'musetab',
    name: 'MuseTab',
    pitch: 'A Chrome extension that shows the time of day and a short quote.',
    summary:
      'A new tab can show the time, a greeting for the hour, and a short quote, without a busy start page.',
    githubUrl: 'https://github.com/ese-erigha/musetab',
    liveUrl:
      'https://chromewebstore.google.com/detail/musetab/nmkdgpkilphgdaapacldmnlajehjggfa',
    liveLabel: 'Live demo',
    icon: '/images/icons/musetab.png',
    screenshots: [
      {
        src: '/images/screenshots/musetab.jpg',
        alt: 'MuseTab new tab page with the time, a greeting, and a quote',
        caption: 'The new tab page shows the time, a greeting, and a quote.',
        width: 1280,
        height: 672,
      },
    ],
    proofScreenshots: [],
    problem:
      'A new browser tab is often a blank page or a noisy feed. The useful version shows the time and one short line to read.',
    built:
      'MuseTab is a Chrome extension that replaces the new tab page. It shows a real-time clock, a greeting based on the time of day, a quote, and a background image.',
    decision:
      'A new tab shows the time, a greeting for the hour, and one quote. It does not show a feed.',
    howItWorks:
      'Chrome opens the extension new-tab page. The page updates the clock every second, sets the greeting from the hour, picks one quote, and loads a background image.',
    demoSteps: [
      'Open the Chrome Web Store listing.',
      'Add the extension.',
      'Open a new tab and read the time, the greeting, and the quote.',
    ],
    stack: ['React', 'Vite', 'Chrome Extensions'],
  },
  {
    slug: 'movie-finder',
    name: 'MFlix',
    pitch: 'Browse movies, search by title, and open a movie for its details.',
    summary:
      'A movie list is useful when a person can filter by category, search by title, and open one title for its details.',
    githubUrl: 'https://github.com/ese-erigha/movie-finder',
    liveUrl: 'https://movie-finder.ese-erigha.workers.dev/movies',
    liveLabel: 'Live demo',
    icon: '/images/icons/mflix.png',
    screenshots: [
      {
        src: '/images/screenshots/movie-finder-home.jpg',
        alt: 'MFlix home page with the popular movie list',
        caption: 'The home page lists movies and filters them by category.',
        width: 1440,
        height: 1100,
      },
      {
        src: '/images/screenshots/movie-finder-detail.jpg',
        alt: 'MFlix details page with the gallery',
        caption: 'A movie page shows the details and the gallery.',
        width: 1440,
        height: 1100,
      },
    ],
    proofScreenshots: [],
    problem:
      'A person who wants a movie needs a list they can filter, a search, and a details page. The data comes from The Movie Database API.',
    built:
      'MFlix is a React app. A person can filter by category, search by title, and open a movie for details, cast, gallery images, and recommendations.',
    decision:
      'The TMDB key stays on the Worker. The browser never receives it. A key in a VITE_ variable would ship in the browser bundle.',
    howItWorks:
      'The browser loads the React app from Cloudflare Workers Static Assets. A request to /api goes to the Worker. The Worker adds the TMDB token and calls The Movie Database API. Other routes return the app. A refresh on a client route returns index.html.',
    demoSteps: [
      'Open the live demo.',
      'Filter the list by a category.',
      'Search for a movie title.',
      'Open one movie and read the details.',
    ],
    stack: ['React', 'TypeScript', 'Vite', 'Cloudflare Workers', 'TMDB API'],
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
