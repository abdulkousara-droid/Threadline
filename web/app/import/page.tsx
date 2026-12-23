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

export default function ImportPage() {
  const [rows, setRows] = useState<Row[]>([]);
  const [error, setError] = useState("");

  function handleFile(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;

    Papa.parse<Row>(file, {
      header: true,
      skipEmptyLines: true,
      complete: (result) => {
        const fields = result.meta.fields ?? [];
        const missing = REQUIRED.filter((column) => !fields.includes(column));

        if (missing.length > 0) {
          setError(`Missing columns: ${missing.join(", ")}`);
          setRows([]);
          return;
        }

        setError("");
        setRows(result.data);
      },
    });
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
