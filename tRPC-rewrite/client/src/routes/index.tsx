/* eslint-disable react-refresh/only-export-components */
import { Link, createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/')({
  component: Index,
})

function Index() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center text-center">
      <div className="max-w-3xl">
        <div className="mb-4 inline-flex rounded-full border border-slate-700 px-4 py-1 text-sm text-slate-300">
          Learning tRPC from first principles
        </div>

        <h1 className="mb-6 text-5xl font-extrabold tracking-tight">
          Build a Todo App with
          <span className="block bg-linear-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            Type-Safe APIs
          </span>
        </h1>

        <p className="mb-8 text-lg text-slate-400">
          A full-stack application powered by React, TanStack Router,
          MongoDB, and tRPC. No manually written API clients. No duplicated
          types.
        </p>

        <div className="flex justify-center gap-4">
          <Link
            to="/todos"
            className="rounded-xl bg-slate-100 px-6 py-3 font-semibold text-slate-900 transition hover:scale-105"
          >
            Open Todo App
          </Link>

          <a
            href="https://trpc.io"
            target="_blank"
            rel="noreferrer"
            className="rounded-xl border border-slate-700 px-6 py-3 font-semibold transition hover:bg-slate-800"
          >
            Learn tRPC
          </a>
        </div>

        <div className="mt-16 grid gap-4 md:grid-cols-3">
          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
            <h3 className="mb-2 text-lg font-semibold">Type Safety</h3>
            <p className="text-sm text-slate-400">
              End-to-end TypeScript types shared between client and server.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
            <h3 className="mb-2 text-lg font-semibold">tRPC</h3>
            <p className="text-sm text-slate-400">
              Procedures instead of manually maintained REST contracts.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
            <h3 className="mb-2 text-lg font-semibold">MongoDB</h3>
            <p className="text-sm text-slate-400">
              Persistent storage for your Todo application.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}