export default async function handler(req, res) {
  const path = req.url.replace('/api/proxy/', '').replace('/api/proxy', '');
  const url  = 'https://proclubs.ea.com/api/fc/' + path;
  const r    = await fetch(url, {
    headers: {
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
      'Referer':    'https://www.ea.com/',
      'Origin':     'https://www.ea.com',
      'Accept':     'application/json',
    }
  });
  const data = await r.text();
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Cache-Control', 's-maxage=60');
  res.setHeader('Content-Type', 'application/json');
  res.end(data);
}
