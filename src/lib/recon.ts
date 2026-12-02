// Figures from the payment-reconciliation-engine README and its worklist
// (default seed, synthetic data, aged as at 1 September 2026). Nothing here is estimated.

export const reconInputs = [
  { value: "13,583", label: "Gateway transactions" },
  { value: "12,861", label: "Ledger postings" },
  { value: "276", label: "Settlement batches" },
];

export const windows = [
  { key: "24h", label: "24h", match: 96.19, precision: 0.857, recall: 0.923, late: 0.7, orphan: 0.504,
    note: "Too tight. Manual postings that land more than a day late fall outside the window and get split into a missing payment plus an orphan posting. Late-posting recall drops to 0.700." },
  { key: "72h", label: "72h", match: 96.39, precision: 0.911, recall: 0.954, late: 0.819, orphan: 0.627,
    note: "Better. Postings more than three days late still get split in two, so orphan precision is only 0.627." },
  { key: "168h", label: "7 days", match: 96.69, precision: 1, recall: 1, late: 1, orphan: 1,
    note: "The default. Every planted defect found, and only because the generator never posts more than six days late. Anything matched after 24 hours is still flagged late." },
];

export const exceptions = [
  { name: "Late posting", raised: 210, open: 39, atRisk: 1150600, old: 32, owner: "Finance ops", action: "Check arrears and penalties raised before the posting; reverse if wrong." },
  { name: "Missing ledger posting", raised: 194, open: 43, atRisk: 999600, old: 25, owner: "Finance ops", action: "Post the repayment to the loan and check no late fee was charged." },
  { name: "Amount mismatch", raised: 125, open: 19, atRisk: 36600, old: 12, owner: "Finance ops", action: "Correct the ledger posting to the gateway amount." },
  { name: "Duplicate charge", raised: 100, open: 16, atRisk: 366600, old: 10, owner: "Payments ops", action: "Refund the second charge or hold it as credit on the loan." },
  { name: "Reversal not in ledger", raised: 65, open: 13, atRisk: 376600, old: 7, owner: "Collections", action: "Reverse the repayment and reopen the instalment." },
  { name: "Orphan ledger posting", raised: 64, open: 10, atRisk: 347000, old: 10, owner: "Finance ops", action: "Trace the source of funds or reverse the posting." },
  { name: "Duplicate ledger posting", raised: 50, open: 12, atRisk: 285300, old: 9, owner: "Finance ops", action: "Reverse the second posting; the loan balance is understated." },
  { name: "Settlement fee mismatch", raised: 12, open: 3, atRisk: 427, old: 2, owner: "Treasury", action: "Raise a fee query with the gateway for the batch." },
];

export const totals = { raised: 820, open: 155, atRisk: 3562727, old: 107 };
