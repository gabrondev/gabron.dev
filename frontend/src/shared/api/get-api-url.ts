import 'server-only';

export function getApiUrl(): string {
  const apiUrl = process.env.API_URL;

  if (!apiUrl) {
    throw new Error('API_URL is not defined.');
  }

  return apiUrl.replace(/\/+$/, '');
}
