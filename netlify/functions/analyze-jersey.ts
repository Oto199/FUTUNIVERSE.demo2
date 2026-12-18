import { analyzeJerseyPhotos } from '../../server/analyzeJersey.js';
import { verifyAdminToken } from '../../server/verifyAdmin.js';

const JSON_HEADERS = {
  'Content-Type': 'application/json; charset=utf-8'
};

export async function handler(event: {
  httpMethod?: string;
  headers?: Record<string, string | undefined>;
  body?: string | null;
}) {
  if (event.httpMethod === 'OPTIONS') {
    return {
      statusCode: 204,
      headers: JSON_HEADERS,
      body: ''
    };
  }

  if (event.httpMethod !== 'POST') {
    return {
      statusCode: 405,
      headers: JSON_HEADERS,
      body: JSON.stringify({ error: 'Method not allowed' })
    };
  }

  let body: any = {};
  try {
    body = event.body ? JSON.parse(event.body) : {};
  } catch {
    return {
      statusCode: 400,
      headers: JSON_HEADERS,
      body: JSON.stringify({ error: 'Invalid JSON request body.' })
    };
  }

  // Only a signed-in admin (Google account listed in ADMIN_EMAILS) may use the AI analysis
  const headers = event.headers || {};
  const isAuthorized = !!(await verifyAdminToken(headers.authorization || headers.Authorization));

  if (!isAuthorized) {
    return {
      statusCode: 401,
      headers: JSON_HEADERS,
      body: JSON.stringify({ error: 'Unauthorized' })
    };
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return {
      statusCode: 500,
      headers: JSON_HEADERS,
      body: JSON.stringify({
        error: 'GEMINI_API_KEY is not configured in Netlify environment variables.'
      })
    };
  }

  try {
    const result = await analyzeJerseyPhotos({
      frontImage: body.frontImage,
      backImage: body.backImage,
      apiKey
    });

    return {
      statusCode: 200,
      headers: JSON_HEADERS,
      body: JSON.stringify(result)
    };
  } catch (err: any) {
    const statusCode = Number(err?.statusCode) || 500;
    const msg = err?.message || String(err);
    if (statusCode === 400) {
      return {
        statusCode: 400,
        headers: JSON_HEADERS,
        body: JSON.stringify({ error: msg })
      };
    }
    if (msg.includes('PERMISSION_DENIED') || msg.includes('API_KEY_INVALID') || msg.includes('403') || msg.includes('400')) {
      return {
        statusCode: 400,
        headers: JSON_HEADERS,
        body: JSON.stringify({ error: 'Gemini API key is invalid or missing.' })
      };
    }
    if (msg.includes('RESOURCE_EXHAUSTED') || msg.includes('429')) {
      return {
        statusCode: 429,
        headers: JSON_HEADERS,
        body: JSON.stringify({ error: 'Gemini API quota exceeded. Please try again shortly.' })
      };
    }
    return {
      statusCode: 500,
      headers: JSON_HEADERS,
      body: JSON.stringify({ error: `AI analysis error: ${msg}` })
    };
  }
}
