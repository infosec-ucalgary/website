import { desc, eq } from 'drizzle-orm';
import { getDb } from '$lib/server/db';
import { posts } from '$lib/server/db/schema';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ platform }) => {
	if (!platform?.env?.DB) return { posts: [] };

	const db = getDb(platform.env.DB);
	const writeups = await db
		.select({ id: posts.id, name: posts.name })
		.from(posts)
		.where(eq(posts.type, 'writeup'))
		.orderBy(desc(posts.id));

	return { posts: writeups };
};
