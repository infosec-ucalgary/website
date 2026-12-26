import { error } from '@sveltejs/kit';
import { and, eq } from 'drizzle-orm';
import { getDb } from '$lib/server/db';
import { posts } from '$lib/server/db/schema';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ params, platform }) => {
	if (!platform?.env?.DB) throw error(404, 'Not found');

	const id = Number(params.slug);
	if (Number.isNaN(id)) throw error(404, 'Not found');

	const db = getDb(platform.env.DB);
	const [post] = await db
		.select({ name: posts.name, content: posts.content })
		.from(posts)
		.where(and(eq(posts.id, id), eq(posts.type, 'writeup')))
		.limit(1);

	if (!post) throw error(404, 'Not found');

	return { post };
};
