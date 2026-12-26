<script lang="ts">
	import { enhance } from '$app/forms';

	let { form } = $props();
</script>

<h1>Join our mailing list!</h1>

{#if form?.success}
	<p>Thanks for joining our mailing list!</p>
{:else}
	{#if form?.error}
		<p role="alert">{form.error}</p>
	{/if}

	<form method="POST" use:enhance>
		<label for="mailing-name">Name</label>
		<input id="mailing-name" name="name" autocomplete="name" value={form?.name ?? ''} required />

		<label for="mailing-email">Email</label>
		<input
			id="mailing-email"
			name="email"
			type="email"
			autocomplete="email"
			value={form?.email ?? ''}
			required
		/>

		<button type="submit">Sign up</button>
	</form>
{/if}
