/**
 * Public runtime config for the browser.
 * Only expose the Supabase URL + anon (publishable) key and non-secret site settings.
 * Never put SUPABASE_SERVICE_ROLE_KEY here.
 *
 * Vercel: set these Project Environment Variables, then redeploy.
 */
module.exports = function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store, max-age=0');
  res.setHeader('Content-Type', 'application/json; charset=utf-8');

  if (req.method === 'OPTIONS') {
    res.statusCode = 204;
    res.end();
    return;
  }

  if (req.method !== 'GET') {
    res.statusCode = 405;
    res.end(JSON.stringify({ error: 'Method not allowed' }));
    return;
  }

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
    || process.env.VITE_SUPABASE_URL
    || process.env.SUPABASE_URL
    || '';
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
    || process.env.VITE_SUPABASE_ANON_KEY
    || process.env.SUPABASE_ANON_KEY
    || '';
  const ownerEmail = process.env.GWGM_OWNER_EMAIL || '';

  if (!supabaseUrl || !supabaseAnonKey) {
    res.statusCode = 500;
    res.end(JSON.stringify({
      error: 'Missing Supabase env vars',
      hint: 'Set SUPABASE_URL and SUPABASE_ANON_KEY (or NEXT_PUBLIC_*) in Vercel Project Settings → Environment Variables, then redeploy.',
    }));
    return;
  }

  res.statusCode = 200;
  res.end(JSON.stringify({
    supabaseUrl,
    supabaseAnonKey,
    ownerEmail,
    buckets: {
      media: process.env.GWGM_MEDIA_BUCKET || 'gwgm-media',
      private: process.env.GWGM_PRIVATE_BUCKET || 'gwgm-private',
    },
  }));
};
