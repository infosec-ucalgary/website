<script lang="ts" module>
    export type BoxSize = 'small' | 'square' | 'wide' | 'medium' | 'tall' | 'hero' | 'main-event' | 'sub-event';
    export type EventType = 'none' | 'collab' | 'news' | 'event' | 'blog';
</script>

<script lang="ts">
    import type { Snippet } from 'svelte';

    type Props = {
        size?: BoxSize;
        eventType?: EventType;
        children: Snippet;
    };

    let { size = 'small', eventType = 'none', children }: Props = $props();
</script>

<section class="box"
         data-size={size}
         data-event-type="{eventType}">
    <span class="ribbon">{eventType}</span>
    {@render children()}
</section>

<style>
    .box {
        border-radius: var(--border-radius);
        background: var(--color-surface);
        padding: 1.25rem;
        position: relative;
        overflow: hidden;
        min-width: 0;
        display: flex;
        flex-direction: column;
    }

    .ribbon {
        position: absolute;
        top: 2.6rem;
        left: -3.7rem;
        width: 16rem;
        padding: 0.5rem 0;
        transform: rotate(-45deg);
        background: var(--event-type-colour);
        color: #1c1530;
        text-transform: uppercase;
        text-align: center;
        font-weight: bold;
        font-size: 20pt;
        z-index: 2;
    }

    .box[data-event-type='none']        { --event-type-colour: 0; }
    .box[data-event-type='collab']      { --event-type-colour: #00fbc3; }
    .box[data-event-type='news']        { --event-type-colour: #fcd633; }
    .box[data-event-type='event']       { --event-type-colour: #8538fc; }
    .box[data-event-type='blog']        { --event-type-colour: #fd0006; }

    @media (min-width: 52rem) {
        .box[data-size='small']         { grid-column: span 3; grid-row: span 1; }
        .box[data-size='medium']        { grid-column: span 3; grid-row: span 2; }
        .box[data-size='square']        { grid-column: span 6; grid-row: span 2; }
        .box[data-size='wide']          { grid-column: span 9; grid-row: span 1; }
        .box[data-size='tall']          { grid-column: span 3; grid-row: span 3; }
        .box[data-size='hero']          { grid-column: span 9; grid-row: span 2; }
        .box[data-size='main-event']    { grid-column: 9 / -9; grid-row: span 1; padding: 0; outline: 2px solid var(--event-type-colour); }
        .box[data-size='sub-event']     { grid-column: span 3; grid-row: span 1; padding: 0; outline: 1px solid var(--event-type-colour); }
    }
</style>