<script lang="ts">
	let { data } = $props();
</script>

<h1>{data.post.name}</h1>
<div class="prose whitespace-pre-wrap">{data.post.content}</div>
