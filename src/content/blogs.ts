export type BlogCodeBlock = {
  filename: string;
  language: string;
  snippet: string;
};

export type BlogBlock =
  | { type: "paragraph"; text: string }
  | { type: "list"; items: string[]; ordered?: boolean }
  | { type: "code"; code: BlogCodeBlock };

export type BlogSection = {
  id: string;
  heading: string;
  paragraphs?: string[];
  blocks?: BlogBlock[];
  code?: BlogCodeBlock;
  stats?: { value: string; label: string }[];
};

export type BlogCategory =
  | "Performance"
  | "Frontend"
  | "Backend"
  | "Leadership";

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  category: BlogCategory;
  date: string;
  dateLabel: string;
  readTime: number;
  tags: string[];
  featured?: boolean;
  takeaway: string;
  intro?: string[];
  hashnodeUrl?: string;
  furtherReading?: {
    label: string;
    url: string;
    author: string;
  };
  sections: BlogSection[];
};

export const blogPosts: BlogPost[] = [
  {
    slug: "structuring-react-native-projects",
    title: "Structuring a React Native Codebase That Scales",
    excerpt:
      "A practical folder structure for React Native apps: feature modules, navigation boundaries, a typed API layer and where shared UI actually belongs.",
    category: "Frontend",
    date: "2026-12-14",
    dateLabel: "Dec 14, 2026",
    readTime: 9,
    tags: ["React Native", "Architecture", "TypeScript"],
    takeaway:
      "Organize by feature, keep navigation and data access at the edges, and enforce the boundaries with tooling. Consistency beats the perfect folder name.",
    intro: [
      "Most React Native projects start with the same shape: a screens/ folder, a components/ folder, some hooks in hooks/, and API calls in services/. It is a perfectly fine shape for a three-screen app. Then the app grows. A screen needs a component that only it uses, a hook that only one feature needs, a type that only makes sense for one domain - and suddenly every change touches four unrelated folders. You spend more time navigating the tree than building.",
      "The fix is not a more clever folder name. It is choosing boundaries that stay stable as the app grows, and then enforcing them so they do not decay. Here is the structure I reach for.",
    ],
    hashnodeUrl:
      "https://rahulskumar.hashnode.dev/structuring-a-react-native-codebase-that-scales",
    furtherReading: {
      label: "Best Practices for Structuring Your React Native Projects",
      url: "https://medium.com/@dhidroid/best-practices-for-structuring-your-react-native-projects-1f9552a6c781",
      author: "Dhidroid",
    },
    sections: [
      {
        id: "organize-by-feature",
        heading: "1. Organize by feature, not by file type",
        paragraphs: [
          "The core idea: group code by the domain it serves, not by what kind of file it is.",
        ],
        blocks: [
          {
            type: "paragraph",
            text: "Why this works better than screens/ + components/ at scale:",
          },
          {
            type: "list",
            items: [
              "A change stays local. Adding a field to the expense form touches features/expenses/ only. With type-based folders you edit a screen, two components, a hook and a service file that each live in different places.",
              "Deletion is trivial. Delete features/expenses/ and you are done. With type-based folders you have to hunt down every orphaned piece.",
              "Ownership is obvious. In a team, a feature folder maps naturally to a squad or a code owner. Reviews get easier because the diff usually stays inside one directory.",
              "Onboarding gets faster. A new teammate can read one folder top to bottom and understand a whole slice of the product.",
            ],
          },
          {
            type: "paragraph",
            text: "The important discipline is that a feature is self-contained. It can import from shared/ and services/, but it should not import from another feature. If two features genuinely need the same thing, that thing moves to shared/ or services/ - it does not get imported sideways.",
          },
          {
            type: "paragraph",
            text: "A useful rule of thumb for shared/: nothing enters it \"just in case\". A component or helper lives in the feature that uses it until a second feature needs it. Then it graduates. Premature sharing is how shared/ui/ ends up with forty components, half of which are used once.",
          },
        ],
        code: {
          filename: "src/",
          language: "text",
          snippet: `src/
├── app/
│   ├── navigation/      # stacks, tabs, deep links
│   └── providers/       # theme, query client, auth
├── features/
│   ├── auth/
│   │   ├── screens/
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── api/
│   │   └── types.ts
│   └── expenses/
├── shared/
│   ├── ui/              # dumb, themed components
│   ├── lib/             # formatters, helpers
│   └── types/
└── services/            # http client, storage, analytics`,
        },
      },
      {
        id: "keep-navigation-at-the-edge",
        heading: "2. Keep navigation at the edge",
        blocks: [
          {
            type: "paragraph",
            text: "Navigation is the one place that legitimately knows about every screen, so it should sit at the edge of the app - in app/navigation/ - and nowhere else. Screens should never import other screens. A screen is a leaf; the navigator composes the tree.",
          },
          {
            type: "paragraph",
            text: "This pays off in three ways:",
          },
          {
            type: "paragraph",
            text: "Types stay in one place. Define your route params once and reuse them everywhere:",
          },
          {
            type: "code",
            code: {
              filename: "app/navigation/types.ts",
              language: "typescript",
              snippet: `export type RootStackParamList = {
  Tabs: undefined;
  ExpenseDetails: { expenseId: string };
  NewExpense: { categoryId?: string };
};

declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}`,
            },
          },
          {
            type: "paragraph",
            text: "With the global declaration, navigation.navigate('ExpenseDetails', { expenseId }) is checked everywhere - no as any, no guessing what a route expects.",
          },
          {
            type: "paragraph",
            text: "Deep links and gating are visible. Auth gating, modal groups and deep link config all live at the edge, which makes it obvious what a screen can and cannot reach. If an unauthenticated user should never see ExpenseDetails, the conditional stack in the navigator is the one place that expresses that rule:",
          },
          {
            type: "code",
            code: {
              filename: "app/navigation/RootNavigator.tsx",
              language: "tsx",
              snippet: `export function RootNavigator() {
  const { isAuthenticated } = useAuth();

  return (
    <Stack.Navigator>
      {isAuthenticated ? (
        <Stack.Group>
          <Stack.Screen name="Tabs" component={TabsNavigator} />
          <Stack.Screen name="ExpenseDetails" component={ExpenseDetailsScreen} />
          <Stack.Screen
            name="NewExpense"
            component={NewExpenseScreen}
            options={{ presentation: 'modal' }}
          />
        </Stack.Group>
      ) : (
        <Stack.Screen name="SignIn" component={SignInScreen} />
      )}
    </Stack.Navigator>
  );
}`,
            },
          },
          {
            type: "paragraph",
            text: "Screens stay reusable. Because a screen does not import its siblings, you can move it, test it in isolation, or render it under a different navigator (tabs vs stack) without edits.",
          },
        ],
      },
      {
        id: "put-the-api-behind-hooks",
        heading: "3. Put the API layer behind hooks",
        blocks: [
          {
            type: "paragraph",
            text: "A component should not know whether data comes from REST, GraphQL, a local cache or a mock. The way to guarantee that is to wrap the client in typed functions, then expose those functions through query hooks per feature.",
          },
          {
            type: "paragraph",
            text: "Start with the API module - plain functions, no React:",
          },
          {
            type: "code",
            code: {
              filename: "features/expenses/api/expenses.ts",
              language: "typescript",
              snippet: `import { http } from '@/services/http';
import type { Expense, NewExpense } from '../types';

export async function fetchExpenses(): Promise<Expense[]> {
  const res = await http.get('/expenses');
  return res.data;
}

export async function createExpense(input: NewExpense): Promise<Expense> {
  const res = await http.post('/expenses', input);
  return res.data;
}`,
            },
          },
          {
            type: "paragraph",
            text: "Then the hooks:",
          },
          {
            type: "code",
            code: {
              filename: "features/expenses/hooks/useExpenses.ts",
              language: "typescript",
              snippet: `import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { createExpense, fetchExpenses } from '../api/expenses';

export function useExpenses() {
  return useQuery({ queryKey: ['expenses'], queryFn: fetchExpenses });
}

export function useCreateExpense() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createExpense,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['expenses'] }),
  });
}`,
            },
          },
          {
            type: "paragraph",
            text: "The screen just calls useExpenses() and renders states - it never imports http:",
          },
          {
            type: "code",
            code: {
              filename: "features/expenses/screens/ExpenseListScreen.tsx",
              language: "tsx",
              snippet: `export function ExpenseListScreen() {
  const { data, isLoading, error } = useExpenses();

  if (isLoading) return <Spinner />;
  if (error) return <EmptyState title="Couldn't load expenses" />;
  return <ExpenseList expenses={data ?? []} />;
}`,
            },
          },
          {
            type: "paragraph",
            text: "Why bother with the extra layer instead of calling the API in the component?",
          },
          {
            type: "list",
            items: [
              "One place for auth, retries and error normalization. Attach tokens, map 401 to a sign-out, turn unknown errors into a typed AppError - all in services/http or the feature's API module.",
              "Caching becomes deliberate. Query keys live next to the hooks that own them, so invalidation is predictable.",
              "Backend changes stay contained. If the endpoint moves from REST to GraphQL, the diff is in api/expenses.ts. Screens do not change.",
              "Testing is trivial. Mock the hook, not the network.",
            ],
          },
        ],
      },
      {
        id: "shared-ui-stays-dumb",
        heading: "4. Shared UI stays dumb and small",
        blocks: [
          {
            type: "paragraph",
            text: "Shared components should be predictable: props in, UI out. No data fetching, no navigation, no business rules.",
          },
          {
            type: "code",
            code: {
              filename: "shared/ui/Button.tsx",
              language: "tsx",
              snippet: `type ButtonProps = {
  label: string;
  onPress: () => void;
  variant?: 'primary' | 'ghost';
  disabled?: boolean;
};

export function Button({ label, onPress, variant = 'primary', disabled }: ButtonProps) {
  const theme = useTheme();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled }}
      onPress={onPress}
      disabled={disabled}
      style={[styles.base, variantStyles[theme][variant]]}
    >
      <Text style={styles.label}>{label}</Text>
    </Pressable>
  );
}

// ...styles`,
            },
          },
          {
            type: "paragraph",
            text: "Button, TextField, EmptyState, BottomSheet - small, themed, documented, ideally with a story or a screenshot test each.",
          },
          {
            type: "paragraph",
            text: "It is tempting to put \"just this one check\" inside a shared component: hide the button when the user is not an admin, disable it when the expense is locked, format the amount as currency. Resist it. A shared component with a domain rule becomes a dependency every feature has to understand and work around. Every special case you add there is a condition someone else has to debug.",
          },
          {
            type: "paragraph",
            text: "Instead, keep the domain logic outside and pass the result in:",
          },
          {
            type: "code",
            code: {
              filename: "features/expenses/components/RefundButton.tsx",
              language: "tsx",
              snippet: `export function RefundButton({ expense }: { expense: Expense }) {
  const refund = useRefundExpense();
  return (
    <Button
      label="Refund"
      disabled={!expense.refundable || refund.isPending}
      onPress={() => refund.mutate(expense.id)}
    />
  );
}`,
            },
          },
          {
            type: "paragraph",
            text: "The rule: if a component needs to know what an Expense is, it belongs to the expenses feature, not to shared/ui.",
          },
        ],
      },
      {
        id: "colocate-tests-types-and-fixtures",
        heading: "5. Colocate tests, types and fixtures",
        blocks: [
          {
            type: "paragraph",
            text: "Tests survive longer when they live beside the code they cover. A distant test/ tree sounds tidy, but in practice it drifts: files get renamed, screens change, and nobody updates the mirror image of the source tree. Colocation means the test moves when the code moves.",
          },
          {
            type: "code",
            code: {
              filename: "features/expenses/",
              language: "text",
              snippet: `features/expenses/
├── screens/
│   └── ExpenseListScreen.tsx
├── hooks/
├── api/
├── __tests__/
│   └── ExpenseListScreen.test.tsx
├── __fixtures__/
│   └── expenses.ts
└── types.ts`,
            },
          },
          {
            type: "paragraph",
            text: "A couple of factories beat a wall of inline mocks:",
          },
          {
            type: "code",
            code: {
              filename: "features/expenses/__fixtures__/expenses.ts",
              language: "typescript",
              snippet: `import type { Expense } from '../types';

export function makeExpense(overrides: Partial<Expense> = {}): Expense {
  return {
    id: 'exp_1',
    title: 'Coffee',
    amountCents: 450,
    createdAt: '2026-01-01T00:00:00.000Z',
    ...overrides,
  };
}`,
            },
          },
          {
            type: "paragraph",
            text: "Now every test in the feature can do makeExpense({ refundable: false }) and only cares about the field that matters for that case.",
          },
          {
            type: "paragraph",
            text: "The same ownership rule applies to types: a type belongs to the feature that owns the shape. Only types that genuinely cross features - User, Money, pagination primitives - graduate to shared/types. A common mistake is a global types.ts that slowly becomes a second app: everything imports it, so every change ripples everywhere.",
          },
          {
            type: "paragraph",
            text: "Fixtures and mock servers follow the same logic: keep them next to the tests that use them, not in a central dumping ground.",
          },
        ],
      },
      {
        id: "enforce-the-structure",
        heading: "6. Enforce the structure with tooling",
        blocks: [
          {
            type: "paragraph",
            text: "A folder convention that only lives in a README decays in about a month. The structure has to be enforced by tools or it is just a suggestion.",
          },
          {
            type: "paragraph",
            text: "Step one: path aliases. No ../../../shared/ui/Button chains:",
          },
          {
            type: "code",
            code: {
              filename: "tsconfig.json",
              language: "json",
              snippet: `{
  "compilerOptions": {
    "baseUrl": ".",
    "paths": { "@/*": ["src/*"] }
  }
}`,
            },
          },
          {
            type: "paragraph",
            text: "Metro does not read tsconfig.json, so mirror it in Babel:",
          },
          {
            type: "code",
            code: {
              filename: "babel.config.js",
              language: "javascript",
              snippet: `module.exports = {
  presets: ['module:@react-native/babel-preset'],
  plugins: [
    ['module-resolver', { root: ['./src'], alias: { '@': './src' } }],
  ],
};`,
            },
          },
          {
            type: "paragraph",
            text: "Step two: import boundaries. Path aliases make imports short - which makes it just as short to import a feature's internals from another feature. A lint rule closes that door. With eslint-plugin-boundaries:",
          },
          {
            type: "code",
            code: {
              filename: ".eslintrc.cjs",
              language: "javascript",
              snippet: `module.exports = {
  plugins: ['boundaries'],
  settings: {
    'boundaries/elements': [
      { type: 'app', pattern: 'src/app/*' },
      { type: 'feature', pattern: 'src/features/*', capture: ['feature'] },
      { type: 'shared', pattern: 'src/shared/*' },
      { type: 'service', pattern: 'src/services/*' },
    ],
  },
  rules: {
    'boundaries/element-types': [
      'error',
      {
        default: 'disallow',
        rules: [
          { from: 'app', allow: ['feature', 'shared', 'service'] },
          {
            from: 'feature',
            allow: ['shared', 'service', ['feature', { feature: '\${from.feature}' }]],
          },
          { from: 'shared', allow: [] },
          { from: 'service', allow: [] },
        ],
      },
    ],
  },
};`,
            },
          },
          {
            type: "paragraph",
            text: "Now features/auth importing features/expenses/api fails CI, and shared/ui importing a feature fails too. The dependency graph is enforced, not hoped for.",
          },
          {
            type: "paragraph",
            text: "Step three: write the rule down. A short docs/architecture.md with three answers:",
          },
          {
            type: "list",
            ordered: true,
            items: [
              "What goes in a feature?",
              "What goes in shared/ (and what does not)?",
              "How is a new feature created - steps, or a generator?",
            ],
          },
          {
            type: "paragraph",
            text: "If you have those three answers, a new teammate can add a feature without asking anyone. That is what \"scales\" actually means: the structure is followed by default, by people who were not in the room when it was designed.",
          },
        ],
      },
    ],
  },
  {
    slug: "offloading-heavy-analytics-to-web-workers",
    title: "Offloading Heavy Analytics to Web Workers in React & Next.js",
    excerpt:
      "How I moved large dataset aggregations and CSV parsing off the main UI thread to keep dashboard interactions locked at 60fps without blocking user input.",
    category: "Performance",
    date: "2024-11-18",
    dateLabel: "Nov 18, 2024",
    readTime: 8,
    tags: ["React.js", "Next.js", "Web Workers", "TypeScript"],
    featured: true,
    takeaway:
      "If a computation takes longer than a frame, it does not belong on the main thread. Move it to a worker, keep the message contract typed, and measure the blocking time before and after.",
    sections: [
      {
        id: "why-main-thread-aggregation-breaks-ux",
        heading: "1. Why main-thread aggregation breaks UX",
        paragraphs: [
          "When a React dashboard renders 25,000+ transaction rows and computes rolling 30-day averages on the main thread, JavaScript blocks layout, paint and input events. Even with useMemo, the initial filter or date-range change stalls the browser for 400ms–900ms.",
          "The fix is not a faster reduce. It is moving pure computation into a dedicated Web Worker so the main thread stays free for animations, keyboard navigation and hover states while the numbers are crunched in parallel.",
        ],
      },
      {
        id: "a-typed-promise-bridge-for-react-hooks",
        heading: "2. A typed promise bridge for React hooks",
        paragraphs: [
          "Raw postMessage listeners quickly become hard to trace across components. Instead, wrap the worker in a lightweight request-id map so every call returns a typed Promise that a hook can await like any other async function.",
          "The worker side stays deliberately dumb: receive a request, aggregate, reply with the same id. All orchestration lives in the bridge, which means the component never touches postMessage directly.",
        ],
        code: {
          filename: "workers/analytics.worker.ts",
          language: "typescript",
          snippet: `self.onmessage = (event: MessageEvent<WorkerRequest>) => {
  const { id, rows, rangeDays } = event.data;
  const grouped = aggregateByDay(rows, rangeDays);
  self.postMessage({ id, result: grouped });
};`,
        },
      },
      {
        id: "measured-impact-in-production",
        heading: "3. Measured impact in production",
        paragraphs: [
          "Combining Web Workers with query-cache hydration dropped main-thread blocking time from 680ms to under 12ms on mid-tier Android devices, keeping chart transitions completely fluid.",
        ],
        stats: [
          { value: "< 12ms", label: "Main thread block" },
          { value: "60 fps", label: "Scroll & drawers" },
          { value: "25k+", label: "Rows parsed" },
        ],
      },
    ],
  },
  {
    slug: "designing-resilient-auth-guards",
    title: "Designing Resilient Auth Guards Across Next.js & Laravel",
    excerpt:
      "Bridging Next.js App Router middleware with Laravel Sanctum tokens and role-based access control without leaking session state.",
    category: "Backend",
    date: "2024-09-12",
    dateLabel: "Sep 12, 2024",
    readTime: 6,
    tags: ["Laravel", "Next.js", "RBAC"],
    takeaway:
      "Middleware is a gate, not a source of truth. Decide authorization once, enforce it where the data lives, and let every other layer assume the decision already happened.",
    sections: [
      {
        id: "where-auth-actually-leaks",
        heading: "1. Where auth actually leaks",
        paragraphs: [
          "Most auth bugs are not broken login flows. They are places where two layers disagree: middleware thinks the user is an admin, the API thinks they are a member, and the UI renders a mix of both.",
          "Keeping a single source of truth for roles is less glamorous than a new guard utility, but it removes an entire class of bugs before they exist.",
        ],
      },
      {
        id: "middleware-as-a-gate",
        heading: "2. Middleware as a gate, not a source of truth",
        paragraphs: [
          "Next.js middleware is excellent at redirecting unauthenticated traffic and cheap at rejecting obviously wrong roles. It should not be the only place a permission is checked, because middleware runs on the edge while the data lives in the database.",
          "Laravel policies and Sanctum token scopes enforce the real decision next to the data, and the frontend treats middleware as a UX optimization rather than a security boundary.",
        ],
      },
      {
        id: "rbac-that-survives-refactors",
        heading: "3. RBAC that survives refactors",
        paragraphs: [
          "Centralize role definitions in one typed module shared by both ends of the stack. When a role changes, the compiler points at every affected branch instead of a reviewer noticing it three months later.",
        ],
      },
    ],
  },
  {
    slug: "offline-first-pwas-with-supabase",
    title: "Offline-First PWAs with Supabase & IndexedDB",
    excerpt:
      "Lessons from building SpendLux: handling optimistic expense mutations, conflict resolution and background sync on spotty networks.",
    category: "Frontend",
    date: "2024-07-08",
    dateLabel: "Jul 8, 2024",
    readTime: 7,
    tags: ["PWA", "Supabase", "IndexedDB"],
    takeaway:
      "Offline-first is a data design problem, not a service worker checkbox. Decide what wins conflicts before you write the queue, and make the UI honest about what is still pending.",
    sections: [
      {
        id: "optimistic-mutations-with-a-queue",
        heading: "1. Optimistic mutations with a queue",
        paragraphs: [
          "Every expense logged offline is written to IndexedDB with a client-generated id and a pending flag. The UI renders immediately from the local store, and a replay worker flushes the queue when connectivity returns.",
          "The pending flag is the important part: users can see what has not synced yet, which is far better than a silent lie followed by a disappeared transaction.",
        ],
      },
      {
        id: "conflict-resolution-users-understand",
        heading: "2. Conflict resolution users understand",
        paragraphs: [
          "Last-write-wins is easy to implement and confusing to live with. For expenses, the safest default is append-only: two devices adding transactions should merge, not overwrite each other.",
          "Edits are the rare case, so they carry a version number. If the server has a newer version, the client surfaces a small diff instead of discarding work.",
        ],
      },
      {
        id: "background-sync-on-spotty-networks",
        heading: "3. Background sync on spotty networks",
        paragraphs: [
          "Flaky networks fail in the middle of requests, not before them. Idempotent writes with client-generated ids make retries safe, and exponential backoff keeps a train tunnel from burning battery.",
        ],
      },
    ],
  },
  {
    slug: "60fps-transitions-with-framer-motion",
    title: "60fps UI Transitions with Framer Motion Without Layout Thrash",
    excerpt:
      "Why GPU-composited transforms and opacity beat height animations, plus practical reduced-motion patterns for production apps.",
    category: "Frontend",
    date: "2024-04-16",
    dateLabel: "Apr 16, 2024",
    readTime: 5,
    tags: ["React.js", "Framer Motion"],
    takeaway:
      "Animate transform and opacity by default. If you must animate layout, do it rarely, measure with the performance panel, and always ship a reduced-motion alternative.",
    sections: [
      {
        id: "why-height-animations-jank",
        heading: "1. Why height animations jank",
        paragraphs: [
          "Animating height forces layout on every frame, and layout is the expensive part of the pipeline. Transform and opacity can be composited on the GPU, so they usually stay at 60fps even on modest hardware.",
          "When a design calls for an expanding panel, animate a transform on a wrapper or use Framer Motion's layout prop on a small subtree rather than a long list.",
        ],
      },
      {
        id: "gpu-composited-properties",
        heading: "2. GPU-composited properties in practice",
        paragraphs: [
          "Keep animated elements on their own layer with will-change applied sparingly, and remove it after the animation. Permanent layers are a memory cost that shows up as jank elsewhere.",
          "Staggering children with a short delay reads as intentional motion, while long durations hide latency that does not exist.",
        ],
      },
      {
        id: "reduced-motion-is-part-of-the-feature",
        heading: "3. Reduced motion is part of the feature",
        paragraphs: [
          "prefers-reduced-motion is not an edge case. Collapse entrance animations to opacity changes, disable parallax, and make sure nothing depends on an animation completing to become usable.",
        ],
      },
    ],
  },
  {
    slug: "code-review-checklists-for-junior-developers",
    title: "Code Review Checklists That Help Junior Developers Grow",
    excerpt:
      "How mentoring 5+ engineers shaped a review culture focused on architecture, edge cases and clear intent over nitpicks.",
    category: "Leadership",
    date: "2024-01-22",
    dateLabel: "Jan 22, 2024",
    readTime: 5,
    tags: ["Mentoring", "Code Review"],
    takeaway:
      "A good review teaches a way of thinking. Lead with intent and architecture, ask questions instead of issuing commands, and let formatting be handled by tools.",
    sections: [
      {
        id: "review-for-intent-not-style",
        heading: "1. Review for intent, not style",
        paragraphs: [
          "If a reviewer's first comment is about spacing, the author learns that reviews are about policing details. Automate formatting and spend the human attention on naming, boundaries and failure modes.",
          "Starting with a question about the problem being solved often reveals that the code is correct but the requirement was misunderstood.",
        ],
      },
      {
        id: "checklists-that-grow-juniors",
        heading: "2. Checklists that grow juniors",
        paragraphs: [
          "A short, stable checklist works better than an exhaustive one: does it handle empty and error states, is the boundary in the right place, is there a test that would fail if the behavior regressed?",
          "Repeating the same checklist across reviews turns it into a habit the junior carries to their next task.",
        ],
      },
      {
        id: "architecture-and-edge-cases",
        heading: "3. Architecture and edge cases over nitpicks",
        paragraphs: [
          "The highest-value review comments are about where logic lives and what happens when the network fails. Those comments age well; style comments age in minutes.",
        ],
      },
    ],
  },
];

export const blogCategories = [
  "All",
  "Frontend",
  "Backend",
  "Performance",
  "Leadership",
] as const;

export const getPost = (slug: string) =>
  blogPosts.find((post) => post.slug === slug);

export const featuredPost = blogPosts.find((post) => post.featured) ?? blogPosts[0];

export const totalReadTime = blogPosts.reduce(
  (total, post) => total + post.readTime,
  0,
);
