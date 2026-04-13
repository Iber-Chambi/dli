import {
  createRootRoute,
  createRoute,
  createRouter,
  createHashHistory,
  Outlet,
} from '@tanstack/react-router';
import { Header } from '@/components/Layout/Header';
import { ExplorerPage } from '@/pages/Explorer/ExplorerPage';
import { IconDetailPage } from '@/pages/IconDetail/IconDetailPage';

// ── Root layout ─────────────────────────────────────────────────
const rootRoute = createRootRoute({
  component: () => (
    <>
      <div className="bg-orbs" aria-hidden="true" />
      <div className="app-layout">
        <Header />
        <main>
          <Outlet />
        </main>
      </div>
    </>
  ),
});

// ── Routes ───────────────────────────────────────────────────────
const explorerRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: ExplorerPage,
});

const iconDetailRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/icon/$component',
  component: IconDetailPage,
});

// ── Router ───────────────────────────────────────────────────────
const routeTree = rootRoute.addChildren([explorerRoute, iconDetailRoute]);

export const router = createRouter({ routeTree, history: createHashHistory() });

// ── Type registration (TanStack Router type safety) ───────────────
declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}
