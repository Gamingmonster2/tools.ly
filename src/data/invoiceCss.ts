/**
 * Invoice generator styles.
 *
 * Kept in a module rather than a page <style> block for one reason: the exact same CSS
 * is reused when the invoice is printed or downloaded as a standalone HTML file. The
 * preview on the page therefore cannot drift from the document the visitor takes away.
 *
 * Every selector is namespaced with `inv-` so the global block is safe on any page.
 */
export const INVOICE_CSS = `
.inv-app {
  display: grid;
  gap: 1.5rem;
  align-items: start;
}
@media (min-width: 1080px) {
  .inv-app { grid-template-columns: minmax(0, 1fr) minmax(0, 1.02fr); }
  .inv-preview-wrap { position: sticky; top: 1rem; }
}

.inv-form { display: grid; gap: 1rem; min-width: 0; }
.inv-form textarea {
  min-height: 5.5rem;
  font-family: var(--font-sans);
  font-size: 0.92rem;
  line-height: 1.5;
}
.inv-field--wide { grid-column: 1 / -1; }
.inv-hint { font-size: 0.8rem; color: var(--text-muted); margin: 0.15rem 0 0; }

.inv-items { display: grid; gap: 0.7rem; margin-bottom: 0.8rem; }
.inv-item-row {
  display: grid;
  grid-template-columns: 84px 104px minmax(0, 1fr) 34px;
  gap: 0.5rem;
  align-items: end;
  padding: 0.65rem;
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  background: var(--surface-2);
}
.inv-item-row .field > label { font-size: 0.7rem; letter-spacing: 0.02em; }
/* The description gets its own full-width line: in the two-column layout the
   editor column is only ~430 px wide, too narrow for five fields side by side. */
.inv-item-row__desc { grid-column: 1 / -1; }
.inv-item-row__total {
  grid-column: 3;
  font-size: 0.86rem;
  font-weight: 650;
  text-align: right;
  padding-bottom: 0.62rem;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
.inv-item-row__remove { padding: 0.45rem 0.55rem; line-height: 1; }

.inv-preview-wrap { min-width: 0; }
.inv-preview-bar {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 0.6rem;
}
.inv-preview-bar__label {
  font-size: 0.76rem;
  font-weight: 750;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--text-faint);
}
.inv-actions { display: flex; flex-wrap: wrap; gap: 0.4rem; }
.inv-status { min-height: 1.2rem; margin: 0.15rem 0 0.35rem; font-size: 0.85rem; color: var(--ok); }

.inv-paper {
  background: #eef1f7;
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: clamp(0.4rem, 1.4vw, 0.9rem);
  overflow-x: auto;
}

.inv-doc {
  background: #ffffff;
  color: #1a2233;
  border: 1px solid #dde3ee;
  border-radius: 6px;
  box-shadow: 0 8px 26px rgba(13, 21, 38, 0.07);
  padding: clamp(1rem, 3vw, 1.75rem);
  /* A literal stack, not var(--font-sans): the downloaded file has no site CSS. */
  font-family: ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial,
    "Noto Sans", sans-serif;
  font-size: 0.82rem;
  line-height: 1.55;
  max-width: 760px;
  margin: 0 auto;
  text-align: left;
  direction: ltr;
}
.inv-doc__top {
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  align-items: flex-start;
  padding-bottom: 1rem;
  border-bottom: 2px solid #1a2233;
}
.inv-doc__biz { font-size: 1.05rem; font-weight: 800; letter-spacing: -0.01em; }
.inv-doc__contact { color: #5b6575; font-size: 0.76rem; margin-top: 0.25rem; white-space: pre-line; }
.inv-doc__stamp { text-align: end; flex: none; }
.inv-doc__word { font-size: 1.5rem; font-weight: 800; letter-spacing: 0.16em; line-height: 1; color: #2456e6; }
.inv-doc__number { margin-top: 0.35rem; font-weight: 650; font-size: 0.8rem; color: #5b6575; }
.inv-doc__parties { display: grid; grid-template-columns: 1fr auto; gap: 1rem; padding: 1rem 0; }
.inv-doc__label {
  font-size: 0.66rem;
  font-weight: 750;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: #77839a;
  margin-bottom: 0.25rem;
}
.inv-doc__dates { display: grid; gap: 0.35rem; min-width: 138px; }
.inv-doc__dates > div { display: flex; justify-content: space-between; gap: 1rem; font-size: 0.78rem; }
.inv-doc__dates span { color: #77839a; }

.inv-table { width: 100%; border-collapse: collapse; margin: 0.2rem 0 1rem; }
.inv-table th {
  text-align: start;
  font-size: 0.66rem;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: #77839a;
  border-bottom: 1px solid #dde3ee;
  padding: 0.4rem 0.3rem;
}
.inv-table td { padding: 0.55rem 0.3rem; border-bottom: 1px solid #eef1f7; vertical-align: top; }
.inv-table th.inv-num, .inv-table td.inv-num, .inv-num {
  text-align: end;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
.inv-table__desc { font-weight: 550; }
.inv-table__empty { color: #8b95a7; font-style: italic; text-align: center; padding: 1.2rem; }

.inv-doc__bottom {
  display: grid;
  grid-template-columns: 1fr minmax(180px, 240px);
  gap: 1.25rem;
  align-items: start;
}
.inv-doc__notes h3 {
  font-size: 0.7rem;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: #77839a;
  margin: 0.6rem 0 0.2rem;
}
.inv-doc__notes p { margin: 0; white-space: pre-line; color: #3d4859; font-size: 0.78rem; }
.inv-totals { border-top: 1px solid #dde3ee; padding-top: 0.5rem; }
.inv-total-row { display: flex; justify-content: space-between; gap: 1rem; padding: 0.22rem 0; font-size: 0.8rem; }
.inv-total-row span:last-child { font-variant-numeric: tabular-nums; white-space: nowrap; }
.inv-total-row--grand {
  border-top: 1px solid #1a2233;
  margin-top: 0.4rem;
  padding-top: 0.5rem;
  font-weight: 800;
  font-size: 0.95rem;
}
/* Arabic invoice: RTL flow, an Arabic-capable font stack and no letter-spacing
   (spacing between Arabic letters can break the joins that form the word). */
.inv-doc[dir="rtl"] {
  font-family: "Segoe UI", Tahoma, "Noto Naskh Arabic", "Noto Sans Arabic", "Geeza Pro",
    "Traditional Arabic", "Al Bayan", Arial, sans-serif;
}
.inv-doc[dir="rtl"] .inv-doc__word,
.inv-doc[dir="rtl"] .inv-doc__label,
.inv-doc[dir="rtl"] .inv-table th,
.inv-doc[dir="rtl"] .inv-doc__notes h3 {
  letter-spacing: 0;
  text-transform: none;
}
.inv-doc[dir="rtl"] .inv-doc__word { font-size: 1.4rem; }
.inv-doc[dir="rtl"] .inv-num { font-variant-numeric: normal; }

.inv-doc__credit {
  margin-top: 1.25rem;
  padding-top: 0.6rem;
  border-top: 1px dashed #dde3ee;
  font-size: 0.66rem;
  color: #8b95a7;
  text-align: center;
}
.inv-doc__credit a { color: #8b95a7; text-decoration: none; }

@media (max-width: 620px) {
  .inv-doc__bottom { grid-template-columns: 1fr; }
  .inv-doc__parties { grid-template-columns: 1fr; }
  .inv-doc__dates { grid-template-columns: 1fr 1fr; }
  .inv-doc__word { font-size: 1.2rem; }
}

/* Print: the standalone document removes the screen chrome, page margins do the rest. */
@media print {
  .inv-doc {
    border: 0;
    border-radius: 0;
    box-shadow: none;
    padding: 0;
    max-width: none;
    font-size: 10.5pt;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
  .inv-doc__credit { position: static; }
}
`;
