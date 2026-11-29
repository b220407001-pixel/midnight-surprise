const GRAPH_API_VERSION = 'v27.0';
const DEFAULT_LIMIT = 8;

function sendJson(res, status, payload) {
  res.status(status).setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Cache-Control', 's-maxage=300, stale-while-revalidate=600');
  res.end(JSON.stringify(payload));
}

function pickImage(item) {
  const attachment = item.attachments?.data?.[0];
  return (
    item.full_picture ||
    attachment?.media?.image?.src ||
    attachment?.subattachments?.data?.[0]?.media?.image?.src ||
    null
  );
}

function normalizePost(item) {
  const attachment = item.attachments?.data?.[0];
  const mediaType = String(attachment?.media_type || '').toLowerCase();
  const isReel = mediaType.includes('video') || mediaType.includes('reel');

  return {
    id: String(item.id),
    type: isReel ? 'reel' : 'post',
    message: typeof item.message === 'string' ? item.message.trim().slice(0, 420) : '',
    createdTime: item.created_time || null,
    permalinkUrl: item.permalink_url || null,
    imageUrl: pickImage(item),
  };
}

export default async function handler(req, res) {
  if (req.method === 'OPTIONS') { res.setHeader('Access-Control-Allow-Origin', '*'); res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS'); return res.status(204).end(); }
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return sendJson(res, 405, { error: 'Method not allowed.' });
  }

  const token = process.env.META_PAGE_ACCESS_TOKEN;
  const pageId = process.env.META_FACEBOOK_PAGE_ID;

  if (!token || !pageId) {
    return sendJson(res, 503, {
      error: 'Facebook feed is not configured yet.',
      code: 'FACEBOOK_FEED_NOT_CONFIGURED',
    });
  }

  const fields = [
    'id',
    'message',
    'created_time',
    'permalink_url',
    'full_picture',
    'attachments{media_type,media,subattachments}',
  ].join(',');
  const url = new URL(`https://graph.facebook.com/${GRAPH_API_VERSION}/${encodeURIComponent(pageId)}/feed`);
  url.searchParams.set('fields', fields);
  url.searchParams.set('limit', String(DEFAULT_LIMIT));
  url.searchParams.set('access_token', token);

  try {
    let response = await fetch(url);
    let body = await response.json();

    if (!response.ok || body.error) {
      const acctUrl = new URL(`https://graph.facebook.com/${GRAPH_API_VERSION}/me/accounts`);
      acctUrl.searchParams.set('fields', 'id,access_token');
      acctUrl.searchParams.set('access_token', token);
      const acctRes = await fetch(acctUrl);
      const acctBody = await acctRes.json();
      const pageEntry = Array.isArray(acctBody?.data)
        ? acctBody.data.find((p) => String(p.id) === String(pageId))
        : null;
      if (pageEntry?.access_token) {
        url.searchParams.set('access_token', pageEntry.access_token);
        response = await fetch(url);
        body = await response.json();
      }
    }

    if (!response.ok || body.error) {
      console.error('Meta Graph API error:', body.error?.message || response.status);
      return sendJson(res, 502, {
        error: 'Facebook feed is temporarily unavailable.',
        code: 'FACEBOOK_GRAPH_API_ERROR',
      });
    }

    const posts = Array.isArray(body.data)
      ? body.data.map(normalizePost).filter((post) => post.permalinkUrl)
      : [];

    return sendJson(res, 200, { posts });
  } catch (error) {
    console.error('Facebook feed request failed:', error);
    return sendJson(res, 502, {
      error: 'Facebook feed is temporarily unavailable.',
      code: 'FACEBOOK_FEED_REQUEST_FAILED',
    });
  }
}
