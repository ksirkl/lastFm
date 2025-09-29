const API_KEY = '3ba2a46ff61d7d8c1c42bafa9bb0ccb9';
const API_URL = 'https://ws.audioscrobbler.com/2.0/';

export function buildUrl(method: string, params: Record<string, any> = {}): string {
  const url = new URL(API_URL);
  url.searchParams.append('method', method);
  url.searchParams.append('api_key', API_KEY);
  url.searchParams.append('format', 'json');
  Object.keys(params).forEach(key => {
    if (params[key] !== undefined && params[key] !== null) {
      url.searchParams.append(key, params[key]);
    }
  });
  return url.toString();
}

export async function fetchData<T>(method: string, params: Record<string, any> = {}): Promise<T> {
  try {
    const url = buildUrl(method, params);
    const response = await fetch(url);
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    const data = await response.json();
    if (data.error) throw new Error(data.message || 'API error');
    return data;
  } catch (err) {
    console.error('API error:', err);
    throw err;
  }
}