import { goto } from '$app/navigation';
import { playTudum, tudumLoaded } from '$lib/sounds';
import { hapticTudum } from '$lib/haptics';

/*
 * Opens a paper like a Netflix title, timed to tudum.mp3. The poster slams onto a black screen
 * on the "tu" and jolts on the "dum", then the camera dives through it into streaks of light in the poster's own
 * colours while the sound swells, and the paper's page comes up as it fades.
 */

// Milliseconds into tudum.mp3. TU, DUM and SWELL are where the sound peaks.
const TU = 310;
const DUM = 410;
const LOAD_PAGE = 540; // while the poster holds still, so a slow frame can't show
const SWELL = 750;
const REVEAL = 2050;
/** How long to hold the intro for a sound that is still downloading */
const SOUND_WAIT = 2000;
const END = 2650;

const STREAKS = 260;
const COLOURS = 28;

let active = false;

/** True while a poster is opening, so the page it opens doesn't repeat the tudum. */
export const isPosterIntroActive = () => active;

const wait = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));
const clamp = (n: number) => Math.min(1, Math.max(0, n));

/** The poster's most vivid colours, brightened until they read as light. */
function posterColours(image: HTMLImageElement): [number, number, number][] {
	const canvas = document.createElement('canvas');
	canvas.width = 24;
	canvas.height = 36;
	const ctx = canvas.getContext('2d', { willReadFrequently: true })!;
	ctx.drawImage(image, 0, 0, 24, 36);
	const { data } = ctx.getImageData(0, 0, 24, 36);

	const pixels = [];
	for (let i = 0; i < data.length; i += 4) {
		const rgb = [data[i], data[i + 1], data[i + 2]];
		const max = Math.max(...rgb, 1);
		const saturation = (max - Math.min(...rgb)) / max;
		pixels.push({ rgb, max, score: (0.25 + saturation) * Math.sqrt(max / 255) });
	}
	pixels.sort((a, b) => b.score - a.score);

	// Spread the picks over the best third so one colour can't take every streak
	const pool = pixels.slice(0, Math.floor(pixels.length / 3));
	return Array.from({ length: COLOURS }, (_, i) => {
		const { rgb, max } = pool[Math.floor((i / COLOURS) * pool.length)];
		return rgb.map((c) => {
			const bright = (c / max) * 255;
			return Math.max(0, Math.round(255 - (255 - bright) * 1.5));
		}) as [number, number, number];
	});
}

/** A soft vertical streak with a hot core, drawn once per colour and then stretched. */
function streakSprite([r, g, b]: [number, number, number]) {
	const canvas = document.createElement('canvas');
	canvas.width = 32;
	canvas.height = 256;
	const ctx = canvas.getContext('2d')!;
	const across = ctx.createLinearGradient(0, 0, 32, 0);
	across.addColorStop(0, `rgba(${r},${g},${b},0)`);
	across.addColorStop(0.35, `rgba(${r},${g},${b},.55)`);
	across.addColorStop(0.5, `rgba(${(r + 255) >> 1},${(g + 255) >> 1},${(b + 255) >> 1},1)`);
	across.addColorStop(0.65, `rgba(${r},${g},${b},.55)`);
	across.addColorStop(1, `rgba(${r},${g},${b},0)`);
	ctx.fillStyle = across;
	ctx.fillRect(0, 0, 32, 256);

	// Fade both ends
	ctx.globalCompositeOperation = 'destination-in';
	const along = ctx.createLinearGradient(0, 0, 0, 256);
	along.addColorStop(0, 'rgba(0,0,0,0)');
	along.addColorStop(0.3, '#000');
	along.addColorStop(0.7, '#000');
	along.addColorStop(1, 'rgba(0,0,0,0)');
	ctx.fillStyle = along;
	ctx.fillRect(0, 0, 32, 256);
	return canvas;
}

/** Fly the camera through a field of streaks. Returns a function that draws one moment of it. */
function lightField(canvas: HTMLCanvasElement, image: HTMLImageElement, posterWidth: number) {
	const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
	const width = (canvas.width = Math.round(window.innerWidth * dpr));
	const height = (canvas.height = Math.round(window.innerHeight * dpr));
	const ctx = canvas.getContext('2d')!;
	const sprites = posterColours(image).map(streakSprite);
	const streaks = Array.from({ length: STREAKS }, (_, i) => ({
		x: (Math.random() - 0.5) * posterWidth * dpr * 1.1,
		z: 0.35 + Math.random() * 3.2,
		w: (1.5 + Math.random() * 5) * dpr,
		h: 0.35 + Math.random() * 0.5,
		sprite: sprites[i % sprites.length]
	}));

	return (time: number) => {
		ctx.clearRect(0, 0, width, height);
		if (time < SWELL) return;
		const t = (time - SWELL) / (END - SWELL);
		const camera = 3.7 * Math.pow(t, 1.5);
		ctx.globalCompositeOperation = 'lighter';
		for (const streak of streaks) {
			const z = streak.z - camera;
			if (z < 0.02) continue;
			const w = Math.min((streak.w * 2.4) / z, width * 0.12);
			const h = (height * streak.h) / Math.min(z, 1.2);
			const x = width / 2 + streak.x / z;
			if (x + w < 0 || x - w > width) continue;
			ctx.globalAlpha =
				clamp((time - SWELL) / 250) * clamp(1.5 / (z + 0.6)) * clamp(z / 0.12) * 0.85;
			ctx.drawImage(streak.sprite, x - w / 2, height / 2 - h / 2, w, h);
		}
		ctx.globalAlpha = 1;
	};
}

const PAGE_KEYS = [
	' ',
	'Enter',
	'Tab',
	'ArrowUp',
	'ArrowDown',
	'PageUp',
	'PageDown',
	'Home',
	'End'
];

/** Ignore taps, clicks and scrolling, so nothing disturbs the intro. Returns a function that lets go. */
function lockPage() {
	const block = (event: Event) => {
		if (event instanceof KeyboardEvent && !PAGE_KEYS.includes(event.key)) return;
		if (event.cancelable) event.preventDefault();
		event.stopPropagation();
	};
	const events = [
		'wheel',
		'touchstart',
		'touchmove',
		'mousedown',
		'click',
		'contextmenu',
		'keydown'
	];
	events.forEach((name) => window.addEventListener(name, block, { passive: false, capture: true }));

	// Turns off the scrollbar too, but keeps its space so the page doesn't shift
	const { style } = document.documentElement;
	const { overflow, scrollbarGutter } = style;
	if (window.innerWidth > document.documentElement.clientWidth) style.scrollbarGutter = 'stable';
	style.overflow = 'hidden';

	return () => {
		events.forEach((name) => window.removeEventListener(name, block, { capture: true }));
		style.overflow = overflow;
		style.scrollbarGutter = scrollbarGutter;
	};
}

export async function openPoster(slug: string, poster: HTMLElement) {
	if (active) return;
	const url = `/research/${slug}`;

	if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
		await goto(url);
		return;
	}

	active = true;
	const unlockPage = lockPage();

	const overlay = document.createElement('div');
	overlay.setAttribute('aria-hidden', 'true');
	overlay.style.cssText = 'position:fixed;inset:0;z-index:1000;overflow:hidden;touch-action:none';
	const backdrop = document.createElement('div');
	backdrop.style.cssText = 'position:absolute;inset:0;background:#000';
	const canvas = document.createElement('canvas');
	canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%';
	const image = document.createElement('img');
	image.alt = '';
	image.src = `/research/papers/${slug}/_opt/cover.webp`;

	// Where the poster lands on the hit
	const height = Math.min(window.innerHeight * 0.74, window.innerWidth * 0.78 * 1.5);
	const width = height / 1.5;
	image.style.cssText = `position:absolute;left:50%;top:50%;width:${width}px;height:${height}px;margin:${-height / 2}px 0 0 ${-width / 2}px;object-fit:cover;will-change:transform,opacity`;
	overlay.append(backdrop, canvas, image);

	let frame = 0;
	try {
		// Do all the slow work first, so nothing holds the picture up once the sound starts
		const [soundReady] = await Promise.all([
			Promise.race([tudumLoaded().then(() => true), wait(SOUND_WAIT).then(() => false)]),
			image.decode().catch(() => {})
		]);
		const draw = lightField(canvas, image, width);
		const from = poster.getBoundingClientRect();
		const dx = from.left + from.width / 2 - window.innerWidth / 2;
		const dy = from.top + from.height / 2 - window.innerHeight / 2;

		const at = (ms: number) => ms / SWELL;
		const slam: Keyframe[] = [
			{
				transform: `translate(${dx}px, ${dy}px) scale(${from.width / width})`,
				easing: 'cubic-bezier(0.6, 0, 0.9, 0.6)'
			},
			{ transform: 'scale(1.09)', offset: at(TU), easing: 'ease-out' },
			{ transform: 'scale(1.01)', offset: at(DUM - 15), easing: 'ease-in' },
			{ transform: 'scale(1.06)', offset: at(DUM), easing: 'cubic-bezier(0.1, 0.8, 0.3, 1)' },
			{ transform: 'scale(1)', offset: at(DUM + 130), easing: 'linear' },
			{ transform: 'scale(1.02)' }
		];
		const dive: Keyframe[] = [
			{ transform: 'scale(1.02)', opacity: 1, easing: 'cubic-bezier(0.7, 0, 0.9, 0.5)' },
			{ opacity: 1, offset: 0.45 },
			{ transform: 'scale(7)', opacity: 0 }
		];
		// Paused, because the audio's clock moves them
		const animations = [
			backdrop.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 220, fill: 'both' }),
			image.animate(slam, { duration: SWELL, fill: 'both' }),
			image.animate(dive, { delay: SWELL, duration: 620, fill: 'forwards' })
		];
		animations.forEach((animation) => animation.pause());
		document.body.append(overlay);
		poster.style.visibility = 'hidden';

		const audio = soundReady ? await Promise.race([playTudum(), wait(250).then(() => null)]) : null;
		hapticTudum();

		// audio.currentTime moves in steps, so run on a smooth clock and correct it when it drifts
		let start = performance.now() - (audio ? audio.currentTime * 1000 : 0);
		const clock = () => {
			const now = performance.now();
			if (audio && !audio.paused) {
				const heard = audio.currentTime * 1000;
				if (Math.abs(heard - (now - start)) > 20) start = now - heard;
			}
			return now - start;
		};
		let loadPage = () => {};
		const loading = new Promise<void>((resolve) => (loadPage = resolve));
		const played = new Promise<void>((resolve) => {
			const tick = () => {
				const time = clock();
				animations.forEach((animation) => (animation.currentTime = time));
				draw(time);
				if (time >= LOAD_PAGE) loadPage();
				if (time >= REVEAL) resolve();
				frame = requestAnimationFrame(tick);
			};
			tick();
		});

		// Load the page behind the black screen
		const page = loading.then(() => goto(url));
		await Promise.all([page, played]);

		const target = document.querySelector<HTMLElement>('[data-poster-target]');
		target?.animate([{ transform: 'scale(1.12)' }, { transform: 'none' }], {
			duration: 900,
			easing: 'cubic-bezier(0.1, 0.8, 0.2, 1)'
		});
		await overlay.animate([{ opacity: 1 }, { opacity: 0 }], {
			duration: END - REVEAL,
			easing: 'ease-in-out',
			fill: 'forwards'
		}).finished;
	} finally {
		cancelAnimationFrame(frame);
		poster.style.visibility = '';
		overlay.remove();
		unlockPage();
		active = false;
	}
}
