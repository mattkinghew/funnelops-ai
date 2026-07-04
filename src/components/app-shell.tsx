import Link from "next/link";
import { ReactNode } from "react";

const navigation = [
  { href: "/", label: "Dashboard" },
  { href: "/projects", label: "Projects" },
  { href: "/ai-brief", label: "AI Brief" },
  { href: "/reports", label: "Reports" },
];

type AppShellProps = {
  children: ReactNode;
};

export function AppShell({ children }: AppShellProps) {
  return (
    <div className="min-h-screen bg-[var(--color-canvas)] text-slate-900">
      <div className="mx-auto flex min-h-screen max-w-7xl">
        <aside className="hidden w-72 flex-col border-r border-[var(--color-border)] bg-[var(--color-sidebar)] px-6 py-8 lg:flex">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-amber-700">
              FunnelOps AI
            </p>
            <h1 className="mt-3 text-2xl font-semibold tracking-tight text-slate-900">
              Project Operations
            </h1>
            <p className="mt-3 text-sm leading-6 text-slate-600">
              Align strategy, approvals, and delivery across marketing ops.
            </p>
          </div>

          <nav className="mt-10 flex flex-col gap-2">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-2xl px-4 py-3 text-sm font-medium text-slate-700 transition hover:bg-white hover:text-slate-950"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="mt-auto rounded-3xl bg-white p-5 shadow-sm ring-1 ring-black/5">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">
              Current Focus
            </p>
            <p className="mt-3 text-lg font-semibold text-slate-900">
              Approval velocity
            </p>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Flag blockers early so PMs can move projects without hidden risks.
            </p>
          </div>
        </aside>

        <div className="flex min-h-screen flex-1 flex-col">
          <header className="border-b border-[var(--color-border)] bg-white/90 px-5 py-4 backdrop-blur lg:px-8">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="text-sm font-medium text-slate-500">
                  Marketing Agency Workspace
                </p>
                <h2 className="text-xl font-semibold tracking-tight text-slate-900">
                  FunnelOps Delivery Board
                </h2>
              </div>
              <div className="flex items-center gap-3">
                <div className="rounded-full bg-[var(--color-sidebar)] px-4 py-2 text-sm font-medium text-slate-700">
                  Mock Data Mode
                </div>
                <div className="rounded-full bg-slate-900 px-4 py-2 text-sm font-medium text-white">
                  PM Console
                </div>
              </div>
            </div>
          </header>

          <main className="flex-1 px-5 py-6 lg:px-8 lg:py-8">{children}</main>
        </div>
      </div>
    </div>
  );
}
