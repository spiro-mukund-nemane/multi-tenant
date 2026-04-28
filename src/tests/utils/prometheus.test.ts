import { getPrometheusData } from '../../utils/prometheus';

const mockFetch = jest.fn();

Object.assign(mockFetch, {
  preconnect: jest.fn(),
  // add other properties if required
});

global.fetch = mockFetch as unknown as typeof fetch;

describe('getPrometheusData', () => {
  const query = 'up';
  const start = '2025-06-19T00:00:00Z';
  const end = '2025-06-19T01:00:00Z';
  const step = '60';

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should construct the correct URL and return data', async () => {
    const mockData = { status: 'success', data: {} };
    (fetch as unknown as jest.Mock).mockResolvedValue({
      ok: true,
      json: async () => mockData,
    });

    const result = await getPrometheusData(query, start, end, step);

    expect(fetch).toHaveBeenCalledTimes(1);
    const calledUrl = (fetch as unknown as jest.Mock).mock.calls[0][0];
    expect(calledUrl).toContain('/query_range');
    expect(calledUrl).toContain(`query=${encodeURIComponent(query)}`);
    expect(result).toEqual(mockData);
  });

  it('should throw error if response is not ok', async () => {
    (fetch as unknown as jest.Mock).mockResolvedValue({
      ok: false,
      statusText: 'Internal Server Error',
    });

    await expect(getPrometheusData(query, start, end, step)).rejects.toThrow(
      'Prometheus API error: Internal Server Error'
    );
  });
});
