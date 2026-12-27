# Personal website brief

This file is the implementation brief for a personal website. Another agent can build the site from this file alone. Do not add features that this file does not name.

## 1. Goal

Build a personal website for Ese Erigha. The site is a hiring demo. A recruiter or a hiring manager opens one link, reads who the person is, and opens each project as a case study.

The site is a personal website. It is not a list of GitHub repository links.

The home page is one long page. Each project is a large card. Each project also has its own inner page.

Host the first version for free. A custom domain is optional and is not part of the first version.

## 2. Reference site

Study this site before you write code:

https://ebenezerdon.com/

Inner pages on that site:

- https://ebenezerdon.com/blog
- https://ebenezerdon.com/blog/tone-is-part-of-the-word

These paths on that site return 404:

- https://ebenezerdon.com/work
- https://ebenezerdon.com/about
- https://ebenezerdon.com/videos

## 3. Learnings from the reference site

The home page is one document. The top navigation jumps to sections on that same page. The section ids are `#work`, `#books`, `#notes`, `#videos`, `#about`, and `#writing`.

The first screen is quiet. It shows the name, a short role line, one large headline, one supporting paragraph, and a portrait. It does not show a grid of small project tiles.

Each work item is a large stacked card. A card shows:

- an icon
- the product name
- a one-line pitch
- a short paragraph that states the problem and the result
- the live domain

The cards sit in one column. They do not sit in a tight three-column grid.

The type is large. The background is warm and light. The navigation is small and gray. The page uses a lot of empty space.

The only real inner pages on the reference site are the writing list and each writing article. A work card on that site leaves the personal site and opens the live product.

Copy the home-page shape, the card size, the type scale, and the calm layout.

Do not copy these parts of the reference site:

- books
- videos
- a long writing list
- donate links
- a work card that only leaves the site

This site has fewer projects. A hiring manager needs the story of each project. A card click must open an inner project page on this site. That inner page can still link to the live demo and to GitHub.

## 4. Person

- Name: Ese Erigha
- GitHub username: `ese-erigha`
- GitHub profile: https://github.com/ese-erigha
- Public GitHub bio: Philomath. All progress takes place outside the comfort zone.

The first version does not invent a job title, a city, or an email address. Leave a contact field empty until the owner supplies it.

- LinkedIn: https://www.linkedin.com/in/ese-erigha/

The first version does not invent a portrait. If no photo file exists, omit the photo block. Do not use a placeholder face.

## 5. Featured projects

Show only these public projects on the home page. Keep this order.

1. Refund Guard
2. Company File
3. Repotron
4. MuseTab
5. Movie Finder

Do not list any other repository. Do not list private repositories.

### 5.1 Refund Guard

- Name: Refund Guard
- Pitch: Handle an order or refund dispute with a bounded agent, checkpoints, and a human approval gate.
- GitHub: https://github.com/ese-erigha/refund-guard
- Live demo: none recorded
- Inner path: `/work/refund-guard`

### 5.2 Company File

- Name: Company File
- Pitch: Ask a public company a question. Each answer cites the SEC filing it came from.
- GitHub: https://github.com/ese-erigha/company-file
- Live demo: https://company-file-staging-web.ese-erigha.workers.dev
- Scores page: https://company-file-staging-web.ese-erigha.workers.dev/scores
- Inner path: `/work/company-file`
- Demo note: Search a ready company such as Microsoft. Do not search Apple or Meta. Those names are not on the ready list.

### 5.3 Repotron

- Name: Repotron
- Pitch: Ask a public GitHub repository a hard question. The answer cites the file path and the line numbers.
- GitHub: https://github.com/ese-erigha/repotron
- Live demo: https://repotron-staging-web.ese-erigha.workers.dev
- Inner path: `/work/repotron`

### 5.4 MuseTab

- Name: MuseTab
- Pitch: A Chrome extension that shows the time of day and a short quote.
- GitHub: https://github.com/ese-erigha/musetab
- Live demo: https://chromewebstore.google.com/detail/musetab/nmkdgpkilphgdaapacldmnlajehjggfa
- Inner path: `/work/musetab`

### 5.5 Movie Finder

- Name: Movie Finder
- Pitch: Browse movies, search by title, and open a movie for its details.
- GitHub: https://github.com/ese-erigha/movie-finder
- Live demo: https://movie-finder.ese-erigha.workers.dev/movies
- Inner path: `/work/movie-finder`

If a live demo URL is missing, hide the live-demo button. Keep the GitHub button.

## 6. Pages and routes

Build these routes.

- `/` home page
- `/work/refund-guard`
- `/work/company-file`
- `/work/repotron`
- `/work/musetab`
- `/work/movie-finder`
- `/about`
- `/writing` only when at least one note exists
- `/writing/<slug>` only when that note exists

The home navigation is:

- Work, which jumps to `#work` on the home page
- Research, which jumps to `#research` on the home page
- About, which jumps to `#about` on the home page
- Writing, which opens `/writing` only when notes exist

On an inner page, Work returns to `/#work`. Research returns to `/#research`. About returns to `/#about`.

Do not create a separate About page. `/about` redirects to `/#about`.

Do not create a `/research` page. The home page holds the five papers. The Google Scholar profile holds the rest.

Do not create `/work` as a separate index page. The home page already holds the work cards.

## 7. Home page layout

```text
+------------------------------------------------------------------+
|  Ese Erigha                   Work   Research   About   Writing       |
+------------------------------------------------------------------+
|                                                                  |
|  SOFTWARE ENGINEER                                               |
|                                                                  |
|  I build software, and I publish                                 |
|  research on AI and security.                                    |
|                                                                  |
|  A short paragraph about the kind of work I do.                  |
|                                                                  |
|                         [ photo, if a file exists ]              |
|                                                                  |
+------------------------------------------------------------------+
|  Work                                                            |
|  Some of my work. Each project started as a problem I wanted     |
|  solved.                                                         |
|                                                                  |
|  +------------------------------------------------------------+  |
|  | [icon]  Refund Guard                                       |  |
|  | Handle an order or refund dispute with a bounded agent,    |  |
|  | checkpoints, and a human approval gate.                    |  |
|  | GitHub   Read the case                                     |  |
|  +------------------------------------------------------------+  |
|                                                                  |
|  +------------------------------------------------------------+  |
|  | [icon]  Company File                                       |  |
|  | Ask a public company a question. Each answer cites         |  |
|  | the SEC filing it came from.                               |  |
|  |                                                            |  |
|  | Semantic router, RAG, stored facts, MCP, eval scores.      |  |
|  | Live demo   GitHub   Read the case                         |  |
|  +------------------------------------------------------------+  |
|                                                                  |
|  +------------------------------------------------------------+  |
|  | [icon]  Repotron                                           |  |
|  | Ask a public GitHub repo a hard question. The answer       |  |
|  | cites the file path and the line numbers.                  |  |
|  | Live demo   GitHub   Read the case                         |  |
|  +------------------------------------------------------------+  |
|                                                                  |
|  +------------------------------------------------------------+  |
|  | [icon]  MuseTab                                            |  |
|  | A Chrome extension that shows the time of day and a quote. |  |
|  | Live demo   GitHub   Read the case                         |  |
|  +------------------------------------------------------------+  |
|                                                                  |
|  +------------------------------------------------------------+  |
|  | [icon]  Movie Finder                                       |  |
|  | Browse movies, search by title, and open a movie for its   |  |
|  | details.                                                   |  |
|  | Live demo   GitHub   Read the case                         |  |
|  +------------------------------------------------------------+  |
|                                                                  |
+------------------------------------------------------------------+
|  Research                                         All papers     |
|  Some of my research articles on AI, security, and software      |
|  systems.                                                        |
|                                                                  |
|  About                                                           |
|  Four short paragraphs. Who I am. What I build.                  |
|  Dummy portrait photo on the right.                              |
+------------------------------------------------------------------+
|  Writing                                                         |
|  Show this block only when at least one note exists.             |
+------------------------------------------------------------------+
|  GitHub   LinkedIn   Google Scholar           © 2026 Ese Erigha |
+------------------------------------------------------------------+
```

The whole card is a link to the inner project page. The Live demo and GitHub actions are separate links. A click on those actions must not open the inner page.

## 8. Project inner page layout

Use this layout for every project. Change only the project facts.

```text
+------------------------------------------------------------------+
|  Ese Erigha                   Work   Research   About   Writing       |
+------------------------------------------------------------------+
|  WORK                                                            |
|                                                                  |
|  Company File                                                    |
|  Ask a public company a question. Each answer cites the filing.  |
|                                                                  |
|  [ Open live demo ]   [ Open GitHub ]                            |
|                                                                  |
|  +------------------------------------------------------------+  |
|  |                                                            |  |
|  |                   screenshot of the app                    |  |
|  |                                                            |  |
|  +------------------------------------------------------------+  |
|                                                                  |
|  The problem                                                     |
|  Why this project exists.                                        |
|                                                                  |
|  What I built                                                    |
|  The main parts of the system.                                   |
|                                                                  |
|  What I would show in a demo                                     |
|  1. First step                                                   |
|  2. Second step                                                  |
|  3. Third step                                                   |
|                                                                  |
|  Stack                                                           |
|  The tools that matter for this project.                         |
|                                                                  |
|  Back to work                                                    |
+------------------------------------------------------------------+
```

If no screenshot file exists, omit the screenshot block. Do not use a gray box with the word screenshot.

Company File demo steps:

1. Open the live demo.
2. Search Microsoft.
3. Ask a revenue question or a risk question.
4. Open the citation.

Company File stack:

- React
- Hono
- Cloudflare Workers
- D1
- Vectorize
- Python ingest

For the other projects, write the problem, the build, the demo steps, and the stack from each repository README. Do not invent a live URL. Do not invent a metric.

## 9. About page layout

```text
+------------------------------------------------------------------+
|  Ese Erigha                   Work   Research   About   Writing       |
+------------------------------------------------------------------+
|  ABOUT                                                           |
|                                                                  |
|  Ese Erigha                                                      |
|                                                                  |
|  Paragraph 1. How I started.                                     |
|  Paragraph 2. The kind of systems I build now.                   |
|  Paragraph 3. What I want a hiring manager to open first.        |
|                                                                  |
|  Selected work                                                   |
|  Refund Guard                                                    |
|  Company File                                                    |
|  Repotron                                                        |
|  MuseTab                                                         |
|  Movie Finder                                                    |
|                                                                  |
|  Contact                                                         |
|  GitHub                                                          |
|  LinkedIn                                                        |
|  Google Scholar                                                  |
+------------------------------------------------------------------+
```

Use these four About paragraphs:

1. I write code because I love to build, and AI is the work that still surprises me.
2. Some of the work I am proudest of started with a problem a person actually has. Repotron was how I learned retrieval-augmented generation: I wanted a developer to ask a hard question about a repository and get an answer they can check. Company File is for anyone who asks a public company a question and wants the answer tied to what the company filed. Refund Guard came from e-commerce work, where settling a dispute took too much human effort. An agent can gather the facts. A person still decides when money is involved.
3. I also write about AI, security, and compliance. I write when a question will not leave me alone. The articles are the long form of that habit, and they keep me honest about the work I put in public.
4. Lately most of my thinking is about how a person and an AI share a real task. The help has to be useful in the work itself, and the person still has to be able to trust it.

Do not invent employers, dates, or school names.

## 10. Writing pages

Skip Writing in the navigation until at least one note exists.

When a note exists, use these two layouts.

Writing list:

```text
+------------------------------------------------------------------+
|  Ese Erigha                   Work   Research   About   Writing       |
+------------------------------------------------------------------+
|  WRITING                                                         |
|                                                                  |
|  Notes on the things I build.                                    |
|                                                                  |
|  --------------------------------------------------------------  |
|  Title of the note                               date            |
|  A short summary of the note.                                    |
|  --------------------------------------------------------------  |
|                                                                  |
|  Back to the front page                                          |
+------------------------------------------------------------------+
```

Writing article:

```text
+------------------------------------------------------------------+
|  Ese Erigha                   Work   Research   About   Writing       |
+------------------------------------------------------------------+
|  WRITING                                                         |
|                                                                  |
|  Title of the note                                               |
|  date                                                            |
|                                                                  |
|  Opening paragraph.                                              |
|                                                                  |
|  A section heading                                               |
|  The body of the note.                                           |
|                                                                  |
|  More writing                                                    |
|  Back to the front page                                          |
+------------------------------------------------------------------+
```

The first version can ship with no writing pages.

## 11. Visual design

Match the reference site in feel. Do not copy its text, portrait, or product names.

- Background: warm off-white, close to `#f6f1e8`
- Text: near-black
- Secondary text: gray
- Headline: large serif
- Body and navigation: clean sans-serif
- Cards: full content width, one column, thin divider between cards
- Icons: small rounded square beside the project name
- Links: underline on hover
- Layout width: a single readable column, not a wide dashboard
- Mobile: the same column, with the navigation wrapping under the name

Do not add a dark theme in the first version. Do not add animation beyond a simple hover state.

## 12. Data

Keep all project facts in one data file. The home cards and the inner project pages both read that file.

Each project record holds:

- `slug`
- `name`
- `pitch`
- `summary`
- `githubUrl`
- `liveUrl` or empty
- `icon`
- `screenshots`
- `proofScreenshots` or an empty list
- `problem`
- `built`
- `demoSteps`
- `stack`

The site name, role line, headline, about paragraphs, and contact links live in one site record.

## 13. Technical choice

Build a static site. Astro is a good fit. A small React app is also fine. Do not add a server, a database, or a login.

Use semantic HTML. Each page has one `h1`. Each project card has a heading with the project name.

The site must work on a phone and on a desktop.

## 14. Repository and deployment

Yes. Create a new public GitHub repository for this website. Do not put the site inside `company-file` or inside any other project repository.

Recommended repository name: `ese-erigha.github.io`

That name makes the free GitHub Pages address:

https://ese-erigha.github.io

GitHub Pages steps:

1. Create the public repository `ese-erigha.github.io`.
2. Push the site to the default branch.
3. In the repository, open Settings, then Pages.
4. Set the source to the branch that holds the built site, or to GitHub Actions if the site has a build step.
5. Wait until https://ese-erigha.github.io loads.

A custom domain is optional. Do not buy a domain for the first version.

Add a GitHub Actions workflow that builds the site and deploys it to GitHub Pages on every push to the default branch.

Do not deploy Company File or any other project from this repository.

## 15. Build order

1. Create the new repository.
2. Add the site record and the project data file.
3. Build the home page with the five large cards.
4. Build the five project pages.
5. Build the about page.
6. Add GitHub Pages deployment.
7. Open the live URL and click every card, every inner page, and every outbound link.

## 16. Done when

- https://ese-erigha.github.io loads the home page.
- The home page shows the five large project cards in the order in this file.
- Each card opens the matching inner project page.
- Company File, Repotron, MuseTab, and Movie Finder show a live-demo link.
- Refund Guard hides the live-demo link.
- `/about` loads.
- Writing stays hidden while no note exists.
- The layout holds on a phone and on a desktop.
- No page lists a project that this file does not name.

## 17. Out of scope

- A custom domain
- A contact form
- A blog, until the owner writes a note
- Books, videos, or a resume download
- Analytics
- A content management system
- Any change to the Company File application
