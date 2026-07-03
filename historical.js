import { nseGet, corsHeaders } from './_nse.js';

export const handler = async (event) => {
  try {
    const { symbol, from, to } = event.queryStringParameters || {};
    if (!symbol) {
      return { statusCode: 400, headers: corsHeaders, body: JSON.stringify({ error: 'symbol query param required' }) };
    }
    const path = `/api/historical/cm/equity?symbol=${encodeURIComponent(symbol)}&series=[%22EQ%22]&from=${from}&to=${to}`;
    const data = await nseGet(path);
    return { statusCode: 200, headers: corsHeaders, body: JSON.stringify(data) };
  } catch (e) {
    return { statusCode: 502, headers: corsHeaders, body: JSON.stringify({ error: e.message }) };
  }
};
