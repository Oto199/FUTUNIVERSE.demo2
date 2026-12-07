/**
 * Runs automatically after every successful Netlify deploy (the file name is a Netlify event).
 *
 * Tells IndexNow (Bing, Yandex, Seznam, Naver; Bing also powers ChatGPT and Copilot search)
 * that every page in sitemap.txt is new or updated, so new jerseys are crawled within hours
 * instead of weeks. Google does not use IndexNow; it reads sitemap.xml via Search Console.
 *
 * The key below is public by design: IndexNow checks that ${origin}/<key>.txt contains it,
 * which proves the ping comes from the site owner (file: public/<key>.txt).
 */
const INDEXNOW_KEY = '6dba119ced27005e66bd735805ab070f';
const DEFAULT_ORIGIN = 'https://futuniverse.netlify.app';

export async function handler(event: { body?: string | null }) {
  let deploy: { context?: string; ssl_url?: string } = {};
  try {
    deploy = JSON.parse(event.body || '{}').payload || {};
  } catch {
    // fall through: not a deploy event
  }

  // Only the live site: deploy previews and branch deploys must not be submitted
  if (deploy.context !== 'production') {
    return { statusCode: 200, body: `IndexNow skipped (context: ${deploy.context || 'unknown'})` };
  }

  const origin = (process.env.URL || deploy.ssl_url || DEFAULT_ORIGIN).replace(/\/+$/, '');
  try {
    const sitemap = await fetch(`${origin}/sitemap.txt`);
    if (!sitemap.ok) throw new Error(`sitemap.txt returned ${sitemap.status}`);
    const urlList = (await sitemap.text())
      .split('\n')
      .map(line => line.trim())
      .filter(u => u.startsWith(`${origin}/`))
      .slice(0, 10000);

    const res = await fetch('https://api.indexnow.org/indexnow', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify({
        host: new URL(origin).host,
        key: INDEXNOW_KEY,
        keyLocation: `${origin}/${INDEXNOW_KEY}.txt`,
        urlList
      })
    });
    const message = `IndexNow: submitted ${urlList.length} URLs, response ${res.status}`;
    console.log(message);
    return { statusCode: 200, body: message };
  } catch (err) {
    // Never fail the deploy over this; it is only a hint to search engines
    console.error('IndexNow ping failed:', err);
    return { statusCode: 200, body: 'IndexNow ping failed' };
  }
}
