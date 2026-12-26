<script lang="ts">
	let { data } = $props();
</script>

<h1>Writeups</h1>

{#if data.posts.length === 0}
	<p>No writeups yet. Check back soon!</p>
{:else}
	<ul>
		{#each data.posts as post (post.id)}
			<li><a href="/posts/{post.id}">{post.name}</a></li>
		{/each}
	</ul>
{/if}
