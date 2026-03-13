const API_BASE = 'http://151.115.81.45';

export type ApiCase = {
	caseId: string;
	description: string;
	crimeType: string;
	perp?: { firstName?: string; lastName?: string };
	victim?: { firstName?: string; lastName?: string };
};

export async function getCases(fetchFn: typeof fetch = fetch): Promise<ApiCase[]> {
	const response = await fetchFn(`${API_BASE}/cases`);
	if (!response.ok) {
		throw new Error(`API error: ${response.status}`);
	}
	return response.json();
}

export function groupPerpsByCrime(cases: ApiCase[]) {
	const byCrime: Record<string, string[]> = {};

	for (const c of cases) {
		const crimeType = c.crimeType ?? 'Unknown';
		const first = c.perp?.firstName ?? '';
		const last = c.perp?.lastName ?? '';
		const perpName = `${first} ${last}`.trim() || 'Unknown';

		if (!byCrime[crimeType]) byCrime[crimeType] = [];
		byCrime[crimeType].push(perpName);
	}

	return Object.entries(byCrime)
		.map(([crimeType, perps]) => ({ crimeType, perps }))
		.sort((a, b) => a.crimeType.localeCompare(b.crimeType));
}