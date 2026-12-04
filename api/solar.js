// /api/solar.js
// Solar is switched off for now (no Google Solar API calls, so no Google billing).
// The original handler is in git history (before the "solar coming soon" commit) if it is ever needed again.

export default function handler(req, res) {
  res.setHeader('Content-Type', 'application/json');
  res.status(410).json({ ok: false, error: 'Solar is not available yet' });
}
