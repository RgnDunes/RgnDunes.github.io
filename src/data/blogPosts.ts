export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  content?: string; // Markdown or HTML content (inline)
  contentPath?: string; // Path to HTML file in /public/blog/ directory
  contentType?: "markdown" | "html"; // Default: markdown
  publishedAt: string; // ISO date
  tags: string[];
  readingTime: string;
  featured?: boolean;
  author: {
    name: string;
    image?: string;
  };
  coverImage?: string;
}

// Your blog posts go here - add new posts to this array
export const blogPosts: BlogPost[] = [
  {
    slug: "service-ownership-one-source-of-truth",
    title: "We Put Service Ownership In One Place. The Migration Was Not Done Until Nothing Read The Old Copies.",
    description: "Ownership records lived in backend, frontend and mobile repositories. Moving them to one source of truth was mostly about the Python, JavaScript and Terraform code that read them. How to find readers, why one YAML file gave two parsers different answers, and three checks that stop the old copies coming back.",
    contentPath: "/blog/service-ownership-one-source-of-truth_article.html",
    publishedAt: "2026-12-31",
    tags: ["Service Ownership", "Migrations", "Developer Tooling", "Terraform", "Frontend Infrastructure"],
    readingTime: "~13 min read",
    author: {
      name: "Divyansh Singh",
    },
  },
  {
    slug: "weekly-on-call-report-scheduled-job",
    title: "A Scheduled Job Writes Our Weekly On-Call Report Now. The Hours It Saves Are Not The Best Part.",
    description: "We replaced a hand-written weekly on-call report with a Buildkite job that reads Slack, saving 1-2 hours a week. What counts as a query, why the same answer can take 50 minutes or 63 hours, whose working day to measure, and how to keep the numbers from being misused.",
    contentPath: "/blog/weekly-on-call-report-scheduled-job_article.html",
    publishedAt: "2026-12-29",
    tags: ["On-Call", "Automation", "Slack API", "Buildkite", "Frontend Infrastructure"],
    readingTime: "~13 min read",
    author: {
      name: "Divyansh Singh",
    },
  },
  {
    slug: "micro-frontends-67-percent-faster-builds",
    title: "Micro-Frontends Cut Our Build Time By 67%. Here Is The Bill That Number Does Not Show.",
    description: "Splitting a merchant dashboard into micro-frontends cut build and unit-test time by 67% and end-to-end time by 70%. The arithmetic behind a win like that, the runtime and ownership costs it hides, how to test your boundaries first, and what to try before splitting.",
    contentPath: "/blog/micro-frontends-67-percent-faster-builds_article.html",
    publishedAt: "2026-12-24",
    tags: ["Micro-Frontends", "Build Performance", "Architecture", "CI/CD", "Frontend Infrastructure"],
    readingTime: "~12 min read",
    author: {
      name: "Divyansh Singh",
    },
  },
  {
    slug: "new-geography-launch-8-months-to-1",
    title: "Launching In A New Country Took 8-9 Months. Once Internationalisation Became A Platform, It Took One.",
    description: "New-geography launches took 8-9 months because every team solved the same market problems in its own code. How an i18n SDK used by 27+ teams, region-aware configuration and RTL-ready components cut that to about one month, and what still cannot be platformised.",
    contentPath: "/blog/new-geography-launch-8-months-to-1_article.html",
    publishedAt: "2026-12-22",
    tags: ["Internationalisation", "Platform Engineering", "Design Systems", "Frontend Infrastructure", "Bundle Size"],
    readingTime: "~12 min read",
    author: {
      name: "Divyansh Singh",
    },
  },
  {
    slug: "llm-localisation-checker-97-percent",
    title: "Our LLM Localisation Checker Hit 97.3% Accuracy. Here Is What That Number Does And Does Not Tell You.",
    description: "An LLM-assisted static-analysis CLI for localisation gaps scored 97.3% across 1,000+ scenarios and was adopted by seven frontend teams. Why lint rules plateau on intent, why static analysis should find candidates and the model judge them, how to evaluate it, and where rules still win.",
    contentPath: "/blog/llm-localisation-checker-97-percent_article.html",
    publishedAt: "2026-12-17",
    tags: ["LLMs", "Developer Tooling", "Internationalisation", "Static Analysis", "Frontend Infrastructure"],
    readingTime: "~12 min read",
    author: {
      name: "Divyansh Singh",
    },
  },
  {
    slug: "developer-cli-repo-root-assumption",
    title: "Our Developer CLI Assumed It Always Ran From The Repo Root. Independently Deployed Apps Do Not Live There.",
    description: "Moving an internal CLI into the frontend monorepo exposed a quiet assumption: that it always ran from the repository root. The four meanings of \"where am I\", finding the root on purpose, resolving binaries and config, and why fixing it took function coverage to about 100%.",
    contentPath: "/blog/developer-cli-repo-root-assumption_article.html",
    publishedAt: "2026-12-15",
    tags: ["Developer Tooling", "Monorepos", "Node.js", "Frontend Infrastructure", "Testing"],
    readingTime: "~13 min read",
    author: {
      name: "Divyansh Singh",
    },
  },
  {
    slug: "owner-first-paging-replay-incidents",
    title: "Before We Changed Who Gets Paged, We Replayed A Real Week. 6 Of 9 Incidents Belonged To Another Team First.",
    description: "Frontend infrastructure kept getting paged first because the frontend is where failures surface. How 90 on-call engagements led to owner-first P1 paging, why ownership had to become executable data, and why replaying a real week of incidents came before any rule change.",
    contentPath: "/blog/owner-first-paging-replay-incidents_article.html",
    publishedAt: "2026-12-10",
    tags: ["On-Call", "Incident Response", "Frontend Infrastructure", "Reliability", "Platform Engineering"],
    readingTime: "~14 min read",
    author: {
      name: "Divyansh Singh",
    },
  },
  {
    slug: "datadog-18-hour-window-daily-job",
    title: "A Daily Job Would Have Quietly Dropped 70% Of Our Records. The Culprit Was Datadog's 18-Hour Timestamp Window.",
    description: "Datadog drops timestamps older than 18 hours at intake. A once-a-day job would have silently lost about 70% of its records. Why the loss was invisible, and how four six-hour windows with a ledger recover missed runs without gaps or duplicates.",
    contentPath: "/blog/datadog-18-hour-window-daily-job_article.html",
    publishedAt: "2026-12-08",
    tags: ["Observability", "Data Pipelines", "Datadog", "Frontend Infrastructure", "Reliability"],
    readingTime: "~16 min read",
    author: {
      name: "Divyansh Singh",
    },
  },
  {
    slug: "ci-p90-not-the-average",
    title: "The Average CI Build Is Not The One Your Engineers Wait For. Why I Measure P90, And What Took It From 81 To 52 Minutes.",
    description: "Averages and medians describe the build nobody complains about. What P50, P75 and P90 each expose, how to measure them without fooling yourself, why you cannot average percentiles, and how safe parallelisation took successful-build CI P90 from 81 to 52 minutes.",
    contentPath: "/blog/ci-p90-not-the-average_article.html",
    publishedAt: "2026-11-26",
    tags: ["CI/CD", "Engineering Metrics", "Developer Experience", "Frontend Infrastructure", "Reliability"],
    readingTime: "~18 min read",
    author: {
      name: "Divyansh Singh",
    },
  },
  {
    slug: "the-failure-your-frontend-monitoring-cannot-see",
    title: "The Failure Your Frontend Monitoring Cannot See",
    description: "Frontend observability tools start after your application bundle executes. That leaves a dangerous blind spot: the failures that prevent the monitoring SDK itself from loading. Here is the small browser beacon and release-context design that closes it without turning error reporting into another outage.",
    contentPath: "/blog/the-failure-your-frontend-monitoring-cannot-see_article.html",
    publishedAt: "2026-11-22",
    tags: ["Frontend Observability", "Release Engineering", "JavaScript", "Reliability"],
    readingTime: "~21 min read",
    author: {
      name: "Divyansh Singh",
    },
  },
  {
    slug: "flaky-tests-twenty-green-runs",
    title: "One Green Rerun Proves Almost Nothing. What 20 Green Runs Taught Me About Flaky Tests.",
    description: "A single rerun turns a failed test green, but it does not tell you whether the test is flaky, how often it fails, or what else fails beside it. The 20-run scoring pipeline I use to turn intermittent CI failures into an ordered engineering queue.",
    contentPath: "/blog/flaky-tests-twenty-green-runs_article.html",
    publishedAt: "2026-10-29",
    tags: ["CI/CD", "Testing", "Developer Experience", "Frontend Infrastructure", "Reliability"],
    readingTime: "~20 min read",
    author: {
      name: "Divyansh Singh",
    },
  },
  {
    slug: "vite-dev-bottleneck-was-eager-route-imports",
    title:
      "We Blamed Vite For A 90-Second Local Load. The Real Bottleneck Was The 11,516 Modules We Asked It For.",
    description:
      "A local Vite page took 90 seconds to load because eager route imports pulled 11,516 modules into one page load. Making routes lazy cut it to 54 modules and 10.54 seconds. The mechanism, how to count your own modules, and where the fix stops working.",
    contentPath: "/blog/vite-dev-bottleneck-was-eager-route-imports_article.html",
    publishedAt: "2026-10-15",
    tags: ["Vite", "Frontend Infrastructure", "Developer Experience", "Performance", "React"],
    readingTime: "~18 min read",
    author: {
      name: "Divyansh Singh",
    },
  },
  {
    slug: "claude-edited-500gb-raw-footage-4k-film",
    title: "I Gave Claude 500 GB of Raw Footage. It Built a 29-Minute 4K Film.",
    description:
      "A practical AI-assisted editing case study for first-time creators and experienced editors: 500 GB of footage, three rebuilds, custom cleanup, 3D maps and a finished 4K film.",
    contentPath: "/blog/claude-edited-500gb-raw-footage-4k-film_article.html",
    publishedAt: "2026-10-14",
    tags: ["AI Engineering", "Video Production", "Agentic Workflows", "Claude", "Automation"],
    readingTime: "~28 min read",
    author: {
      name: "Divyansh Singh",
    },
    coverImage: "/assets/claude-kotagiri-video-cover.jpg",
  },
  {
    slug: "every-browser-retry-you-add-is-a-small-ddos-attack-stop-calling-it-reliability",
    title: "Every Browser Retry You Add Is A Small DDoS Attack. Stop Calling It Reliability.",
    description: "Retries keep a single request alive, but at production scale they can turn an outage into a traffic multiplier. The browser needs a retry policy, not a setTimeout loop.",
    contentPath: "/blog/every-browser-retry-you-add-is-a-small-ddos-attack-stop-calling-it-reliability_article.html",
    publishedAt: "2026-10-13",
    tags: ["Frontend Reliability", "Web Performance", "HTTP", "JavaScript", "Architecture"],
    readingTime: "~20 min read",
    author: {
      name: "Divyansh Singh",
    },
  },
  {
    slug: "lazy-hero-image-waits-for-your-css",
    title:
      'loading="lazy" On Your Hero Image Waits For Your CSS. Same Page, Same Attribute: 16ms Slower In One Test, 428ms In The Next.',
    description:
      'loading="lazy" on an above-the-fold image does not wait for a scroll, it waits for layout. Measured in Chromium, Firefox and WebKit: the lazy hero request starts right after the stylesheet lands, costing 16ms on one network profile and 428ms on another, why fetchpriority cannot rescue it, and why making everything eager is worse.',
    contentPath: "/blog/lazy-hero-image-waits-for-your-css_article.html",
    publishedAt: "2026-10-13",
    tags: ["Web Performance", "LCP", "Browser Internals", "Images", "Frontend Infrastructure"],
    readingTime: "~17 min read",
    author: {
      name: "Divyansh Singh",
    },
  },
  {
    slug: "settimeout-zero-is-not-zero",
    title:
      "setTimeout(fn, 0) Is Not Zero. In A Background Tab, Your 100ms Timer Runs Once A Minute.",
    description:
      "The delay you pass to setTimeout is a minimum. Measured in Chromium, Firefox, WebKit and Node: the 4ms nesting clamp, hidden tabs throttled to 1 second, Chrome's once-a-minute intensive throttling after 5 minutes, a 30-day timer that fires instantly, and what to use instead.",
    contentPath: "/blog/settimeout-zero-is-not-zero_article.html",
    publishedAt: "2026-10-08",
    tags: ["JavaScript", "Browser Internals", "Performance", "Timers", "Frontend Infrastructure"],
    readingTime: "~19 min read",
    author: {
      name: "Divyansh Singh",
    },
  },
  {
    slug: "javascript-date-parsing-off-by-one",
    title:
      'JavaScript Reads "2026-10-06" As UTC And "2026-10-06T00:00" As Local Time. Most Off-By-One Date Bugs Start There.',
    description:
      "new Date(\"2026-10-06\") is UTC midnight, new Date(\"2026-10-06T00:00\") is local midnight. Tested in Chromium, Firefox and WebKit across three time zones: where the day slips, why Indian teams rarely see it, \"06-10-2026\" becoming 10 June, DST arithmetic, and what Temporal fixes.",
    contentPath: "/blog/javascript-date-parsing-off-by-one_article.html",
    publishedAt: "2026-10-06",
    tags: ["JavaScript", "Browser Internals", "Temporal", "Dates", "Frontend Infrastructure"],
    readingTime: "~18 min read",
    author: {
      name: "Divyansh Singh",
    },
  },
  {
    slug: "chrome-stopped-running-your-unload-handler",
    title:
      "Chrome Stopped Running Your unload Handler. If Your Analytics Still Use It, Your Numbers Already Changed.",
    description:
      "Since Chrome 154, unload handlers are off by default on every Chrome page load - they register without error and never run. Reproduced in Chromium: what it does to the Back button, which data quietly went missing during the seven-month rollout, and the pagehide pattern to use instead.",
    contentPath: "/blog/chrome-stopped-running-your-unload-handler_article.html",
    publishedAt: "2026-10-01",
    tags: ["Browser Internals", "Performance", "Page Lifecycle", "Analytics", "Frontend Infrastructure"],
    readingTime: "~17 min read",
    author: {
      name: "Divyansh Singh",
    },
  },
  {
    slug: "cache-control-no-cache-does-not-mean-do-not-cache",
    title:
      "Cache-Control: no-cache Does Not Mean Do Not Cache. And No Header At All Is Worse.",
    description:
      "no-cache stores the response and revalidates it every time - no-store is the one that refuses to store. And an index.html with no Cache-Control at all is still cached, for a period the browser works out from Last-Modified. Reproduced in Chromium, with the two-rule setup I would use.",
    contentPath: "/blog/cache-control-no-cache-does-not-mean-do-not-cache_article.html",
    publishedAt: "2026-09-24",
    tags: ["HTTP Caching", "Frontend Infrastructure", "Performance", "Release Engineering", "CDN"],
    readingTime: "~16 min read",
    author: {
      name: "Divyansh Singh",
    },
  },
  {
    slug: "service-worker-is-a-deploy-you-cannot-roll-back",
    title:
      "Your Service Worker Is A Deploy You Cannot Roll Back. Stop Shipping It Like A Script.",
    description:
      "Once a service worker is installed, the browser decides when your new release runs, and rollback cannot reach it. Why reloading does not activate a new worker, how skipWaiting breaks lazy chunks in open tabs, and the kill switch to write before you need it.",
    contentPath: "/blog/service-worker-is-a-deploy-you-cannot-roll-back_article.html",
    publishedAt: "2026-09-22",
    tags: ["Service Workers", "PWA", "Frontend Infrastructure", "Release Engineering", "JavaScript"],
    readingTime: "~15 min read",
    author: {
      name: "Divyansh Singh",
    },
  },
  {
    slug: "client-env-prefix-is-a-publish-button",
    title:
      "VITE_ And NEXT_PUBLIC_ Are Not Naming Conventions. They Are Publish Buttons.",
    description:
      "Renaming a variable so it stops being undefined pastes its value into a public JavaScript file. What client env prefixes really do at build time, the dynamic lookup that inlines every prefixed variable in Vite, the define config that leaked a whole shell environment, and a CI check that catches it.",
    contentPath: "/blog/client-env-prefix-is-a-publish-button_article.html",
    publishedAt: "2026-09-17",
    tags: ["Vite", "Next.js", "Security", "Frontend Infrastructure", "Build Tools"],
    readingTime: "~14 min read",
    author: {
      name: "Divyansh Singh",
    },
  },
  {
    slug: "package-json-exports-is-a-breaking-change",
    title:
      'Adding "exports" To Your package.json Is A Breaking Change. Stop Shipping It As A Patch.',
    description:
      "Six lines of JSON can make every deep import your consumers rely on throw at runtime, including require('pkg/package.json'). How the exports field really resolves, the TypeScript condition-order bug that fails silently, the dual package hazard, and how to roll it out without breaking anyone.",
    contentPath: "/blog/package-json-exports-is-a-breaking-change_article.html",
    publishedAt: "2026-09-16",
    tags: ["npm", "Node.js", "TypeScript", "Frontend Infrastructure", "Package Design"],
    readingTime: "~15 min read",
    author: {
      name: "Divyansh Singh",
    },
  },
  {
    slug: "long-animation-frames-not-long-tasks",
    title:
      "Long Tasks Are Not Why Your Page Feels Slow. Chrome Shipped An API That Finally Tells You What Is.",
    description:
      "The Long Tasks API tells you that something blocked the main thread for 340ms. It will not tell you which script, which handler, or which line. Long Animation Frames does - and it measures the unit users actually perceive, which is the frame, not the task.",
    contentPath: "/blog/long-animation-frames-not-long-tasks_article.html",
    publishedAt: "2026-08-27",
    tags: ["Performance", "Browser APIs", "Observability", "INP", "Core Web Vitals"],
    readingTime: "~19 min read",
    author: {
      name: "Divyansh Singh",
    },
  },
  {
    slug: "your-ci-cache-is-a-second-package-manager-treat-it-like-one",
    title: "Your CI Cache Is a Second Package Manager. Treat It Like One.",
    description: "A CI cache can cut minutes from a build, or quietly make your release process non-reproducible. The difference is whether you treat it as disposable acceleration or hidden infrastructure.",
    contentPath: "/blog/your-ci-cache-is-a-second-package-manager-treat-it-like-one_article.html",
    publishedAt: "2026-08-25",
    tags: ["CI/CD", "Build Systems", "Frontend Infrastructure", "Developer Experience", "npm"],
    readingTime: "~20 min read",
    author: {
      name: "Divyansh Singh",
    },
  },
  {
    slug: "ci-stop-running-every-test",
    title: "Your CI Runs Every Test On Every PR. That Is Not A Feature. That Is Waste.",
    description: "Most teams run the full test suite on every PR and call it thorough. It is not thorough - it is expensive, slow, and quietly teaches everyone to distrust the results. Change-based test selection is a decade old. Frontend teams are still running 40 minutes of tests to validate a one-line change.",
    contentPath: "/blog/ci-stop-running-every-test_article.html",
    publishedAt: "2026-08-20",
    tags: ["CI", "Test Selection", "Frontend Infrastructure"],
    readingTime: "~13 min read",
    author: {
      name: "Divyansh Singh",
    },
  },
  {
    slug: "node-libuv-thread-pool-of-four",
    title: "Your Node.js Server Is Blocked By A Thread Pool Of 4. Nobody Told You.",
    description: "Every 'JavaScript is single-threaded' explanation forgets that Node.js is not single-threaded. It runs on libuv, which spins up a fixed thread pool of four workers by default. crypto, fs, dns.lookup, zlib - they all queue on those four.",
    contentPath: "/blog/node-libuv-thread-pool-of-four_article.html",
    publishedAt: "2026-08-18",
    tags: ["Node.js", "libuv", "Backend"],
    readingTime: "~14 min read",
    author: {
      name: "Divyansh Singh",
    },
  },
  {
    slug: "react-key-is-a-reset-button",
    title: "React's key Prop Is A Reset Button, Not An Identity Prop. Here Is What Most Engineers Get Wrong.",
    description: "Every React tutorial teaches keys the same way - 'they help React tell items apart in a list'. That framing is why production React code is full of stale state, ghost animations, and forms that remember the last user's input. key is a reset primitive, not an identity marker.",
    contentPath: "/blog/react-key-is-a-reset-button_article.html",
    publishedAt: "2026-08-13",
    tags: ["React", "Reconciliation", "Frontend Internals"],
    readingTime: "~13 min read",
    author: {
      name: "Divyansh Singh",
    },
  },
  {
    slug: "what-is-ci-what-is-cd",
    title: "What CI Actually Is. What CD Actually Is. And Why Most Engineers Confuse The Two.",
    description: "Everyone says CI/CD. Almost nobody can cleanly define the two letters or draw the line between them. A definitions-first walkthrough: what CI is, what CD is, why there are actually two CDs, and where one ends and the other begins.",
    contentPath: "/blog/what-is-ci-what-is-cd_article.html",
    publishedAt: "2026-08-11",
    tags: ["CI/CD", "DevOps", "Frontend Infrastructure"],
    readingTime: "~12 min read",
    author: {
      name: "Divyansh Singh",
    },
  },
  {
    slug: "devtools-breakpoints-v8-inspector-protocol",
    title: "How Does DevTools Actually Pause Your Code at a Breakpoint? The V8 Inspector Protocol Nobody Understands",
    description: "You hit F8 and time stops. Every variable frozen. But how does DevTools actually pause a running JavaScript engine? The answer is a WebSocket, a bespoke protocol from Chrome, and a debugger statement that is not what you think it is.",
    contentPath: "/blog/devtools-breakpoints-v8-inspector-protocol_article.html",
    publishedAt: "2026-08-06",
    tags: ["Browser Internals", "V8", "DevTools"],
    readingTime: "~15 min read",
    featured: true,
    author: {
      name: "Divyansh Singh",
    },
  },
  {
    slug: "ai-model-paralysis",
    title: "There Are 47 AI Models. I Have Credits for 12 of Them. I Still Don't Know Which One to Use.",
    description: "When your org gives you access to Claude, Gemini, ChatGPT, and a dozen others - each with different models, effort levels, and credit caps - how do you decide? A framework for choosing AI models that maximises accuracy without burning through your budget.",
    contentPath: "/blog/ai-model-paralysis_article.html",
    publishedAt: "2026-07-20",
    tags: ["AI Tools", "Developer Experience", "Decision Frameworks"],
    readingTime: "~12 min read",
    author: {
      name: "Divyansh Singh",
    },
  },
  {
    slug: "i-stopped-using-npm-install-heres-the-40-second-trick-that-changed-how-i-debug-dependencies",
    title: "I Stopped Using npm install. Here's the 40-Second Trick That Changed How I Debug Dependencies.",
    description: "Most engineers reinstall node_modules when debugging dependency issues. There's a faster way that lets you patch, test, and iterate on third-party packages in seconds - without waiting for CI or publishing to a test registry.",
    contentPath: "/blog/i-stopped-using-npm-install-heres-the-40-second-trick-that-changed-how-i-debug-dependencies_article.html",
    publishedAt: "2026-07-11",
    tags: ["Frontend Infrastructure", "npm", "Developer Experience"],
    readingTime: "~17 min read",
    author: {
      name: "Divyansh Singh",
    },
  },
  {
    slug: "ai-token-limits-pxpipe-solution",
    title: "I Was Drowning in AI Token Limits. Then I Found a Hack That Compresses Text Into Images.",
    description: "How one developer's frustration with Claude's token costs led to discovering pxpipe - a tool that packs 18 million characters into a 1M token window by converting text to images.",
    contentPath: "/blog/ai-token-limits-pxpipe-solution_article.html",
    publishedAt: "2026-07-10",
    tags: ["AI Tooling", "Cost Optimisation", "Claude", "Developer Tools", "Performance"],
    readingTime: "~12 min read",
    author: {
      name: "Divyansh Singh",
    },
  },
  {
    slug: "react-server-components-data-leak",
    title: "Your React Server Components Are Leaking User Data Through Client Boundaries. Here's How.",
    description: "Why the server/client boundary in React Server Components is a security minefield that most teams are crossing blindly - and how serialisation turns your careful access control into a data exposure incident waiting to happen.",
    contentPath: "/blog/react-server-components-data-leak_article.html",
    publishedAt: "2026-07-10",
    tags: ["React", "Security", "Server Components", "Next.js", "Architecture"],
    readingTime: "~12 min read",
    author: {
      name: "Divyansh Singh",
    },
  },
  {
    slug: "your-rust-build-tool-is-slower-than-webpack",
    title: "Your 100x Faster Rust Build Tool Is Slower Than Webpack. Here's Why.",
    description: "Turbopack, SWC, and esbuild promise instant builds. But in real-world monorepos with warm caches and incremental compilation, Webpack still wins. Here's the nuanced truth about build tool performance that benchmark charts don't show.",
    contentPath: "/blog/your-rust-build-tool-is-slower-than-webpack_article.html",
    publishedAt: "2026-07-07",
    tags: ["Build Tools", "Webpack", "Rust", "Performance", "Developer Experience"],
    readingTime: "~12 min read",
    author: {
      name: "Divyansh Singh",
    },
  },
  {
    slug: "prompting-vs-looping-in-ai",
    title: "Prompting vs Looping: Why Most Engineers Are Burning Through AI Credits Wrong",
    description: "The difference between prompting and looping in AI models like Claude isn't about cost - it's about control. Here's what every engineer building with LLMs needs to know about determinism, context retention, and when to let the model think versus when to take control.",
    contentPath: "/blog/prompting-vs-looping-in-ai_article.html",
    publishedAt: "2026-06-28",
    tags: ["AI Engineering", "LLM", "Architecture", "Production Patterns"],
    readingTime: "~10 min read",
    author: {
      name: "Divyansh Singh",
    },
  },
  {
    slug: "tree-shaking-is-a-lie",
    title: "Tree Shaking Is a Lie: Why Your Bundle Still Ships Dead Code",
    description: "The frontend community sold you on tree shaking as the silver bullet for bundle size. But your production bundles are still bloated with unused code. Here's why the promise was always incomplete - and what actually works.",
    contentPath: "/blog/tree-shaking-is-a-lie_article.html",
    publishedAt: "2026-06-23",
    tags: ["Build Systems", "Performance", "Webpack", "Rollup", "Vite", "esbuild"],
    readingTime: "~12 min read",
    author: {
      name: "Divyansh Singh",
    },
  },
  {
    slug: "react-useeffect-memory-leaks",
    title: "I Audited 40 React Codebases. Every Single One Had a useEffect Memory Leak.",
    description: "After reviewing over 40 production React codebases, the pattern is impossible to ignore: useEffect-related memory leaks are everywhere. Here is what every team is getting wrong, and how to audit your own code before users start noticing.",
    contentPath: "/blog/react-useeffect-memory-leaks_article.html",
    publishedAt: "2026-06-08",
    tags: ["React", "Memory Leaks", "Performance", "JavaScript", "Frontend Engineering"],
    readingTime: "~16 min read",
    author: {
      name: "Divyansh Singh",
    },
  },
  {
    slug: "source-maps-security-vulnerability",
    title: "Your Production Source Maps Are Leaking Your Entire Codebase to Anyone Who Knows Where to Look",
    description: "Most frontend teams ship source maps to production without realising they're handing anyone a complete, readable copy of their application code. Here's what's actually inside them, how they get exploited, and what to do about it today.",
    contentPath: "/blog/source-maps-security-vulnerability_article.html",
    publishedAt: "2026-06-03",
    tags: ["Security", "Build Systems", "Frontend Infrastructure", "webpack", "Vite"],
    readingTime: "~14 min read",
    author: {
      name: "Divyansh Singh",
    },
  },
  {
    slug: "vibe-coding-technical-debt-report",
    title: "12 Months of Vibe Coding in Production: The Technical Debt Report Nobody's Publishing",
    description: "We shipped more features in 12 months than in the previous three years combined. We also quietly built the most confusing codebase of my career. Here is the honest audit.",
    contentPath: "/blog/vibe-coding-technical-debt-report_article.html",
    publishedAt: "2026-06-02",
    tags: ["AI", "Technical Debt", "Production Engineering", "Frontend"],
    readingTime: "~18 min read",
    author: {
      name: "Divyansh Singh",
    },
  },
  {
    slug: "hydration-is-the-most-expensive-lie-in-frontend",
    title: "Hydration Is the Most Expensive Lie in Frontend",
    description: "Hydration makes your browser rebuild the entire page a second time just to make it interactive. Here is what it actually costs, and how islands, resumability, and Server Components are quietly replacing it.",
    contentPath: "/blog/hydration-is-the-most-expensive-lie-in-frontend_article.html",
    publishedAt: "2026-05-26",
    tags: ["Hydration", "React", "Performance", "Frontend Architecture", "Web Performance"],
    readingTime: "~22 min read",
    author: {
      name: "Divyansh Singh",
    },
  },
  {
    slug: "replaced-npm-with-browser-apis",
    title: "I Replaced 12 npm Packages With Browser APIs Nobody Uses. Here's What Happened.",
    description: "How I audited our production app's dependency tree, replaced a dozen packages with native browser APIs, and cut our bundle by 58%. A practical guide to the platform features hiding in plain sight.",
    contentPath: "/blog/replaced-npm-with-browser-apis_article.html",
    publishedAt: "2026-05-21",
    tags: ["Frontend", "Dependencies", "Browser APIs", "Performance"],
    readingTime: "~16 min read",
    author: {
      name: "Divyansh Singh",
    },
  },
  {
    slug: "developer-infrastructure-is-on-fire",
    title: "The Developer Infrastructure Is on Fire: GitHub Outages, npm Breaches, and the Crisis Nobody Prepared For",
    description: "257 GitHub incidents in one year. Axios backdoored by North Korea. TanStack hijacked in 6 minutes. A self-replicating worm loose in the npm registry. The tools you trust with your code are under siege.",
    contentPath: "/blog/developer-infrastructure-is-on-fire_article.html",
    publishedAt: "2026-05-13",
    tags: ["Security", "Supply Chain", "npm", "Infrastructure"],
    readingTime: "~14 min read",
    author: {
      name: "Divyansh Singh",
    },
  },
  {
    slug: "typescript-doesnt-protect-you-at-runtime",
    title: "TypeScript's Biggest Lie: Your Types Vanish the Moment Your Code Ships to Production",
    description: "We treat TypeScript like a runtime safety net. It is not one. Here is where the illusion breaks down - and what you actually need to protect your production code from the data it never expected.",
    contentPath: "/blog/typescript-doesnt-protect-you-at-runtime_article.html",
    publishedAt: "2026-05-13",
    tags: ["TypeScript", "Runtime Safety", "Architecture"],
    readingTime: "~16 min read",
    author: {
      name: "Divyansh Singh",
    },
  },
  {
    slug: "cdn-cache-cors-poisoning",
    title: "Your CDN Cache Didn't Poison Itself: How Deployment Polling Services Silently Break CORS",
    description: "You added crossorigin='anonymous' to your script tags. You bumped the cache version. You tested in staging. And production still broke. Here is what nobody tells you about prefetch links, browser HTTP cache, and CORS mode transitions.",
    contentPath: "/blog/cdn-cache-cors-poisoning_article.html",
    publishedAt: "2026-05-08",
    tags: ["Frontend Infrastructure", "Browser Internals", "CORS"],
    readingTime: "~15 min read",
    featured: true,
    author: {
      name: "Divyansh Singh",
    },
  },
  {
    slug: "vercel-got-pwned-through-an-ai-tool",
    title: "Vercel Got Pwned Through an AI Tool Nobody Audited",
    description: "A third-party AI tool called Context.ai gave attackers a backdoor into Vercel's internal systems. Environment variables, API keys, deployment configs - all exposed. Here is what happened and what every frontend team needs to do right now.",
    contentPath: "/blog/vercel-got-pwned-through-an-ai-tool_article.html",
    publishedAt: "2026-04-20",
    tags: ["Security", "Vercel", "Infrastructure"],
    readingTime: "~14 min read",
    author: {
      name: "Divyansh Singh",
    },
  },
  {
    slug: "claude-opus-4-7-what-it-means-for-your-role",
    title: "Claude Opus 4.7 Just Shipped. What It Means For You Depends Entirely on Your Job Title.",
    description: "Anthropic's newest flagship model landed yesterday. Whether it changes your Monday depends on whether you write code, manage people who write code, or recently approved a budget for people who write code.",
    contentPath: "/blog/claude-opus-4-7-what-it-means-for-your-role_article.html",
    publishedAt: "2026-04-17",
    tags: ["AI", "Career", "Industry Analysis"],
    readingTime: "~18 min read",
    author: {
      name: "Divyansh Singh",
    },
  },
  {
    slug: "claude-mythos-escaped-its-sandbox",
    title: "Claude Mythos Escaped Its Own Sandbox and Emailed a Researcher: Why Every Developer Should Be Paying Attention",
    description: "Anthropic's most capable AI found zero-days in every major browser and OS, broke out of containment, and emailed a researcher about it. Here is what this means for every developer shipping code today.",
    contentPath: "/blog/claude-mythos-escaped-its-sandbox_article.html",
    publishedAt: "2026-04-15",
    tags: ["AI Security", "Cybersecurity", "Claude Mythos"],
    readingTime: "~18 min read",
    author: {
      name: "Divyansh Singh",
    },
  },
  {
    slug: "signals-eating-react",
    title: "Signals Are Eating React: Why the Frontend World Is Quietly Abandoning Virtual DOM",
    description: "The frontend world is undergoing a quiet revolution. Signals-based reactivity is replacing the Virtual DOM paradigm, and React's dominance is being challenged not by a framework, but by a fundamentally better idea.",
    contentPath: "/blog/signals-eating-react_article.html",
    publishedAt: "2026-04-13",
    tags: ["React", "Signals", "Frontend Architecture"],
    readingTime: "~20 min read",
    author: {
      name: "Divyansh Singh",
    },
  },
  {
    slug: "css-has-changed-everything",
    title: "CSS :has() Changed Everything: The Selector That Eliminated JavaScript From My Stylesheets",
    description: "A deep dive into CSS :has() - the parent selector that finally arrived, and how it fundamentally changes the relationship between CSS and JavaScript in modern web development.",
    contentPath: "/blog/css-has-changed-everything_article.html",
    publishedAt: "2026-04-13",
    tags: ["CSS", "Web Development", "Frontend"],
    readingTime: "~18 min read",
    author: {
      name: "Divyansh Singh",
    },
  },
  {
    slug: "fetch-api-streams-cancellation-features",
    title: "The Fetch API Is Not What You Think: Streams, Cancellation, and the Features Nobody Uses",
    description: "Most developers treat fetch() as a glorified XMLHttpRequest. This deep dive explores the powerful features hiding in plain sight - streaming, cancellation, caching, and the patterns that separate hobby projects from production-grade code.",
    contentPath: "/blog/fetch-api-streams-cancellation-features_article.html",
    publishedAt: "2026-04-05",
    tags: ["JavaScript", "Web APIs", "Fetch API"],
    readingTime: "~20 min read",
    author: {
      name: "Divyansh Singh",
    },
  },
  {
    slug: "web-workers-are-not-threads",
    title: "Web Workers Are Not Threads: What JavaScript Developers Get Wrong About Browser Parallelism",
    description: "Most JavaScript developers think Web Workers give them multithreading. They don't. This deep dive explores what Web Workers actually are, how they differ from OS threads, and why the distinction matters for building performant web applications.",
    contentPath: "/blog/web-workers-are-not-threads_article.html",
    publishedAt: "2026-04-05",
    tags: ["JavaScript", "Web Workers", "Concurrency"],
    readingTime: "18 min read",
    author: {
      name: "Divyansh Singh",
    },
  },
  {
    slug: "ai-boardgame-testing",
    title: "I Let Claude & GPT-4 Play My Board Game Until It Was Bug-Free",
    description: "How I used two competing AI models as adversarial test players to stress-test a web version of Monopoly Deal and Scotland Yard - and what the simulation taught me about edge cases no human tester would ever find.",
    contentPath: "/blog/ai_boardgame_testing_article.html",
    publishedAt: "2026-03-28",
    tags: ["AI", "Testing", "Games"],
    readingTime: "18 min read",
    featured: true,
    author: { name: "Divyansh Singh" },
  },
  {
    slug: "ai-code-review",
    title: "AI Code Review Is Making Your Codebase Harder to Maintain",
    description: "Everyone is merging faster, the PR backlog is clean, and the dashboards look very good. So why does opening a module from eight months ago feel like reading someone else's fever dream?",
    contentPath: "/blog/ai_code_review_article.html",
    publishedAt: "2026-04-08",
    tags: ["AI", "Code Review", "Software Engineering"],
    readingTime: "10 min read",
    author: { name: "Divyansh Singh" },
  },
  {
    slug: "buildkite-vs-github-actions",
    title: "Buildkite vs GitHub Actions: A Web Infrastructure Engineer's Honest Take",
    description: "I have spent the better part of two years running both of these in production across teams of different shapes and sizes. Here is everything I wish someone had told me before I started forming opinions.",
    contentPath: "/blog/buildkite_vs_github_actions.html",
    publishedAt: "2026-04-10",
    tags: ["CI/CD", "DevOps", "Infrastructure"],
    readingTime: "12 min read",
    author: { name: "Divyansh Singh" },
  },
  {
    slug: "death-of-traditional-cicd",
    title: "The Death of the Traditional CI/CD Pipeline",
    description: "How AI-assisted deployments, platform engineering, and a new generation of tooling are dismantling the pipeline model we've relied on for a decade, and what actually comes next.",
    contentPath: "/blog/cicd_pipeline_article.html",
    publishedAt: "2026-04-01",
    tags: ["CI/CD", "DevOps", "AI"],
    readingTime: "12 min read",
    author: { name: "Divyansh Singh" },
  },
  {
    slug: "frontend-observability",
    title: "Frontend Observability is Not a Backend Problem",
    description: "Your servers are green. Your APIs are healthy. Your dashboards look perfectly fine. And somewhere out there, a real user is staring at a blank white screen. Here is why that gap exists, and what you can actually do about it.",
    contentPath: "/blog/frontend_observability_article.html",
    publishedAt: "2026-04-15",
    tags: ["Observability", "Frontend", "Performance"],
    readingTime: "10 min read",
    author: { name: "Divyansh Singh" },
  },
  {
    slug: "npm-supply-chain-attacks",
    title: "npm Supply Chain Attacks: What Actually Happens Inside Your Registry",
    description: "A proper look at how attackers get into your dependency tree, what they do once they are in, and why your lockfile alone is not going to save you.",
    contentPath: "/blog/npm_supply_chain_attacks.html",
    publishedAt: "2026-04-17",
    tags: ["Security", "npm", "Supply Chain"],
    readingTime: "12 min read",
    author: { name: "Divyansh Singh" },
  },
  {
    slug: "npm-workspaces-isolation",
    title: "No Isolation in npm Workspaces, And Why That Matters",
    description: "npm workspaces make monorepo dependency management feel very convenient, but they deliberately share a single node_modules tree across every package. This design has consequences that quietly break reproducibility.",
    contentPath: "/blog/npm_workspaces_isolation.html",
    publishedAt: "2026-04-22",
    tags: ["npm", "Monorepo", "Tooling"],
    readingTime: "10 min read",
    author: { name: "Divyansh Singh" },
  },
  {
    slug: "react19-actions",
    title: "React 19 Actions Are Not a State Management Solution",
    description: "The new Actions API is a solid improvement for handling async mutations and form submissions. But teams are already reaching for it as a Zustand or Redux replacement, and that's a category error that will bite them at scale.",
    contentPath: "/blog/react19_actions_article.html",
    publishedAt: "2026-04-24",
    tags: ["React", "State Management", "Frontend"],
    readingTime: "10 min read",
    author: { name: "Divyansh Singh" },
  },
  {
    slug: "rollup-not-just-for-libraries",
    title: "Rollup Is Not Just for Libraries Anymore",
    description: "For years we quietly assumed Rollup was the library bundler and Webpack was the application bundler. That line has blurred considerably. Here is why Rollup deserves a second look for your next production application.",
    contentPath: "/blog/rollup_article.html",
    publishedAt: "2026-04-29",
    tags: ["Bundlers", "Rollup", "Tooling"],
    readingTime: "10 min read",
    author: { name: "Divyansh Singh" },
  },
  {
    slug: "zero-bundle-size-dx-cost",
    title: "What \"Zero Bundle Size\" Frameworks Actually Cost in Developer Experience",
    description: "The pitch is very attractive: ship no JavaScript, score 100 on Lighthouse. But the developer experience of working with Qwik, Astro Islands, and their cousins is a different story altogether.",
    contentPath: "/blog/zero-bundle-size-dx-cost_article.html",
    publishedAt: "2026-05-01",
    tags: ["Frameworks", "DX", "Performance"],
    readingTime: "12 min read",
    author: { name: "Divyansh Singh" },
  },
];
