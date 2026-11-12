<!-- This is the landing page -->

<script lang="ts">
	import HomeGrid from "$lib/components/HomeGrid.svelte";
	import HomeGridBox from "$lib/components/HomeGridBox.svelte";

	let { data } = $props();

</script>

<h1 class="sr-only">UCalgary Cyber Security Club</h1>

<div class="home">
	<HomeGrid>

		<!-- main event box -->
		<HomeGridBox size="main-event" eventType="collab">
			<div class="main-event-banner">
				<!-- MAIN EVENT -->
				{#if data.nextEvent}
					<span class="event-pill">
						{data.nextEvent.date.toLocaleDateString()}{data.nextEvent.location ? ` · ${data.nextEvent.location}` : ''}
					</span>
				{/if}
			</div>
			<div class="event-media">
				<img src="/src/lib/assets/test-main-event.png"/>

				<div class="main-event-content">
					<p class="main-event-title">CYBERSEC POPUP</p>
					<div class="main-event-schedule">
						📍 LOCATION ⏰ TIME 📅 DATE
					</div>
					<p class="main-event-description">
						Free university swag up for grabs at MacEwan hall, courtesy of the IT department! We might not have functional Wi-Fi, but at least we have TOTE BAGS!!
					</p>
					<div class="main-event-meta">
						<p class="main-event-read-time">&lt;1 MIN READ</p>
						<p class="main-event-link">MORE</p>
					</div>
				</div>
			</div>
		</HomeGridBox>
	</HomeGrid>
</div>

<style>
	.sr-only {
		position: absolute;
		width: 1px;
		height: 1px;
		padding: 0;
		margin: -1px;
		overflow: hidden;
		clip: rect(0, 0, 0, 0);
		white-space: nowrap;
		border: 0;
	}

	.home {
		max-width: var(--content-max-width);
		margin: 0 auto;
		padding: 2rem var(--page-gutter);
		display: flex;
		flex-direction: column;
		gap: 2rem;
	}

	p {
		border-radius: var(--border-radius);
	}

	.main-event-banner {
		display: flex;
		align-items: center;
		justify-content: space-between;
		flex-wrap: wrap;
		gap: 0.5rem;

	}

	.event-pill {
		padding: 0.25rem 0.75rem;
		border-radius: 999px;
		border: 1px solid var(--color-border);
		background-color: var(--color-surface-darker);
		color: var(--color-muted);
		font-size: 0.875rem;
		white-space: nowrap;
	}

	.event-media {
		position: relative;
		flex: 1;
		min-height: 0;
	}

	.event-media::after {
			content: '';
			position: absolute;
			inset: 0;
      background:
							radial-gradient(
								ellipse at bottom right,
								rgb(20 10 40 / 0.8),
								transparent 55%),
							radial-gradient(
								ellipse at top left,
								rgb(20 10 40 / 0.2),
								transparent 100%);
			border-radius: var(--border-radius);
			pointer-events: none;
      box-shadow: inset 0 0 0 0.4rem rgb(0 0 0 / 0.8);
	}

	.event-media img {
		width: 100%;
		height: auto;
		object-fit: scale-down;
		border-radius: var(--border-radius);
	}

	.main-event-content {
			color: var(--event-type-colour);
      position: absolute;
      padding: 0.3rem;
      right: 1.5rem;
      bottom: 1.2rem;
      max-width: min(30rem, calc(100% - 2rem));
      text-shadow: 2px 2px 10px #1c1530;
			z-index: 1;
	}

	.main-event-title {
			font-size: clamp(2rem, 3vw, 3.8rem);
			text-wrap: nowrap;
			text-overflow: ellipsis;
			font-weight: bold;
			line-height: 32pt;
			margin-left: -0.3rem;
			margin-bottom: 0.2rem;

	}

	.main-event-description {
			font-size: 12pt;
			text-align: justify;
	}

	.main-event-read-time {
			font-size: 8pt;
			padding-right: 0.5rem;
			font-weight: normal;
	}

	.main-event-schedule {
			display: flex;
			align-items: center;
			justify-content: left;
			font-size: 10pt;
			margin-left: -0.3pt;
      text-shadow: 2px 2px 4px black;
	}

	.main-event-meta {
			display: flex;
			align-items: center;
			justify-content: right;
			padding-top: 1rem;
			padding-right: 0.5rem;
			padding-bottom: 1rem;
			line-height: 0;
			font-size: 14pt;
			font-style: italic;
			font-weight: bold;
	}

	.event-title,
	.event-description {
		position: absolute;
		right: 1rem;
		bottom: 1rem;
		max-width: min(24rem, calc(100% - 2rem));
		background-color: rgb(43 31 65 / 0.2);
		backdrop-filter: blur(4px);
	}

	.button-link {
		padding: 1rem;
		border-radius: var(--border-radius);
		background-color: var(--color-brand-700);
		text-align: center;
	}

	.button-link:hover {
		text-decoration: underline;
		background-color: var(--color-brand-800);
	}
</style>
