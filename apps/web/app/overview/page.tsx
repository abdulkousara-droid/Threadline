"use client";

import { useEffect, useState } from "react";

type Item = { material: string; rows: number; tonnes: number };

const format = (n: number) => Math.round(n).toLocaleString("en-US");

export default function OverviewPage() {
  const [items, setItems] = useState<Item[]>([]);
  const [status, setStatus] = useState("Loading...");

  useEffect(() => {
    fetch("http://localhost:4000/purchases/summary")
      .then((res) => {
        if (!res.ok) throw new Error();
        return res.json();
      })
      .then((data: Item[]) => {
        setItems(data);
        setStatus(data.length ? "" : "No data yet. Import a CSV first.");
      })
      .catch(() => setStatus("Could not reach the API"));
  }, []);

  const total = items.reduce((sum, item) => sum + item.tonnes, 0);

  return (
    <main className="mx-auto max-w-2xl p-8">
      <h1 className="text-2xl font-bold">Overview (demo data)</h1>
      {status && <p className="mt-4">{status}</p>}
      {total > 0 && (
        <p className="mt-4 text-lg">{format(total)} tonnes sourced</p>
      )}

      <ul className="mt-6 space-y-4">
        {items.map((item) => (
          <li key={item.material}>
            <div className="flex justify-between">
              <span className="capitalize">{item.material}</span>
              <span>{format(item.tonnes)} t</span>
            </div>
            <div className="mt-1 h-2 rounded bg-gray-200">
              <div
                className="h-2 rounded bg-emerald-700"
                style={{ width: `${(item.tonnes / total) * 100}%` }}
              />
            </div>
          </li>
        ))}
      </ul>
    </main>
  );
}
