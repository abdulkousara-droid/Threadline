"use client";

import { useState, type ChangeEvent } from "react";
import Papa from "papaparse";
import { validateRows } from "@/lib/validate";

type Row = Record<string, string>;

const REQUIRED = [
  "supplier",
  "material",
  "sourcing_country",
  "sourcing_region",
  "tonnes",
  "year",
];
const API = "http://localhost:4000";

export default function ImportPage() {
  const [rows, setRows] = useState<Row[]>([]);
  const [error, setError] = useState("");
  const [status, setStatus] = useState("");
  const [saving, setSaving] = useState(false);

  function handleFile(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    setStatus("");

    Papa.parse<Row>(file, {
      header: true,
      skipEmptyLines: true,
      complete: (result) => {
        const fields = result.meta.fields ?? [];
        const missing = REQUIRED.filter((column) => !fields.includes(column));
        setError(
          missing.length ? `Missing columns: ${missing.join(", ")}` : "",
        );
        setRows(missing.length ? [] : result.data);
      },
    });
  }

  async function save() {
    setSaving(true);
    setStatus("Saving...");
    try {
      const res = await fetch(`${API}/purchases`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ rows }),
      });
      const data = await res.json();
      setStatus(res.ok ? `Saved ${data.saved} rows` : data.message);
    } catch {
      setStatus("Could not reach the API");
    } finally {
      setSaving(false);
    }
  }

  const rowErrors = validateRows(rows);

  return (
    <main className="p-8">
      <h1 className="mb-4 text-2xl font-bold">Import purchases (demo)</h1>
      <input
        type="file"
        accept=".csv"
        onChange={handleFile}
        className="file:mr-3 file:cursor-pointer file:rounded file:border file:px-3 file:py-1"
      />

      {error && (
        <p role="alert" className="my-4 text-red-600">
          {error}
        </p>
      )}
      <p className="my-4">{rows.length} rows</p>

      {rowErrors.length > 0 && (
        <div className="mb-4 text-red-600">
          <p className="font-medium">{rowErrors.length} problems found</p>
          <ul>
            {rowErrors.slice(0, 20).map((message) => (
              <li key={message}>{message}</li>
            ))}
          </ul>
        </div>
      )}

      <button
        onClick={save}
        disabled={saving || rows.length === 0 || rowErrors.length > 0}
        className="mb-4 cursor-pointer rounded border px-4 py-2 disabled:cursor-default disabled:opacity-40"
      >
        Save to database
      </button>
      <p className="mb-4">{status}</p>

      <table className="w-full text-left text-sm">
        <thead>
          <tr>
            {REQUIRED.map((column) => (
              <th key={column} className="border-b p-2">
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.slice(0, 100).map((row, i) => (
            <tr key={i}>
              {REQUIRED.map((column) => (
                <td key={column} className="border-b p-2">
                  {row[column]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </main>
  );
}
