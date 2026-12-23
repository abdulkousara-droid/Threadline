const MATERIALS = [
  "cotton",
  "polyester",
  "viscose",
  "wool",
  "leather",
  "linen",
  "nylon",
];
const TEXT_COLUMNS = ["supplier", "sourcing_country", "sourcing_region"];

export function validateRows(rows: Record<string, string>[]) {
  const errors: string[] = [];
  const seen = new Set<string>();

  rows.forEach((row, i) => {
    const line = i + 2; // line 1 is the header
    const value = (key: string) => (row[key] ?? "").trim();

    for (const column of TEXT_COLUMNS) {
      if (!value(column)) errors.push(`Line ${line}: ${column} is missing`);
    }
    if (!MATERIALS.includes(value("material"))) {
      errors.push(`Line ${line}: unknown material "${value("material")}"`);
    }
    if (!(Number(value("tonnes")) > 0)) {
      errors.push(`Line ${line}: tonnes must be a number above 0`);
    }
    if (!/^\d{4}$/.test(value("year"))) {
      errors.push(`Line ${line}: year must have 4 digits`);
    }

    const key = JSON.stringify(row);
    if (seen.has(key)) errors.push(`Line ${line}: identical to an earlier row`);
    seen.add(key);
  });

  return errors;
}
