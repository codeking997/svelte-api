import { getCases, groupPerpsByCrime } from '../../lib/server/api.js';

export async function load({ fetch }) {
	try {
		const cases = await getCases(fetch);
		const groups = groupPerpsByCrime(cases);
		return { groups };
	} catch (error) {
		console.error('Fetch Error:', error instanceof Error ? error.message : String(error));
		return { groups: [] };
	}
}
