// Splits CSV text into rows of cells (spec 139c). Pure. Quoted cells may hold commas, quotes ("")
// and line breaks; lines may end in CRLF or LF; a byte order mark at the start is dropped. Each
// row keeps the line of the file it starts on, so a problem can be named by its line.

export interface CsvRow {
  /** The line of the file this row starts on, counting from 1. */
  readonly line: number;
  readonly cells: readonly string[];
}

export function splitCsv(text: string): CsvRow[] {
  const source = text.replace(/^\uFEFF/, '');
  const rows: CsvRow[] = [];
  let cells: string[] = [];
  let cell = '';
  let quoted = false;
  let line = 1;
  let rowLine = 1;
  const endRow = () => {
    cells.push(cell);
    // A row with nothing in it at all is a blank line, not a row.
    if (cells.some((c) => c.trim() !== '')) rows.push({ line: rowLine, cells });
    cells = [];
    cell = '';
  };
  for (let i = 0; i < source.length; i += 1) {
    const ch = source.charAt(i);
    if (quoted) {
      if (ch === '"') {
        if (source.charAt(i + 1) === '"') {
          cell += '"';
          i += 1;
        } else quoted = false;
      } else {
        if (ch === '\n') line += 1;
        cell += ch;
      }
    } else if (ch === '"' && cell.trim() === '') {
      cell = '';
      quoted = true;
    } else if (ch === ',') {
      cells.push(cell);
      cell = '';
    } else if (ch === '\n' || ch === '\r') {
      if (ch === '\r' && source.charAt(i + 1) === '\n') i += 1;
      endRow();
      line += 1;
      rowLine = line;
    } else {
      cell += ch;
    }
  }
  if (cell !== '' || cells.length > 0) endRow();
  return rows;
}

/** Whether text reads as a table: several rows, most with the same number of cells, 3 or more. */
export function looksLikeCsv(text: string): boolean {
  const rows = splitCsv(text.slice(0, 20_000)).slice(0, 20);
  if (rows.length < 2) return false;
  const counts = rows.map((r) => r.cells.length);
  const common =
    counts.sort(
      (a, b) => counts.filter((c) => c === b).length - counts.filter((c) => c === a).length,
    )[0] ?? 0;
  return common >= 3 && rows.filter((r) => r.cells.length === common).length >= rows.length * 0.6;
}
