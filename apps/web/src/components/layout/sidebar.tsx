import Link from "next/link";
import { useRouter } from "next/router";
import {
  LayoutDashboard,
  Map,
  GitBranch,
  Factory,
  Shirt,
  FlaskConical,
  Upload,
  BookOpen,
  Settings,
} from "lucide-react";
import { Logo } from "./logo";

const NAV = [
  { href: "/", label: "Overview", icon: LayoutDashboard },
  { href: "/impact-map", label: "Impact Map", icon: Map },
  { href: "/supply-chain", label: "Supply Chain", icon: GitBranch },
  { href: "/suppliers", label: "Suppliers", icon: Factory },
  { href: "/products", label: "Products", icon: Shirt },
  { href: "/scenarios", label: "Scenarios", icon: FlaskConical },
  { href: "/data-upload", label: "Data Upload", icon: Upload },
  { href: "/methodology", label: "Methodology", icon: BookOpen },
];

export function Sidebar() {
  const { pathname } = useRouter();
  return (
    <aside className="flex w-60 shrink-0 flex-col border-r border-line bg-white">
      <div className="p-4">
        <Logo />
      </div>
      <nav className="flex-1 space-y-1 px-3">
        {NAV.map(({ href, label, icon: Icon }) => {
          const active = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              className={`flex items-center gap-3 rounded-md border-l-4 px-3 py-2 text-sm ${
                active
                  ? "border-brand bg-brand/10 font-semibold text-brand"
                  : "border-transparent text-muted hover:bg-page"
              }`}
            >
              <Icon size={18} /> {label}
            </Link>
          );
        })}
      </nav>
      <div className="border-t border-line p-3">
        <Link
          href="/settings"
          className="flex items-center gap-3 px-3 py-2 text-sm text-muted"
        >
          <Settings size={18} /> Settings
        </Link>
        <div className="mt-2 flex items-center gap-2 rounded-md border border-line p-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-brand text-xs font-medium text-white">
            ML
          </div>
          <div className="text-xs leading-tight">
            <div className="font-medium">Maya Lin</div>
            <div className="text-muted">Sustainability Lead</div>
          </div>
        </div>
      </div>
    </aside>
  );
}
