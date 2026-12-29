<script lang="ts">
	import type { PageData } from './$types';
	import { marked } from 'marked';
	import { optimized } from '$lib/images';

	let { data }: { data: PageData } = $props();
	const { project } = data;

	// Everything the viewer steps through, without showing a cover that is also a screenshot twice
	const images = [
		...new Set([project.coverImage, ...(project.screenshots ?? [])].filter((src) => !!src))
	] as string[];
	let selected: number | null = $state(null);
	// Width divided by height of each screenshot, known once it loads
	let ratios: Record<number, number> = $state({});
	const landscapes = $derived(Object.values(ratios).filter((r) => r > 1 && r <= 2.5).length);
	let loadingStates: Record<number, boolean> = $state({});

	function closeFullscreen() {
		selected = null;
	}

	function open(src: string) {
		selected = images.indexOf(src);
	}

	function step(by: number) {
		if (selected === null) return;
		selected = (selected + by + images.length) % images.length;
	}

	function handleKeydown(event: KeyboardEvent) {
		if (selected === null) return;
		if (event.key === 'Escape') closeFullscreen();
		else if (event.key === 'ArrowLeft') step(-1);
		else if (event.key === 'ArrowRight') step(1);
		else return;
		event.preventDefault();
	}

	function handleImageLoad(index: number, image: HTMLImageElement) {
		ratios[index] = image.naturalWidth / image.naturalHeight;
		loadingStates[index] = false;
	}

	function handleImageError(index: number) {
		loadingStates[index] = false;
	}

	// Initialize loading states for all screenshots
	$effect(() => {
		if (project.screenshots) {
			const initialLoadingStates: Record<number, boolean> = {};
			project.screenshots.forEach((_, index) => {
				initialLoadingStates[index] = true;
			});
			loadingStates = initialLoadingStates;
		}
	});

	const softwareSchema = {
		'@context': 'https://schema.org',
		'@type': 'SoftwareApplication',
		name: project.name,
		description: project.shortDescription,
		url: project.deployedUrl ?? `https://arihant25.github.io/code/${project.slug}`,
		author: {
			'@type': 'Person',
			name: 'Arihant',
			url: 'https://arihant25.github.io'
		},
		...(project.technologies && { applicationCategory: project.technologies.join(', ') }),
		...(project.year && { dateCreated: String(project.year) })
	};
</script>

<svelte:head>
	<title>{project.name} | Arihant</title>
	<meta name="description" content={project.shortDescription} />
	<link rel="canonical" href="https://arihant25.github.io/code/{project.slug}" />
	<meta property="og:title" content="{project.name} | Arihant's Corner" />
	<meta property="og:description" content={project.shortDescription} />
	<meta property="og:type" content="website" />
	<meta property="og:url" content="https://arihant25.github.io/code/{project.slug}" />
	<meta property="og:image" content="https://arihant25.github.io{project.coverImage}" />
	<meta name="twitter:title" content="{project.name} | Arihant's Corner" />
	<meta name="twitter:description" content={project.shortDescription} />
	<meta name="twitter:image" content="https://arihant25.github.io{project.coverImage}" />
	{@html `<script type="application/ld+json">${JSON.stringify(softwareSchema)}</script>`}
</svelte:head>

<svelte:window onkeydown={handleKeydown} />

<div>
	<!-- Back Navigation -->
	<div class="mx-auto max-w-7xl px-5 pt-20 pb-12 sm:px-6 lg:px-8">
		<div class="mb-8">
			<a
				href="/code"
				class="group inline-flex items-center space-x-2 text-gray-600 transition-colors duration-200 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-200"
			>
				<svg
					class="h-4 w-4 transition-transform group-hover:-translate-x-1"
					fill="none"
					stroke="currentColor"
					viewBox="0 0 24 24"
				>
					<path
						stroke-linecap="round"
						stroke-linejoin="round"
						stroke-width="2"
						d="M10 19l-7-7m0 0l7-7m-7 7h18"
					></path>
				</svg>
				<span class="text-sm font-medium">Back to Projects</span>
			</a>
		</div>
	</div>

	<!-- Hero Section -->
	<div class="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
		<div class="mb-16 grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-12">
			<!-- Left Column - Hero Content -->
			<div>
				<div class="mb-8">
					<h1 class="font-ibm-plex-serif mb-4 text-6xl leading-tight font-bold">
						{project.name}<span class="orange">.</span>
					</h1>
					<p class="max-w-2xl text-xl leading-relaxed font-light">
						{project.shortDescription}
					</p>
				</div>

				<!-- Project Meta Info -->
				<div class="mb-12 flex flex-wrap items-center gap-6 text-lg">
					<div class="flex items-center space-x-2">
						<span class="font-semibold text-gray-900 dark:text-gray-200">Year:</span>
						<span class="font-light">{project.year}</span>
					</div>

					{#if project.technologies && project.technologies.length > 0}
						<div class="flex items-center space-x-3">
							<span class="font-semibold">Built with:</span>
							<div class="flex flex-wrap gap-2">
								{#each project.technologies as tech}
									<span
										class="rounded-lg bg-orange-100 px-3 py-1 text-sm font-medium text-orange-800"
									>
										{tech}
									</span>
								{/each}
							</div>
						</div>
					{/if}
				</div>

				<!-- Action Links -->
				<div class="flex flex-wrap gap-4">
					{#if project.deployedUrl}
						<a
							href={project.deployedUrl}
							target="_blank"
							rel="noopener noreferrer"
							class="group inline-flex items-center space-x-2 rounded-lg bg-orange-600 px-6 py-3 font-semibold text-white transition-all duration-200 hover:bg-orange-700 hover:shadow-lg"
						>
							<span>View Live Project</span>
							<svg
								class="h-4 w-4 transition-transform group-hover:translate-x-1"
								fill="none"
								stroke="currentColor"
								viewBox="0 0 24 24"
							>
								<path
									stroke-linecap="round"
									stroke-linejoin="round"
									stroke-width="2"
									d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
								></path>
							</svg>
						</a>
					{/if}
					{#if project.codeUrl}
						<a
							href={project.codeUrl}
							target="_blank"
							rel="noopener noreferrer"
							class="group inline-flex items-center space-x-2 rounded-lg border-2 border-gray-300 px-6 py-3 font-semibold transition-all duration-200 hover:border-gray-400 hover:shadow-md dark:border-gray-600 dark:hover:border-gray-500"
						>
							<svg class="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
								<path
									d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"
								/>
							</svg>
							<span>View Source Code</span>
						</a>
					{/if}
				</div>
			</div>

			<!-- Right Column - Cover Image -->
			{#if project.coverImage}
				<div class="order-first lg:order-last">
					<div
						class="cursor-pointer overflow-hidden rounded-2xl shadow-2xl"
						onclick={() => open(project.coverImage)}
						onkeydown={(e) => e.key === 'Enter' && open(project.coverImage)}
						role="button"
						tabindex="0"
						aria-label="View {project.name} cover image in fullscreen"
					>
						<img
							src={optimized(project.coverImage)}
							alt={project.name}
							class="max-h-[70svh] w-full object-contain"
							fetchpriority="high"
						/>
					</div>
				</div>
			{/if}
		</div>
	</div>

	<!-- Project Description -->
	<div class="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
		<div class="mb-16">
			<h2 class="mb-6 text-3xl font-bold">About this project</h2>
			<div class="max-w-none">
				<div
					class="project-description prose prose-lg prose-orange dark:prose-invert max-w-none text-justify font-light"
				>
					{@html marked.parse(project.description)}
				</div>
			</div>
		</div>

		<!-- Screenshots Section -->
		{#if project.screenshots && project.screenshots.length > 0}
			<div class="mb-16">
				<h2 class="mb-8 text-3xl font-bold">Screenshots</h2>
				<div class="flex flex-wrap items-center justify-center gap-6 md:gap-8">
					{#each project.screenshots as screenshot, index}
						<div
							class="shot relative cursor-pointer overflow-hidden rounded-xl shadow-lg transition-transform duration-300 hover:scale-[1.02]"
							class:strip={ratios[index] > 2.5}
							class:paired={landscapes > 1 && ratios[index] > 1 && ratios[index] <= 2.5}
							style:--ratio={ratios[index]}
							onclick={() => open(screenshot)}
							onkeydown={(e) => e.key === 'Enter' && open(screenshot)}
							role="button"
							tabindex="0"
							aria-label="View screenshot {index + 1} of {project.name} in fullscreen"
						>
							<!-- Loading placeholder -->
							{#if loadingStates[index]}
								<div
									class="loading-placeholder animate-pulse rounded-xl bg-gradient-to-br from-gray-200 to-gray-300"
								>
									<div class="flex h-64 w-full items-center justify-center md:h-80">
										<div class="loading-spinner"></div>
									</div>
								</div>
							{/if}

							<!-- Actual image -->
							<img
								src={optimized(screenshot)}
								alt="Screenshot {index + 1} of {project.name}"
								class="block h-full w-full"
								class:opacity-0={loadingStates[index]}
								class:opacity-100={!loadingStates[index]}
								loading="lazy"
								decoding="async"
								onload={(e) => handleImageLoad(index, e.currentTarget as HTMLImageElement)}
								onerror={() => handleImageError(index)}
							/>
						</div>
					{/each}
				</div>
			</div>
		{/if}

		<!-- Fullscreen Image Modal -->
		{#if selected !== null}
			<div
				class="bg-opacity-75 fixed inset-0 z-50 flex items-center justify-center bg-black"
				onclick={closeFullscreen}
				onkeydown={() => {}}
				role="dialog"
				aria-modal="true"
				tabindex="-1"
			>
				<img
					src={optimized(images[selected])}
					alt="{project.name}, image {selected + 1} of {images.length}"
					class="object-contain"
				/>
				{#if images.length > 1}
					<button
						onclick={(e) => {
							e.stopPropagation();
							step(-1);
						}}
						class="viewer-arrow left-3 md:left-6"
						aria-label="Previous image"
					>
						<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
					</button>
					<button
						onclick={(e) => {
							e.stopPropagation();
							step(1);
						}}
						class="viewer-arrow right-3 md:right-6"
						aria-label="Next image"
					>
						<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
					</button>
				{/if}
				<button
					onclick={(e) => {
						e.stopPropagation();
						closeFullscreen();
					}}
					class="absolute top-4 right-4 text-3xl font-bold text-white"
					aria-label="Close fullscreen image"
				>
					&times;
				</button>
			</div>
		{/if}
	</div>
</div>

<style>
	/* Ensure the modal image doesn't exceed viewport and maintains aspect ratio */
	.fixed img {
		max-height: 90vh; /* Adjust as needed */
		max-width: 90vw; /* Adjust as needed */
	}

	/* Whole screenshots always fit on screen, so phone ones sit side by side */
	.shot {
		--fit: calc(var(--ratio, 1.6) * min(70svh, 40rem));
		width: min(100%, var(--fit), 56rem);
		aspect-ratio: var(--ratio, 1.6);
	}

	/* Very wide, thin ones need the full width to be readable */
	.shot.strip {
		width: 100%;
		border-radius: 0.5rem;
	}

	/* Two or more landscape ones go two to a row */
	@media (min-width: 768px) {
		.shot.paired {
			width: min(calc(50% - 1rem), var(--fit));
		}
	}

	.viewer-arrow {
		position: absolute;
		top: 50%;
		display: grid;
		width: 3rem;
		height: 3rem;
		place-items: center;
		transform: translateY(-50%);
		border-radius: 50%;
		background: rgba(30, 30, 30, 0.75);
		color: #fff;
		cursor: pointer;
		transition: background 0.2s;
	}

	/* On phones the picture fills the width, so the arrows go below it */
	@media (max-width: 767px) {
		.viewer-arrow {
			top: auto;
			bottom: 1.5rem;
			transform: none;
		}
	}

	.viewer-arrow:hover,
	.viewer-arrow:focus-visible {
		background: #ff5722;
	}

	.viewer-arrow svg {
		width: 1.5rem;
		height: 1.5rem;
		fill: none;
		stroke: currentColor;
		stroke-width: 2.5;
		stroke-linecap: round;
		stroke-linejoin: round;
	}

	/* Loading placeholder styles */
	.loading-placeholder {
		position: absolute;
		top: 0;
		left: 0;
		right: 0;
		bottom: 0;
		display: flex;
		align-items: center;
		justify-content: center;
	}

	/* Loading spinner */
	.loading-spinner {
		width: 32px;
		height: 32px;
		border: 3px solid #f3f4f6;
		border-top: 3px solid #ea580c;
		border-radius: 50%;
		animation: spin 0.8s cubic-bezier(0.68, -0.55, 0.265, 1.55) infinite;
	}

	@keyframes spin {
		0% {
			transform: rotate(0deg);
		}
		100% {
			transform: rotate(360deg);
		}
	}

	/* Smooth transition for image visibility */
	img {
		transition: opacity 0.3s ease-in-out;
	}

	/* Shimmer animation for placeholder */
	@keyframes shimmer {
		0% {
			background-position: -468px 0;
		}
		100% {
			background-position: 468px 0;
		}
	}

	.loading-placeholder::before {
		content: '';
		position: absolute;
		top: 0;
		left: 0;
		right: 0;
		bottom: 0;
		background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.4), transparent);
		background-size: 468px 100%;
		animation: shimmer 1.2s ease-in-out infinite;
	}
</style>
