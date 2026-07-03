import { nseGet, corsHeaders } from './_nse.js';

export const handler = async (event) => {
  try {
    const index = event.queryStringParameters?.index || 'NIFTY 50';
    const data = await nseGet(`/api/equity-stockIndices?index=${encodeURIComponent(index)}`);
    return { statusCode: 200, headers: corsHeaders, body: JSON.stringify(data) };
  } catch (e) {
    return { statusCode: 502, headers: corsHeaders, body: JSON.stringify({ error: e.message }) };
  }
};
