// Claude estimates each song's energy (1-10) and tempo so the DJ can order the set by time of day.
// Needs ANTHROPIC_API_KEY in your Vercel environment variables.
export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'POST only' });
  const key = process.env.ANTHROPIC_API_KEY;
  if (!key) return res.status(500).json({ error: 'ANTHROPIC_API_KEY is not set' });

  const tracks = Array.isArray(req.body?.tracks) ? req.body.tracks.slice(0, 60) : [];
  if (!tracks.length) return res.status(400).json({ error: 'No tracks' });
  const list = tracks.map(t => ({
    id: String(t.id || '').slice(0, 64),
    title: String(t.name || '').slice(0, 200),
    artist: String(t.artist || '').slice(0, 200),
    album: String(t.album || '').slice(0, 200),
  }));

  const system = `You program music for an office radio station. For each track, estimate:
- energy: 1-10 (1 = ambient or slow ballad, 3 = mellow, 5 = mid-tempo pop/R&B, 7 = upbeat, 9-10 = dance/hype)
- bpm: an integer tempo estimate
Use what you know about the song; if you don't know it, infer from the artist, title and album.
Reply with ONLY a JSON array, same order, no other text: [{"id":"...","energy":5,"bpm":110}]`;

  try {
    const r = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: { 'x-api-key': key, 'anthropic-version': '2023-06-01', 'content-type': 'application/json' },
      body: JSON.stringify({
        model: process.env.CLAUDE_MODEL || 'claude-haiku-5-5',
        max_tokens: 4000,
        system,
        messages: [{ role: 'user', content: JSON.stringify(list) }],
      }),
    });
    const j = await r.json();
    if (!r.ok) return res.status(502).json({ error: j?.error?.message || 'Claude request failed' });
    const text = (j.content || []).map(c => c.text || '').join('');
    const arr = JSON.parse(text.slice(text.indexOf('['), text.lastIndexOf(']') + 1));
    const ids = new Set(list.map(t => t.id));
    const clamp = (v, lo, hi, d) => (Number.isFinite(+v) ? Math.min(hi, Math.max(lo, Math.round(+v))) : d);
    const tags = arr
      .filter(x => x && ids.has(String(x.id)))
      .map(x => ({ id: String(x.id), energy: clamp(x.energy, 1, 10, 5), bpm: clamp(x.bpm, 50, 200, 110) }));
    return res.status(200).json({ tags });
  } catch (e) {
    return res.status(500).json({ error: 'Could not read Claude\'s answer' });
  }
}
