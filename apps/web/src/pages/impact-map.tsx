import dynamic from "next/dynamic";
import { AppShell } from "@/components/layout/app-shell";

const HexMap = dynamic(() => import("@/components/map/hex-map"), {
  ssr: false,
  loading: () => <p className="text-sm text-muted">Loading map…</p>,
});

export default function ImpactMapPage() {
  return (
    <AppShell title="Impact Map">
      <div className="h-[calc(100vh-130px)]">
        <HexMap />
      </div>
    </AppShell>
  );
}
