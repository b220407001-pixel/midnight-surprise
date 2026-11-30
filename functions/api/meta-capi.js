const DEFAULT_PIXEL_ID = '9092630604185140';
const GRAPH_VERSION = 'v21.0';

async function sha256Hex(value) {
  if (!value) return undefined;
  const normalized = String(value).trim().toLowerCase();
  if (!normalized) return undefined;
  const data = new TextEncoder().encode(normalized);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(hashBuffer))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

function normalizePhoneBD(phone) {
  const digits = String(phone || '').replace(/\D/g, '');
  if (!digits) return '';
  if (digits.startsWith('880')) return digits;
  if (digits.startsWith('0')) return `88${digits}`;
  return digits;
}

function parseCookies(cookieHeader = '') {
  const out = {};
  for (const part of cookieHeader.split(';')) {
    const idx = part.indexOf('=');
    if (idx > -1) {
      out[part.slice(0, idx).trim()] = decodeURIComponent(part.slice(idx + 1).trim());
    }
  }
  return out;
}

export async function onRequestPost(context) {
  const { request, env } = context;
  const accessToken = env.META_CAPI_ACCESS_TOKEN;
  const pixelId = env.META_PIXEL_ID || DEFAULT_PIXEL_ID;

  if (!accessToken) {
    return new Response(
      JSON.stringify({ ok: false, error: 'META_CAPI_ACCESS_TOKEN not configured' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return new Response(JSON.stringify({ ok: false, error: 'Invalid JSON' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const {
    eventName,
    eventId,
    eventSourceUrl,
    customData = {},
    fbp,
    fbc,
    userData = {},
    testEventCode,
  } = body || {};

  if (!eventName || !eventId) {
    return new Response(
      JSON.stringify({ ok: false, error: 'eventName and eventId are required' }),
      { status: 400, headers: { 'Content-Type': 'application/json' } }
    );
  }

  const cookies = parseCookies(request.headers.get('Cookie') || '');
  const clientIp =
    request.headers.get('CF-Connecting-IP') ||
    (request.headers.get('X-Forwarded-For') || '').split(',')[0].trim() ||
    undefined;
  const clientUserAgent = request.headers.get('User-Agent') || undefined;

  const resolvedUserData = {
    client_ip_address: clientIp,
    client_user_agent: clientUserAgent,
    fbp: fbp || cookies._fbp || undefined,
    fbc: fbc || cookies._fbc || undefined,
  };

  if (userData.email) resolvedUserData.em = [await sha256Hex(userData.email)];
  if (userData.phone) {
    const normPhone = normalizePhoneBD(userData.phone);
    if (normPhone) resolvedUserData.ph = [await sha256Hex(normPhone)];
  }
  if (userData.firstName) resolvedUserData.fn = [await sha256Hex(userData.firstName)];
  if (userData.city) resolvedUserData.ct = [await sha256Hex(userData.city)];
  resolvedUserData.country = [await sha256Hex(userData.country || 'bd')];

  Object.keys(resolvedUserData).forEach((k) => {
    if (resolvedUserData[k] === undefined) delete resolvedUserData[k];
  });

  const payload = {
    data: [
      {
        event_name: eventName,
        event_time: Math.floor(Date.now() / 1000),
        event_id: String(eventId),
        event_source_url: eventSourceUrl || request.headers.get('Referer') || 'https://midnightsurprise.me/',
        action_source: 'website',
        user_data: resolvedUserData,
        custom_data: customData,
      },
    ],
  };

  const activeTestCode = testEventCode || env.META_TEST_EVENT_CODE;
  if (activeTestCode) {
    payload.test_event_code = String(activeTestCode).trim();
  }

  const fbRes = await fetch(
    `https://graph.facebook.com/${GRAPH_VERSION}/${pixelId}/events?access_token=${encodeURIComponent(accessToken)}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    }
  );

  const fbJson = await fbRes.json().catch(() => ({}));
  return new Response(JSON.stringify({ ok: fbRes.ok, meta: fbJson }), {
    status: fbRes.ok ? 200 : 502,
    headers: { 'Content-Type': 'application/json' },
  });
}