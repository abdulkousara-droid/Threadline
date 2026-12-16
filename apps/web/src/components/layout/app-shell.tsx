import { ReactNode } from "react";
import { Download } from "lucide-react";
import { Sidebar } from "./sidebar";

const select = "rounded-md border border-line bg-white px-2 py-1 text-xs";

export function AppShell({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="flex h-screen">
      <Sidebar />
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex items-center justify-between border-b border-line bg-white px-6 py-3">
          <h1 className="text-2xl font-semibold">{title}</h1>
          <div className="flex items-center gap-2">
            <select className={select} defaultValue="2026">
              <option>2026</option>
              <option>2025</option>
            </select>
            <select className={select}>
              <option>Material: All</option>
            </select>
            <select className={select}>
              <option>Region: All</option>
            </select>
            <button className="flex items-center gap-2 rounded-md bg-brand px-4 py-2 text-sm font-medium text-white">
              <Download size={16} /> Export report
            </button>
          </div>
        </header>
        <main className="flex-1 overflow-auto p-6">{children}</main>
      </div>
    </div>
  );
}
