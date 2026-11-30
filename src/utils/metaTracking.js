function getCookie(name) {
  try {
    const match = document.cookie.match(new RegExp('(?:^|;\\s*)' + name + '=([^;]*)'));
    return match ? decodeURIComponent(match[1]) : '';
  } catch {
    return '';
  }
}

function getFbc() {
  const existing = getCookie('_fbc');
  if (existing) return existing;
  try {
    const fbclid = new URLSearchParams(window.location.search).get('fbclid');
    if (fbclid) return `fb.1.${Date.now()}.${fbclid}`;
  } catch {}
  return '';
}

export function generateEventId(prefix = 'ms') {
  return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
}

export function trackMetaEvent(eventName, customData = {}, userData = {}) {
  const eventId = generateEventId(eventName.toLowerCase());

  try {
    window.fbq?.('track', eventName, customData, { eventID: eventId });
  } catch {}

  try {
    const payload = JSON.stringify({
      eventName,
      eventId,
      eventSourceUrl: window.location.href,
      customData,
      fbp: getCookie('_fbp'),
      fbc: getFbc(),
      userData,
    });

    fetch('https://midnight-capi.b220407001.workers.dev', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: payload,
      keepalive: true,
    }).catch(() => {});
  } catch {}

  return eventId;
}