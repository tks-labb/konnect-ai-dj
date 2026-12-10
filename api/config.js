// Gives the page your Spotify Client ID (it's public, not a secret) so you don't have to paste it on every device.
export default function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  res.status(200).json({ clientId: process.env.SPOTIFY_CLIENT_ID || '' });
}
