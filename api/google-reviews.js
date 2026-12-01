export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS');
  res.setHeader('Cache-Control', 's-maxage=3600, stale-while-revalidate=86400');
  if (req.method === 'OPTIONS') return res.status(200).end();

  const apiKey = process.env.GOOGLE_PLACES_API_KEY;
  const placeId = process.env.GOOGLE_PLACE_ID;
  if (!apiKey || !placeId) {
    return res.status(200).json({ configured: false, rating: null, total: 0, reviews: [] });
  }

  try {
    const r = await fetch(`https://places.googleapis.com/v1/places/${encodeURIComponent(placeId)}`, {
      headers: {
        'X-Goog-Api-Key': apiKey,
        'X-Goog-FieldMask': 'rating,userRatingCount,reviews'
      }
    });
    if (!r.ok) {
      return res.status(200).json({ configured: true, rating: null, total: 0, reviews: [] });
    }
    const data = await r.json();
    const reviews = (data.reviews || []).slice(0, 6).map((rev) => ({
      author: rev.authorAttribution?.displayName || 'Google Customer',
      photo: rev.authorAttribution?.photoUri || '',
      rating: rev.rating || 5,
      time: rev.relativePublishTimeDescription || '',
      text: rev.text?.text || ''
    })).filter((rev) => rev.text);

    return res.status(200).json({
      configured: true,
      rating: data.rating || null,
      total: data.userRatingCount || 0,
      reviews
    });
  } catch {
    return res.status(200).json({ configured: true, rating: null, total: 0, reviews: [] });
  }
}
