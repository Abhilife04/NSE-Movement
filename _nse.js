const NSE_BASE = 'https://www.nseindia.com';
const HEADERS = {
  'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36',
  'Accept': 'application/json, text/plain, */*',
  'Accept-Language': 'en-US,en;q=0.9',
  'Referer': 'https://www.nseindia.com/',
};

let cookieJar = '';
let cookieFetchedAt = 0;
const COOKIE_TTL_MS = 4 * 60 * 1000;

export async function primeCookies(force = false) {
  const now = Date.now();
  if (!force && cookieJar && (now - cookieFetchedAt) < COOKIE_TTL_MS) return cookieJar;
  const res = await fetch(NSE_BASE, { headers: HEADERS });
  const raw = res.headers.getSetCookie ? res.headers.getSetCookie() : [];
  cookieJar = raw.map(c => c.split(';')[0]).join('; ');
  cookieFetchedAt = now;
  return cookieJar;
}

export async function nseGet(path) {
  let cookies = await primeCookies();
  let res = await fetch(NSE_BASE + path, { headers: { ...HEADERS, Cookie: cookies } });
  if (!res.ok) {
    cookies = await primeCookies(true);
    res = await fetch(NSE_BASE + path, { headers: { ...HEADERS, Cookie: cookies } });
  }
  if (!res.ok) throw new Error(`NSE responded ${res.status}`);
  return res.json();
}

export const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Content-Type': 'application/json',
};
