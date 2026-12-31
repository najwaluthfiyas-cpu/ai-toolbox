---
name: data-and-documents
description: Process spreadsheets, CSV, reports, documents or PDF with deterministic validation and useful handoff.
---

# Data And Documents

## Workflow
1. Inspect only necessary files and confirm units/timezone/currency, schema and business meaning. Preserve originals.
2. Use structured parsing and type checks; identify duplicates, missing rows, blanks, invalid data and totals. Do not guess missing values or silently drop errors.
3. Generate reproducible outputs with source references, clear labels, formulas or calculations, and reconciliation. Use accessible tables and printable page layout when relevant.
4. Check representative edge cases, recompute totals and open/export outputs if possible. Label synthetic examples.
5. Return the result plus concise usage instructions; distinguish limitations and unverified features.
## References
duckdb/duckdb, pandas-dev/pandas, python-openxml/python-docx, py-pdf/pypdf (libraries on demand; evaluate compatibility and licenses).
