/*
  Every string and all data for Md Akash's portfolio lives here. Change the
  profile, skills, jobs, projects and contact copy in this file; the
  components only lay it out. Sources: Md_Akash_Resume.pdf.
*/

export const SITE = {
  name: 'Md Akash',
  tagline: 'Backend software engineer: PHP Laravel, Go and Rust',
  role: 'Senior Software Engineer',
  email: 'masumrahmanhasan@gmail.com',
  phone: '01537109094',
  phoneHref: 'tel:+8801537109094',
  location: 'Dania, Dhaka, Bangladesh',
  github: 'https://github.com/Masumrahmanhasan',
  githubLabel: 'github.com/Masumrahmanhasan',
  facebook: 'https://www.facebook.com/masumrahman.hasan',
  facebookLabel: 'facebook.com/masumrahman.hasan',
  year: 2026,
}

export const NAV: { label: string; href: string }[] = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Bits', href: '/bits' },
  { label: 'Contact', href: '#contact' },
]

export const HERO = {
  kicker: 'Hi, I’m Akash.',
  titleA: 'I build backends',
  titleB: 'that move money safely.',
  body: 'Senior software engineer in Dhaka, Bangladesh. I build payment gateways, banking backends and SaaS APIs with PHP Laravel, Go and Rust.',
  ctaPrimary: 'Hire me',
  ctaSecondary: 'See my projects',
  aside: 'Open to senior backend roles. Remote or hybrid.',
  stats: [
    { value: '6+', label: 'years in backend' },
    { value: '10', label: 'products shipped' },
    { value: '3', label: 'core languages' },
  ],
  codeTitle: 'payment-gateway / payouts',
  code: [
    ['// Secure, scalable payment flow', 'comment'],
    ['func Payout(ctx context.Context, req Request) error {', 'plain'],
    ['  if err := req.Validate(); err != nil {', 'plain'],
    ['    return err', 'plain'],
    ['  }', 'plain'],
    ['  return ledger.Post(ctx, req)', 'plain'],
    ['}', 'plain'],
  ] as [string, 'comment' | 'plain'][],
  badge: 'Available for work',
}

export const STRIP = ['PHP', 'Laravel', 'Go', 'Rust', 'REST APIs', 'Payment gateways', 'Banking backends', 'SaaS APIs', 'CI/CD', 'Mentoring']

export const ABOUT = {
  kicker: 'About me',
  title: 'Backend first. Boring reliability, modern tools.',
  intro: 'I care about software that a business can depend on. For six years I have built and maintained the back half of payment and banking products, where every request has to be fast, secure and correct.',
  story: [
    'I started in 2020 as a Laravel developer at Soft It Care, building web apps and mentoring junior developers. I then moved into fintech: first as a backend engineer for a NEO Bank app at Happihub, then at Rezzen Tech, and now at BPay (Triple-A), where I build payment gateways and digital payment applications.',
    'Today I work across the full backend stack: PHP Laravel for fast delivery, and Go and Rust for services that need speed and safety. I also work in the frontend when the team needs it: Vue.js, React, Next.js and Livewire.',
    'I want my next role to be a senior backend or lead position in a strong team. I like clean architecture, clear APIs, careful code review and helping other developers grow.',
  ],
  pillars: [
    { title: 'Payments & fintech', body: 'Payment gateways, cross-border remittance, merchant integrations and regulatory compliance.' },
    { title: 'Backend architecture', body: 'API design, data modelling and services that stay stable as the product grows.' },
    { title: 'Team & delivery', body: 'Mentoring junior developers, code review and keeping projects on track from plan to launch.' },
  ],
}

export type SkillGroup = { title: string; note: string; tone: 'yellow' | 'cyan' | 'night'; skills: string[] }
export const SKILLS: SkillGroup[] = [
  { title: 'Backend', note: 'My main focus every day.', tone: 'yellow', skills: ['PHP', 'Laravel', 'Go', 'Rust', 'REST APIs', 'Livewire'] },
  { title: 'Frontend', note: 'When the job needs the whole product.', tone: 'cyan', skills: ['Vue.js', 'React', 'Next.js', 'Svelte', 'JavaScript', 'HTML & CSS', 'FilamentPHP'] },
  { title: 'Delivery', note: 'How the work gets out the door.', tone: 'night', skills: ['CI/CD', 'Git', 'Code review', 'Mentoring', 'Team coordination'] },
]

export type Job = { period: string; role: string; company: string; place: string; points: string[]; tag: string }
export const EXPERIENCE: Job[] = [
  {
    period: 'Jan 2025 – Present',
    role: 'Senior Software Engineer',
    company: 'BPay (Triple-A)',
    place: 'Dhaka · Remote',
    tag: 'Payments',
    points: [
      'Build secure and scalable payment gateways and digital payment applications.',
      'Enable seamless online transactions, merchant integrations and financial services automation.',
    ],
  },
  {
    period: 'Sep 2023 – Sep 2024',
    role: 'Senior Software Engineer',
    company: 'Rezzen Tech',
    place: 'Dhaka · Remote',
    tag: 'SaaS',
    points: ['Maintained the company SaaS product and shipped new features to production.'],
  },
  {
    period: 'Sep 2022 – Aug 2023',
    role: 'Senior Software Engineer',
    company: 'Happihub',
    place: 'Dhaka, Bangladesh',
    tag: 'Banking',
    points: ['Developed the backend application for the NEO Bank app, the company’s main product.'],
  },
  {
    period: '2020 – Sep 2022',
    role: 'Laravel Developer',
    company: 'Soft It Care',
    place: 'Dhaka, Bangladesh',
    tag: 'Web',
    points: [
      'Designed and built robust web applications with the Laravel framework.',
      'Worked with Vue.js and React, and gave instruction and support to junior developers.',
    ],
  },
]

export type Project = { name: string; period: string; tag: string; summary: string; points: string[]; stack: string[] }
export const PROJECTS: Project[] = [
  {
    name: 'Paycell',
    period: 'Present',
    tag: 'Remittance',
    summary: 'Send money abroad fast and secure.',
    points: ['Cross-border remittance service for users in the EU and UK, with transparent pricing, real-time status tracking and regulatory compliance.'],
    stack: ['Payments', 'APIs'],
  },
  {
    name: 'Wafacash',
    period: 'Present',
    tag: 'Fintech',
    summary: 'Digital payment and cross-border remittance platform by Attijariwafa Bank Group.',
    points: ['Proximity-finance services across Morocco and Africa: money transfers, mobile payment accounts, bill payments, currency exchange and prepaid cards.'],
    stack: ['Payments', 'Banking'],
  },
  {
    name: 'Profit Work BD',
    period: 'May – Sep 2023',
    tag: 'SaaS',
    summary: 'Micro job site built on the TALL stack.',
    points: ['Designed the architecture and built the product end to end: a better experience for customers and a better return for business owners.'],
    stack: ['Laravel', 'Livewire', 'Tailwind'],
  },
  {
    name: 'Happi Money',
    period: 'Mar – Jul 2023',
    tag: 'Banking',
    summary: 'Banking, made fast and simple.',
    points: ['Built the APIs, managed deployment of the full application and worked on frontend development.'],
    stack: ['Laravel', 'APIs'],
  },
  {
    name: 'Travela',
    period: 'Dec 2022 – Sep 2023',
    tag: 'Travel',
    summary: 'Online travel agency.',
    points: ['Managed APIs for a hotel booking application, integrated and optimized chat APIs, and kept services stable across releases.'],
    stack: ['APIs', 'Integrations'],
  },
  {
    name: 'Funnelliner',
    period: 'Sep 2022 – Dec 2023',
    tag: 'SaaS',
    summary: 'Website, sales funnel and automation for business.',
    points: ['Built APIs for a SaaS app, advanced frontend hooks and reusable components in Next.js, and an admin panel in Vue.js.'],
    stack: ['Laravel', 'Next.js', 'Vue.js'],
  },
  {
    name: 'XDesk',
    period: 'May – Jun 2024',
    tag: 'Enterprise',
    summary: 'Support ticket management with real-time assistance.',
    points: ['Added key features to an enterprise ticketing product, including a robust permissions system for access control and data security.'],
    stack: ['Laravel', 'RBAC'],
  },
  {
    name: 'Pro KPI',
    period: 'May – Jul 2024',
    tag: 'SaaS',
    summary: 'KPI software to raise production.',
    points: ['Set up a hierarchy to organize bug fixes and created goal-based reports, which made the system more efficient and accurate.'],
    stack: ['Laravel', 'Reporting'],
  },
  {
    name: 'Regal Furniture BD',
    period: 'Feb – Mar 2024',
    tag: 'E-commerce',
    summary: 'A well-known furniture brand in Bangladesh.',
    points: ['Implemented a product variation system and fixed the data layer for each segment.'],
    stack: ['Laravel', 'Vue.js'],
  },
  {
    name: 'Bread & Beyond',
    period: 'Jan – Feb 2019',
    tag: 'E-commerce',
    summary: 'An award-winning bakery brand.',
    points: ['Improved the mobile view and updated the custom cake builder.'],
    stack: ['Laravel', 'Frontend'],
  },
]

export type BitSection = { title: string; paragraphs: string[]; code?: string[] }
export type Bit = {
  id: string
  category: 'Laravel' | 'JavaScript'
  title: string
  readTime: string
  summary: string
  body: string[]
  code: string[]
  sections?: BitSection[]
  takeaway: string
}

export const BITS_COPY = {
  kicker: 'Bits from the bench',
  title: 'Bits: Laravel and JavaScript notes',
  body: 'Short tips from real projects. Each bit is one small change that makes the code faster, cleaner or safer to change.',
  all: 'All bits',
  filterLabel: 'Filter bits by category',
  showing: (shown: number, total: number) => `Showing ${shown} of ${total} bits`,
  readBit: 'Read the bit',
  back: 'All bits',
  tip: 'Tip',
  prev: 'Previous bit',
  next: 'Next bit',
  notFoundTitle: 'That bit is not here.',
  notFoundBody: 'The link may be old or misspelled. Go back to the list to find it.',
  notFoundCta: 'See all bits',
}

export const BITS: Bit[] = [
  {
    id: 'n-plus-one',
    category: 'Laravel',
    title: 'Stop the N+1 query in your loops',
    readTime: '2 min read',
    summary: 'One missing with() can turn one page load into 100 database queries.',
    body: [
      'Eloquent loads a relationship only when you touch it. Inside a loop, that means one query for every row. The page gets slower as the data grows.',
      'Load the relationship up front with with(). Laravel then runs two queries instead of one hundred.',
    ],
    code: [
      '// Slow: one query for every order',
      '$orders = Order::all();',
      '',
      'foreach ($orders as $order) {',
      '    echo $order->customer->name;',
      '}',
      '',
      '// Fast: two queries in total',
      "$orders = Order::with('customer')->get();",
    ],
    takeaway: 'Check the query log on every list page. If the query count grows with the rows, you have an N+1.',
  },
  {
    id: 'form-requests',
    category: 'Laravel',
    title: 'Keep controllers small with Form Requests',
    readTime: '2 min read',
    summary: 'Move validation out of the controller and into its own class.',
    body: [
      'A controller that validates, saves and sends mail does too much. It is hard to read and hard to test.',
      'Put the rules in a Form Request. The controller then gets clean data that is already validated.',
    ],
    code: [
      '// app/Http/Requests/StorePaymentRequest.php',
      'public function rules(): array',
      '{',
      '    return [',
      "        'email'  => ['required', 'email', 'unique:users,email'],",
      "        'amount' => ['required', 'integer', 'min:1'],",
      '    ];',
      '}',
      '',
      '// Controller',
      'public function store(StorePaymentRequest $request)',
      '{',
      '    $data = $request->validated();',
      '    // ...',
      '}',
    ],
    takeaway: 'Use authorize() in the same class. Permission checks then sit next to the rules they guard.',
  },
  {
    id: 'cache-remember',
    category: 'Laravel',
    title: 'Cache the heavy query, not the whole page',
    readTime: '2 min read',
    summary: 'Cache::remember is the fastest way to make a slow dashboard fast.',
    body: [
      'Dashboard totals and reports often run the same query on every page load. The data does not change every second.',
      'Cache the result for a few minutes. Clear the cache when the data changes.',
    ],
    code: [
      "$stats = Cache::remember('orders.stats', now()->addMinutes(5), function () {",
      '    return [',
      "        'paid'    => Order::where('status', 'paid')->sum('total'),",
      "        'pending' => Order::where('status', 'pending')->count(),",
      '    ];',
      '});',
      '',
      '// Clear it when an order is paid',
      "Cache::forget('orders.stats');",
    ],
    takeaway: 'Start with a short time to live. Make it longer when you are sure the data can wait.',
  },
  {
    id: 'optional-chaining',
    category: 'JavaScript',
    title: 'Use optional chaining instead of long && chains',
    readTime: '1 min read',
    summary: 'Read nested data without a crash and without the noise.',
    body: [
      'Deep object paths break when one key is missing. Long && chains are noisy and easy to get wrong.',
      'Optional chaining (?.) stops safely. The nullish operator (??) gives a default value.',
    ],
    code: [
      '// Before',
      'const city = user && user.address && user.address.city',
      "  ? user.address.city",
      "  : 'Unknown';",
      '',
      '// After',
      "const city = user?.address?.city ?? 'Unknown';",
    ],
    takeaway: 'Use ?? for defaults. It only applies to null and undefined, so 0 and an empty string stay intact.',
  },
  {
    id: 'promise-all',
    category: 'JavaScript',
    title: 'Start independent requests at the same time',
    readTime: '1 min read',
    summary: 'Promise.all turns two waits into one.',
    body: [
      'If two API calls do not depend on each other, awaiting them one by one doubles the wait.',
      'Start both, then wait for both with Promise.all.',
    ],
    code: [
      '// Slow: one after the other',
      'const user = await getUser();',
      'const orders = await getOrders();',
      '',
      '// Fast: both start together',
      'const [user, orders] = await Promise.all([',
      '  getUser(),',
      '  getOrders(),',
      ']);',
    ],
    takeaway: 'If one failed call must not stop the rest, use Promise.allSettled instead.',
  },
  {
    id: 'debounce-search',
    category: 'JavaScript',
    title: 'Make search inputs wait with debounce',
    readTime: '2 min read',
    summary: 'Do not send a request on every key press.',
    body: [
      'A search box that calls the API on each key sends ten requests for one word. The server does extra work, and an old answer can overwrite a new one.',
      'Debounce waits for a short pause after typing stops, then runs the search once.',
    ],
    code: [
      'function debounce(fn, wait = 300) {',
      '  let timer;',
      '  return (...args) => {',
      '    clearTimeout(timer);',
      '    timer = setTimeout(() => fn(...args), wait);',
      '  };',
      '}',
      '',
      'const search = debounce((query) => fetchResults(query), 300);',
      "input.addEventListener('input', (e) => search(e.target.value));",
    ],
    takeaway: 'Pair it with AbortController to cancel older requests that are still open.',
  },
  {
    id: 'idempotent-payments',
    category: 'Laravel',
    title: 'Make payment endpoints safe to retry with idempotency keys',
    readTime: '7 min read',
    summary: 'A lost network response can charge a customer twice. An idempotency key stops the second charge.',
    body: [
      'Networks fail in the worst place: after the bank moved the money, before the response reaches the client. The client retries, and a plain POST /payments creates a second charge.',
      'The fix is an idempotency key. The client sends a unique key with each attempt. The server stores the key with the result. A retry with the same key gets the first result back and does no new work.',
    ],
    code: [
      '// Migration: one row per key, unique per merchant',
      "Schema::create('idempotency_keys', function (Blueprint $table) {",
      '    $table->id();',
      "    $table->foreignId('merchant_id')->constrained();",
      "    $table->string('key', 64);",
      "    $table->string('request_hash', 64);",
      "    $table->string('status', 16);          // started | done",
      "    $table->longText('response')->nullable();",
      '    $table->timestamps();',
      '',
      "    $table->unique(['merchant_id', 'key']);",
      '});',
    ],
    sections: [
      {
        title: 'Claim the key before you call the bank',
        paragraphs: [
          'Insert the key before any money moves. The unique index is the lock: if two requests arrive with the same key at the same moment, only one insert succeeds. The other request gets a duplicate-key error and reads the stored result.',
        ],
        code: [
          "$key = $request->header('Idempotency-Key');",
          "abort_if(! $key, 400, 'Idempotency-Key header is required.');",
          '',
          "$hash = hash('sha256', $request->getContent());",
          '',
          'try {',
          '    $record = IdempotencyKey::create([',
          "        'merchant_id'  => $request->user()->merchant_id,",
          "        'key'          => $key,",
          "        'request_hash' => $hash,",
          "        'status'       => 'started',",
          '    ]);',
          '} catch (QueryException $e) {',
          '    // Same key was used before. Replay the first result.',
          '    $record = IdempotencyKey::where(\'merchant_id\', $request->user()->merchant_id)',
          "        ->where('key', $key)",
          '        ->firstOrFail();',
          '',
          '    if ($record->request_hash !== $hash) {',
          "        abort(409, 'This key was used with a different body.');",
          '    }',
          "    abort_if($record->status === 'started', 409, 'Request is still in progress.');",
          '',
          '    return response($record->response, 200)',
          "        ->header('Content-Type', 'application/json');",
          '}',
        ],
      },
      {
        title: 'Save the result before you reply',
        paragraphs: [
          'If the server crashes after the bank call and before the result is saved, the key stays in started forever. Send the same key to the provider so their side is idempotent too, and expire old keys on a schedule.',
          'Reply with the stored status, not a new one. A good test sends the same key twice and checks that the ledger has one charge.',
        ],
        code: [
          "$result = $this->gateway->charge($amount, ['reference' => $key]);",
          '',
          '$record->update([',
          "    'status'   => 'done',",
          "    'response' => json_encode($result),",
          ']);',
          '',
          'return response()->json($result, 201);',
        ],
      },
    ],
    takeaway: 'The unique index on (merchant_id, key) is the real guard. The if statements around it only make the answer nicer.',
  },
  {
    id: 'lock-balances',
    category: 'Laravel',
    title: 'Fix race conditions in balances with transactions and row locks',
    readTime: '6 min read',
    summary: 'Two requests read the same balance and both withdraw. Row locks make them wait in line.',
    body: [
      'The classic bug: read balance, subtract, save. When two requests run at the same time, both read 100, both subtract 80, and both succeed. The account goes below zero.',
      'A transaction alone does not fix this. You also need to lock the row while you change it.',
    ],
    code: [
      '// Broken: a race between read and write',
      '$wallet = Wallet::find($id);',
      '',
      'if ($wallet->balance < $amount) {',
      "    abort(422, 'Not enough funds.');",
      '}',
      '',
      '$wallet->balance -= $amount;',
      '$wallet->save();',
    ],
    sections: [
      {
        title: 'Lock the row, then re-check',
        paragraphs: [
          'Use lockForUpdate() inside DB::transaction(). The second request waits until the first one commits. When it wakes up, it reads the new balance and fails with "Not enough funds." as it should.',
        ],
        code: [
          'DB::transaction(function () use ($id, $amount) {',
          '    $wallet = Wallet::whereKey($id)->lockForUpdate()->firstOrFail();',
          '',
          '    if ($wallet->balance < $amount) {',
          "        throw new DomainException('Not enough funds.');",
          '    }',
          '',
          '    $wallet->balance -= $amount;',
          '    $wallet->save();',
          '',
          '    LedgerEntry::create([',
          "        'wallet_id' => $wallet->id,",
          "        'amount'    => -$amount,",
          "        'balance'   => $wallet->balance,",
          '    ]);',
          '});',
        ],
      },
      {
        title: 'When an atomic update is enough',
        paragraphs: [
          'For a plain counter with no checks, let the database do the math in one statement. It takes the lock on its own, so it is safe and faster.',
        ],
        code: [
          '// One statement: safe under load, no read needed',
          '$updated = Wallet::whereKey($id)',
          "    ->where('balance', '>=', $amount)",
          "    ->decrement('balance', $amount);",
          '',
          'if ($updated === 0) {',
          "    abort(422, 'Not enough funds.');",
          '}',
        ],
      },
      {
        title: 'Keep the tests honest',
        paragraphs: [
          'A test that runs requests one by one never sees the race. Use two database connections or a parallel test to prove the lock works.',
          'Keep transactions short. Never call a bank or send an email while you hold a row lock. Move slow work to a job that runs after the commit.',
        ],
      },
    ],
    takeaway: 'Lock the smallest row you can, for the shortest time you can. Move slow work outside the transaction.',
  },
  {
    id: 'abort-stale-requests',
    category: 'JavaScript',
    title: 'Cancel stale requests with AbortController and useEffect',
    readTime: '6 min read',
    summary: 'Old search answers can overwrite new ones. Cancel the request you no longer need.',
    body: [
      'A search box sends a request on every key press. Answers come back in any order. The "la" request can return after the "laravel" request and show the wrong list.',
      'A flag like latestId hides the problem, but the requests still run and the server still works. AbortController cancels them for real.',
    ],
    code: [
      '// Plain fetch with a signal and a timeout',
      'async function fetchWithTimeout(url, { timeout = 8000, ...options } = {}) {',
      '  const controller = new AbortController();',
      '  const timer = setTimeout(() => controller.abort(), timeout);',
      '',
      '  try {',
      '    return await fetch(url, { ...options, signal: controller.signal });',
      '  } finally {',
      '    clearTimeout(timer);',
      '  }',
      '}',
    ],
    sections: [
      {
        title: 'Abort when the effect cleans up',
        paragraphs: [
          'In React, every effect can run twice. The cleanup function runs before the next run and on unmount. Call controller.abort() there, and the old request stops.',
          'Check err.name === "AbortError". Do not show an error to the user for a cancel that you asked for.',
        ],
        code: [
          'useEffect(() => {',
          '  const controller = new AbortController();',
          '',
          '  async function load() {',
          '    try {',
          '      const res = await fetch(`/api/search?q=${encodeURIComponent(query)}`, {',
          '        signal: controller.signal,',
          '      });',
          '      if (!res.ok) throw new Error(`Search failed: ${res.status}`);',
          '      setResults(await res.json());',
          '    } catch (err) {',
          "      if (err.name !== 'AbortError') setError('Search failed. Try again.');",
          '    }',
          '  }',
          '',
          '  load();',
          '  return () => controller.abort();',
          '}, [query]);',
        ],
      },
      {
        title: 'Debounce is still your friend',
        paragraphs: [
          'Abort stops a request after it starts. Debounce stops the request from starting at all. Use both: debounce for typing, abort for the one request that is already in flight.',
        ],
        code: [
          'const onType = useMemo(',
          '  () => debounce((value) => setQuery(value), 300),',
          '  [],',
          ');',
        ],
      },
      {
        title: 'Cancelling is not only for search',
        paragraphs: [
          'Use the same pattern for page loads, file uploads and payment status polls. Remember that a cancelled client request does not cancel server work. Keep the server endpoints idempotent too.',
        ],
      },
    ],
    takeaway: 'Return the abort from the cleanup. The abort error is not a failure. It means the user moved on.',
  },
  {
    id: 'web-workers',
    category: 'JavaScript',
    title: 'Move heavy work off the main thread with Web Workers',
    readTime: '7 min read',
    summary: 'One long loop freezes clicks, scroll and typing. Move it to a worker so the page stays smooth.',
    body: [
      'The browser paints and answers input on one thread. If a function blocks that thread for 400ms, buttons stop responding and animations jump. More data makes it worse.',
      'A Web Worker runs JavaScript on another thread. You send it a message, and it sends back a result. The main thread stays free.',
    ],
    code: [
      '// workers/heavy.js: runs on its own thread',
      'self.onmessage = (event) => {',
      '  const { rows, threshold } = event.data;',
      '',
      '  let matched = 0;',
      '  for (const row of rows) {',
      '    if (row.score >= threshold) matched += 1;',
      '  }',
      '',
      '  self.postMessage({ matched });',
      '};',
    ],
    sections: [
      {
        title: 'Start the worker the modern way',
        paragraphs: [
          'Vite and most bundlers support new Worker(new URL("./heavy.js", import.meta.url), { type: "module" }). Put it in a small hook and terminate the worker when the component unmounts, or the thread stays alive forever.',
        ],
        code: [
          "import { useEffect, useRef } from 'react';",
          '',
          'export function useHeavyWorker() {',
          '  const workerRef = useRef(null);',
          '',
          '  useEffect(() => {',
          '    const worker = new Worker(',
          "      new URL('../workers/heavy.js', import.meta.url),",
          "      { type: 'module' },",
          '    );',
          '    workerRef.current = worker;',
          '    return () => worker.terminate();',
          '  }, []);',
          '',
          '  return workerRef;',
          '}',
        ],
      },
      {
        title: 'Send small messages and move big buffers',
        paragraphs: [
          'Structured clone copies every message. Sending a 50MB array doubles the memory for a moment. Send only what the worker needs.',
          'For a large buffer, transfer it instead. The main thread gives the memory to the worker without a copy, then cannot read it again.',
        ],
        code: [
          '// Transfer a buffer: zero-copy handover',
          'const buffer = new ArrayBuffer(1024 * 1024);',
          'worker.postMessage({ buffer }, [buffer]);',
          '// buffer is detached on the main thread now',
        ],
      },
      {
        title: 'Keep network calls on the main thread',
        paragraphs: [
          'Workers can call fetch, but they cannot touch the DOM. Keep UI work on the page. Use workers for parsing big JSON, crypto, image work, CSV import and heavy filtering.',
        ],
      },
    ],
    takeaway: 'If work can take longer than 50ms on a big dataset, test it in a worker before the page starts to feel slow.',
  },
]

export const EDUCATION = {
  kicker: 'Education',
  title: 'Where I studied',
  items: [
    { period: '2019 – 2022', title: 'B.Sc. in Computer Science & Engineering', org: 'Dhaka International University', note: 'Dhaka, Bangladesh' },
    { period: '2013 – 2017', title: 'Diploma in Engineering', org: 'Dhaka Polytechnic Institute', note: 'CGPA 3.00 out of 4' },
    { period: '2013', title: 'Secondary School Certificate', org: 'Jatrabari Ideal High School', note: 'GPA 4.81 out of 5' },
  ],
  certTitle: 'Certificate',
  cert: { name: 'Center for Excellence and Career Development (CECD)', note: 'Result 3.75 out of 4' },
}

export const CONTACT = {
  kicker: 'Contact',
  title: 'Let’s talk about your role.',
  body: 'Looking for a senior backend engineer in Laravel, Go or Rust? Send me a message with the role, the team and the problem you want solved. I reply to every message.',
  emailLabel: 'Email',
  phoneLabel: 'Phone',
  locationLabel: 'Based in',
  formTitle: 'Send a message',
  nameLabel: 'Your name',
  yourEmailLabel: 'Your email',
  companyLabel: 'Company (optional)',
  messageLabel: 'Message',
  messageHint: 'Role, team and what you need built.',
  submit: 'Send message',
  errorName: 'Tell me your name.',
  errorEmail: 'Enter an email address like name@example.com.',
  errorMessage: 'Write a short message, at least 10 characters.',
  successTitle: 'Your email app should open now.',
  successBody: 'The message is ready to send to masumrahmanhasan@gmail.com. If nothing opened, email me directly.',
  copyEmail: 'Copy email',
  copied: 'Email copied to clipboard',
  again: 'Write another',
  socialTitle: 'Find me online',
  availability: 'Open to senior backend, lead and remote roles.',
}

export const FOOTER = {
  blurb: 'Backend software engineer building payment gateways, banking backends and SaaS APIs with PHP Laravel, Go and Rust.',
  groups: [
    { title: 'Explore', links: [{ label: 'About', href: '#about' }, { label: 'Skills', href: '#skills' }, { label: 'Experience', href: '#experience' }, { label: 'Projects', href: '#projects' }, { label: 'Bits', href: '/bits' }] },
    { title: 'Contact', links: [{ label: 'Send a message', href: '#contact' }, { label: 'GitHub', href: SITE.github }, { label: 'Facebook', href: SITE.facebook }] },
  ],
  legal: `© ${SITE.year} Md Akash. Built with Laravel thinking and a little Rust.`,
  top: 'Back to top',
}

export const MENU = { open: 'Open menu', close: 'Close menu', label: 'Main' }
