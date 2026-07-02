function escapeCell(value: unknown): string {
  let str: string;
  if (value === null || value === undefined) {
    str = "";
  } else if (Array.isArray(value)) {
    str = value.join("; ");
  } else if (value instanceof Date) {
    str = value.toISOString();
  } else if (typeof value === "object") {
    str = JSON.stringify(value);
  } else {
    str = String(value);
  }
  return `"${str.replace(/"/g, '""')}"`;
}

/**
 * Build a CSV string from an ordered list of column keys and rows.
 * Every column is always included so exports stay comprehensive.
 */
export function toCsv(columns: string[], rows: Record<string, unknown>[]): string {
  const lines = [
    columns.map(escapeCell).join(","),
    ...rows.map((row) => columns.map((col) => escapeCell(row[col])).join(",")),
  ];
  return lines.join("\n");
}
