/** Podcast captions, stored next to each overview as overview.vtt. */

export interface Caption {
	start: number;
	end: number;
	/** 1 or 2, when the file says who is talking */
	host: number;
	text: string;
}

const seconds = (stamp: string) =>
	stamp.split(':').reduce((total, part) => total * 60 + parseFloat(part), 0);

export async function loadCaptions(slug: string): Promise<Caption[]> {
	const response = await fetch(`/research/papers/${slug}/overview.vtt`);
	if (!response.ok) return [];
	const captions: Caption[] = [];
	for (const block of (await response.text()).replace(/\r/g, '').split('\n\n')) {
		const match = block.match(/([\d:.]+) --> ([\d:.]+).*\n([\s\S]+)/);
		if (!match) continue;
		const voice = match[3].match(/^<v Host (\d)>/);
		captions.push({
			start: seconds(match[1]),
			end: seconds(match[2]),
			host: voice ? Number(voice[1]) : 1,
			text: match[3].replace(/<[^>]*>/g, '').trim()
		});
	}
	return captions;
}

export const captionAt = (captions: Caption[], time: number) =>
	captions.find((caption) => time >= caption.start && time < caption.end) ?? null;
