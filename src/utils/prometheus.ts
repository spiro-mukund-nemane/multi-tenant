// src/utils/prometheus.ts
const PROM_URL = process.env.PROMETHEUS_URL || 'https://pm.example.com';

export async function getPrometheusData(
  query: string,
  start: string,
  end: string,
  step: string
): Promise<any> {
  const url = new URL(`${PROM_URL}/query_range`);
  url.searchParams.set('query', query);
  url.searchParams.set('start', start);
  url.searchParams.set('end', end);
  url.searchParams.set('step', step);

  const res = await fetch(url.toString());
  if (!res.ok) {
    throw new Error(`Prometheus API error: ${res.statusText}`);
  }

  return await res.json();
}
