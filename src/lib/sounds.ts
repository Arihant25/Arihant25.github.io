import { browser } from '$app/environment';

const TUDUM = '/audio/tudum.mp3';
const FLIP = '/audio/flip.mp3';

// Shared sounds, downloaded in full so they play instantly anywhere on the site.
const cache = new Map<string, { audio: HTMLAudioElement; loaded: Promise<void> }>();

function get(src: string) {
	let sound = cache.get(src);
	if (!sound) {
		const audio = new Audio();
		const loaded = fetch(src)
			.then((response) => response.blob())
			.then((blob) => {
				audio.src = URL.createObjectURL(blob);
			})
			.catch(() => {
				audio.src = src;
			});
		sound = { audio, loaded };
		cache.set(src, sound);
	}
	return sound;
}

// Warm the cache (called from the root layout so the files are ready
// before the user ever navigates to a page that plays them).
export function preloadSounds() {
	if (!browser) return;
	get(TUDUM);
	get(FLIP);
}

// Resolves with the audio once it is really playing, or null if it can't play
// (e.g. no user interaction yet).
async function play(src: string, volume: number): Promise<HTMLAudioElement | null> {
	if (!browser) return null;
	const { audio, loaded } = get(src);
	await loaded;
	audio.volume = volume;
	audio.currentTime = 0;
	try {
		await audio.play();
		return audio;
	} catch {
		return null;
	}
}

export const playTudum = () => play(TUDUM, 0.3);
/** Resolves once the tudum can play without a wait. */
export const tudumLoaded = () => get(TUDUM).loaded;
export const playFlip = () => play(FLIP, 1);

let clickContext: AudioContext | undefined;
let clickBuffer: AudioBuffer | undefined;

/** The ticking of a dial, one short click per step. Made here, because a file can't play twice at once. */
export async function playClicks(steps = 1) {
	if (!browser) return;
	const context = (clickContext ??= new AudioContext());
	if (context.state !== 'running') {
		const asked = performance.now();
		await context.resume().catch(() => {});
		// Too late to belong to the step that asked for it
		if (performance.now() - asked > 150) return;
	}

	if (!clickBuffer) {
		const { sampleRate } = context;
		clickBuffer = context.createBuffer(1, sampleRate * 0.03, sampleRate);
		const samples = clickBuffer.getChannelData(0);
		let snap = 0;
		for (let i = 0; i < samples.length; i++) {
			const time = i / sampleRate;
			// A sharp snap with the hiss taken off, on a short knock that gives it weight
			const noise = (Math.random() * 2 - 1) * Math.exp(-time / 0.0006);
			snap += (noise - snap) * (1 - Math.exp((-2 * Math.PI * 2500) / sampleRate));
			const body = Math.sin(2 * Math.PI * 1150 * time) * Math.exp(-time / 0.0018);
			samples[i] = 0.9 * snap + 0.6 * body;
		}
	}

	for (let i = 0; i < steps; i++) {
		const source = new AudioBufferSourceNode(context, { buffer: clickBuffer });
		source.connect(new GainNode(context, { gain: 0.35 })).connect(context.destination);
		source.start(context.currentTime + i * 0.035);
	}
}
