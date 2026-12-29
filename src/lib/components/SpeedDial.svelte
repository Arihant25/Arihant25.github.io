<script lang="ts">
	import { hapticStep } from '$lib/haptics';
	import { playClicks } from '$lib/sounds';

	interface Props {
		speed: number;
		onchange: (speed: number) => void;
	}

	let { speed, onchange }: Props = $props();

	const MIN = 1;
	const MAX = 2;
	/** One dash and one click for every 0.1x */
	const STEPS = 10;
	/** Degrees the dial turns between the slowest and the fastest speed */
	const SWEEP = 360;
	/** Where a tap goes next */
	const PRESETS = [1, 1.2, 1.5, 2];

	let dial: HTMLDivElement;

	function set(next: number) {
		const rounded = Math.round(Math.min(MAX, Math.max(MIN, next)) * STEPS) / STEPS;
		if (rounded === speed) return;
		hapticStep();
		playClicks(Math.round(Math.abs(rounded - speed) * STEPS));
		onchange(rounded);
	}

	// Turning: follow how far the pointer moves around the centre
	let drag: { angle: number; speed: number; turned: number } | null = null;

	function pointerAngle(event: PointerEvent) {
		const box = dial.getBoundingClientRect();
		return (
			(Math.atan2(
				event.clientY - box.top - box.height / 2,
				event.clientX - box.left - box.width / 2
			) *
				180) /
			Math.PI
		);
	}

	function startTurn(event: PointerEvent) {
		if (event.button !== 0) return;
		dial.setPointerCapture(event.pointerId);
		drag = { angle: pointerAngle(event), speed, turned: 0 };
	}

	function turn(event: PointerEvent) {
		if (!drag) return;
		const angle = pointerAngle(event);
		// The short way round, so crossing the left side doesn't jump
		const moved = ((angle - drag.angle + 540) % 360) - 180;
		drag.angle = angle;
		drag.turned += Math.abs(moved);
		drag.speed = Math.min(MAX, Math.max(MIN, drag.speed + (moved / SWEEP) * (MAX - MIN)));
		if (drag.turned > 6) set(drag.speed);
	}

	function endTurn() {
		if (drag && drag.turned <= 6) set(PRESETS.find((preset) => preset > speed) ?? MIN);
		drag = null;
	}

	function onkeydown(event: KeyboardEvent) {
		const next: Record<string, number> = {
			ArrowUp: speed + 0.1,
			ArrowRight: speed + 0.1,
			ArrowDown: speed - 0.1,
			ArrowLeft: speed - 0.1,
			Home: MIN,
			End: MAX
		};
		if (!(event.key in next)) return;
		event.preventDefault();
		set(next[event.key]);
	}
</script>

<div
	bind:this={dial}
	class="dial"
	role="slider"
	tabindex="0"
	aria-label="Playback speed"
	aria-valuemin={MIN}
	aria-valuemax={MAX}
	aria-valuenow={speed}
	aria-valuetext="{speed.toFixed(1)} times"
	title="Turn to change the speed"
	onpointerdown={startTurn}
	onpointermove={turn}
	onpointerup={endTurn}
	onpointercancel={() => (drag = null)}
	{onkeydown}
>
	{#each { length: STEPS } as _, i}
		{@const step = (i + 1) / STEPS}
		<span class="dash" class:on={MIN + step <= speed + 0.01} style:rotate="{step * SWEEP}deg"
		></span>
	{/each}
	<span class="arrow" style:rotate="{((speed - MIN) / (MAX - MIN)) * SWEEP}deg"></span>
	<div class="knob">
		{speed.toFixed(1)}x
	</div>
</div>

<style>
	.dial {
		position: relative;
		width: 5rem;
		height: 5rem;
		margin-inline: auto;
		flex: none;
		border-radius: 50%;
		cursor: grab;
		touch-action: none;
		user-select: none;
	}

	.dial:active {
		cursor: grabbing;
	}

	.dial:focus-visible {
		outline: 2px solid #ff5722;
		outline-offset: 3px;
	}

	/* Each dash is a full-height sliver turned about the centre, with only its top painted */
	.dash {
		position: absolute;
		inset: 0 calc(50% - 1.5px);
	}

	.dash::before {
		content: '';
		display: block;
		height: 7px;
		border-radius: 1.5px;
		background: #94a3b8;
		opacity: 0.55;
		transition:
			background 0.2s,
			opacity 0.2s;
	}

	.dash.on::before {
		background: #ff5722;
		opacity: 1;
	}

	/* Turned about the centre like the dashes, and sits on the edge of the knob */
	.arrow {
		position: absolute;
		inset: 9px calc(50% - 5px);
		transition: rotate 0.15s ease-out;
	}

	.arrow::before {
		content: '';
		display: block;
		height: 7px;
		background: #ff5722;
		clip-path: polygon(50% 0, 100% 100%, 0 100%);
	}

	@media (prefers-reduced-motion: reduce) {
		.arrow {
			transition: none;
		}
	}

	.knob {
		position: absolute;
		inset: 15px;
		display: grid;
		place-items: center;
		border: 1px solid var(--border-color);
		border-radius: 50%;
		background: var(--bg-secondary);
		box-shadow: 0 2px 6px rgb(0 0 0 / 0.25);
		font-size: 0.875rem;
		font-weight: 600;
		font-variant-numeric: tabular-nums;
		color: var(--text-primary);
	}
</style>
