import { getCases } from '../lib/server/api.js';

export async function load({ fetch }) {
	try {
		const cases = await getCases(fetch);
		return { cases };
	} catch (error) {
		console.error('Fetch Error:', error instanceof Error ? error.message : String(error));
		return { cases: [] };
	}
}