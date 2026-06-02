/* eslint-disable react-refresh/only-export-components */
import { createRootRoute, Link, Outlet } from '@tanstack/react-router'
import { TanStackRouterDevtools } from '@tanstack/react-router-devtools'

const RootLayout = () => (
  <div className="min-h-screen bg-slate-950 text-slate-100">
    <header className="border-b border-slate-800">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <div>
          <h1 className="text-xl font-bold">tRPC Todo</h1>
          <p className="text-sm text-slate-400">
            TanStack Router + tRPC + MongoDB
          </p>
        </div>

        <nav className="flex gap-3">
          <Link
            to="/"
            className="rounded-lg px-4 py-2 transition hover:bg-slate-800 [&.active]:bg-slate-800 [&.active]:font-semibold"
          >
            Home
          </Link>

          <Link
            to="/todos"
            className="rounded-lg px-4 py-2 transition hover:bg-slate-800 [&.active]:bg-slate-800 [&.active]:font-semibold"
          >
            Todos
          </Link>
        </nav>
      </div>
    </header>

    <main className="mx-auto max-w-6xl px-6 py-8">
      <Outlet />
    </main>

    <TanStackRouterDevtools />
  </div>
)

export const Route = createRootRoute({
  component: RootLayout,
})