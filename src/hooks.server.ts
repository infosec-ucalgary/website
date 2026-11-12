import { error, redirect } from '@sveltejs/kit';
import type { Handle } from '@sveltejs/kit/hooks';
import { RANKS } from '$lib/ranks';

function getUser(): App.Locals['user'] {
	// TODO: resolve the session cookie.
	return null;
}

export const handle: Handle = async ({ event, resolve }) => {
	event.locals.user = getUser();

	const path = event.url.pathname;
	if (path === '/admin' || path.startsWith('/admin/')) {
		if (!event.locals.user) {
			const back = encodeURIComponent(path + event.url.search);
			redirect(303, `/login?redirectTo=${back}`);
		}
		if (event.locals.user.rank > RANKS.VP) error(403, 'Execs only');
	}

	return resolve(event);
};