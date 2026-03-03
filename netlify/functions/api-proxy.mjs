const API_BASE = 'https://api.tickettailor.com/v1';

export default async (req, context) => {
  const apiKey = process.env.TICKET_TAILOR_API_KEY;
  if (!apiKey) {
    return new Response(JSON.stringify({ error: 'API key not configured' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const url = new URL(req.url);
  // Strip /api/ prefix to get the TT API path
  const path = url.pathname.replace(/^\/api\/?/, '').replace(/^\/.netlify\/functions\/api-proxy\/?/, '');
  const targetUrl = `${API_BASE}/${path}${url.search}`;

  const token = Buffer.from(apiKey + ':').toString('base64');
  const headers = {
    Authorization: `Basic ${token}`,
    Accept: 'application/json',
  };

  // Forward content-type for POST/PATCH/PUT
  const contentType = req.headers.get('content-type');
  if (contentType) {
    headers['Content-Type'] = contentType;
  }

  const fetchOptions = {
    method: req.method,
    headers,
  };

  if (req.method !== 'GET' && req.method !== 'HEAD') {
    fetchOptions.body = await req.text();
  }

  try {
    const response = await fetch(targetUrl, fetchOptions);
    const body = await response.text();

    return new Response(body, {
      status: response.status,
      headers: {
        'Content-Type': response.headers.get('content-type') || 'application/json',
        'Access-Control-Allow-Origin': '*',
      },
    });
  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      status: 502,
      headers: { 'Content-Type': 'application/json' },
    });
  }
};

export const config = {
  path: '/api/*',
};
