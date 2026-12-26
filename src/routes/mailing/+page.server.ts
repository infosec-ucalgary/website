import { fail } from '@sveltejs/kit';
import { DrizzleQueryError } from 'drizzle-orm';
import { getDb } from '$lib/server/db';
import { subscribers } from '$lib/server/db/schema';
import type { Actions } from './$types';

export const actions = {
	default: async ({ request, platform }) => {
		const data = await request.formData();
		const submittedName = data.get('name');
		const submittedEmail = data.get('email');
		const name = typeof submittedName === 'string' ? submittedName.trim() : '';
		const email = typeof submittedEmail === 'string' ? submittedEmail.trim().toLowerCase() : '';

		if (!name || !email) {
			return fail(400, { error: 'Name and email are required.', name, email });
		}

		if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
			return fail(400, { error: 'Please enter a valid email.', name, email });
		}

		if (!platform?.env?.DB) {
			return fail(503, { error: 'Mailing list is temporarily unavailable.', name, email });
		}

		try {
			const db = getDb(platform.env.DB);
			await db.insert(subscribers).values({ email, name }).run();
		} catch (error) {
			let cause = error instanceof DrizzleQueryError ? error.cause : error;
			while (cause instanceof Error) {
				if (
					/\b(?:UNIQUE|PRIMARY KEY) constraint\b|\bSQLITE_CONSTRAINT_(?:UNIQUE|PRIMARYKEY)\b/i.test(
						cause.message
					)
				) {
					return fail(409, { error: "You're already on the list!", name, email });
				}
				cause = cause.cause;
			}

			return fail(500, { error: 'Something went wrong, please try again.', name, email });
		}

		return { success: true };
	}
} satisfies Actions;
