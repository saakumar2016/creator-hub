export async function apiGet(path: string) {
  // placeholder: replace with fetch/axios as needed
  const res = await fetch(path);
  if (!res.ok) throw new Error('API error');
  return res.json();
}

export async function apiPost(path: string, body: any) {
  const res = await fetch(path, { method: 'POST', body: JSON.stringify(body), headers: { 'Content-Type': 'application/json' } });
  if (!res.ok) throw new Error('API error');
  return res.json();
}
