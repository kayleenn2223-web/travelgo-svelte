<script>
	import { onMount } from 'svelte';
	import { fade } from 'svelte/transition';
	import { amenityHighlights, guestReviews, ratingBreakdown } from '#lib/data/lodges.js';
	import { onVisible, reveal, sectionCrossfade } from '#lib/utils/reveal.js';

	/**
	 * Section 4: Detail View, Photo Mosaic, Guest Reviews & Sticky Booking Card
	 * Features scroll-driven section crossfade, parallax forest backdrop,
	 * `duration-700` hover zoom with inner gold shadow glow on the 5-image mosaic,
	 * horizontal snap gallery controls, and a reactive reservation calculator.
	 */

	/**
	 * @type {{
	 *   lodge: import('#lib/data/lodges.js').Lodge,
	 *   isFavorite: boolean,
	 *   onToggleFavorite: (id: string) => void
	 * }}
	 */
	let { lodge, isFavorite = false, onToggleFavorite = () => {} } = $props();

	let scrollY = $state(0);
	let reducedMotion = $state(false);
	/** @type {HTMLElement | undefined} */
	let headerDividerEl = $state();

	let checkinDate = $state('2026-10-14');
	let checkoutDate = $state('2026-10-18');
	let selectedGuests = $state(2);
	let checkoutConfirmed = $state(false);
	let shareCopied = $state(false);

	let lightboxOpen = $state(false);
	let lightboxIndex = $state(0);
	// Controls the staggered star pop-in & left-to-right gold progress bar expansion on scroll.
	let reviewsVisible = $state(false);

	onMount(() => {
		reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
	});

	// Subtle parallax for the Section 4 atmospheric forest backdrop.
	let backdropParallax = $derived.by(() => {
		scrollY;
		if (reducedMotion || !headerDividerEl || typeof window === 'undefined') return 0;
		const rect = headerDividerEl.getBoundingClientRect();
		const viewportCenter = window.innerHeight / 2;
		const elCenter = rect.top + rect.height / 2;
		const normalized = (viewportCenter - elCenter) / window.innerHeight;
		return Math.max(-42, Math.min(42, normalized * 56));
	});

	let nights = $derived.by(() => {
		const start = new Date(checkinDate);
		const end = new Date(checkoutDate);
		const diff = Math.round((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
		return Number.isNaN(diff) || diff < 1 ? 1 : diff;
	});

	const cleaningFee = 85;
	const serviceFee = 145;

	let nightsSubtotal = $derived(nights * lodge.price);
	let totalPrice = $derived(nightsSubtotal + cleaningFee + serviceFee);

	$effect(() => {
		lodge.id;
		checkoutConfirmed = false;
	});

	async function handleShare() {
		try {
			if (navigator?.clipboard) {
				await navigator.clipboard.writeText(window.location.href);
			}
		} catch {
			// Fallback confirmation badge still displays when clipboard is unavailable.
		}
		shareCopied = true;
		setTimeout(() => {
			shareCopied = false;
		}, 2200);
	}

	/** @param {number} index */
	function openLightbox(index = 0) {
		lightboxIndex = index;
		lightboxOpen = true;
	}

	/** @param {KeyboardEvent} event */
	function handleKeydown(event) {
		if (!lightboxOpen) return;
		if (event.key === 'Escape') lightboxOpen = false;
		if (event.key === 'ArrowRight') {
			lightboxIndex = (lightboxIndex + 1) % lodge.gallery.length;
		}
		if (event.key === 'ArrowLeft') {
			lightboxIndex = (lightboxIndex - 1 + lodge.gallery.length) % lodge.gallery.length;
		}
	}
</script>

<svelte:window bind:scrollY onkeydown={handleKeydown} />

<section
	id="lodge-detail"
	use:sectionCrossfade
	class="relative w-full bg-obsidian border-t border-white/10 pb-24 overflow-x-clip"
>
	<!-- Top Atmospheric Parallax Divider + Property Header & 5-Image Mosaic -->
	<div bind:this={headerDividerEl} class="relative w-full pt-20 pb-10 overflow-hidden">
		<div
			class="absolute inset-x-0 top-0 h-[380px] overflow-hidden will-change-transform pointer-events-none"
		>
			<img
				src={lodge.image}
				alt=""
				aria-hidden="true"
				style="transform: translate3d(0, {backdropParallax}px, 0) scale(1.14);"
				class="w-full h-full object-cover object-center opacity-40"
			/>
		</div>
		<div
			class="absolute inset-x-0 top-0 h-[380px] bg-gradient-to-b from-obsidian/70 via-forest-obsidian/80 to-obsidian pointer-events-none"
		></div>

		<div class="relative z-10 max-w-7xl w-full mx-auto px-6 sm:px-8 flex flex-col gap-7">
			<!-- Property Title & Action Buttons -->
			<div class="flex flex-col md:flex-row md:items-end justify-between gap-4">
				<div use:reveal={{ direction: 'left', delay: 40 }} class="flex flex-col gap-2">
					<span class="font-label text-[11px] uppercase tracking-[2.2px] font-medium text-gold">
						Featured Sanctuary Detail
					</span>
					<h2
						class="font-display text-[30px] leading-[36px] md:text-[46px] md:leading-[52px] tracking-[-0.5px] font-medium text-soft-white text-balance"
					>
						{lodge.name}
					</h2>
					<div
						class="flex flex-wrap items-center gap-3 font-body text-[14px] font-light text-dark-on-surface-variant"
					>
						<span class="inline-flex items-center gap-1 text-soft-white font-medium tabular-nums">
							<span
								class="material-symbols-outlined text-[15px] text-gold icon-filled"
								aria-hidden="true"
							>
								star
							</span>
							{lodge.rating.toFixed(1)} / 5.0
						</span>
						<span class="text-white/25">·</span>
						<a href="#reviews" class="underline decoration-gold/40 hover:text-gold-light tabular-nums">
							{lodge.reviewCount} reviews
						</a>
						<span class="text-white/25">·</span>
						<span class="inline-flex items-center gap-1">
							<span class="material-symbols-outlined text-[15px] text-gold" aria-hidden="true">
								location_on
							</span>
							{lodge.location}
						</span>
					</div>
				</div>

				<div use:reveal={{ direction: 'right', delay: 120 }} class="flex items-center gap-2.5">
					<button
						type="button"
						onclick={handleShare}
						class="inline-flex items-center gap-1.5 rounded-lg px-4 py-2 border border-white/15 bg-obsidian/70 backdrop-blur-xl font-label text-xs font-medium text-soft-white hover:border-gold/40 transition-colors cursor-pointer"
					>
						<span class="material-symbols-outlined text-[15px] text-gold" aria-hidden="true">
							{shareCopied ? 'check' : 'ios_share'}
						</span>
						<span>{shareCopied ? 'Link Copied' : 'Share'}</span>
					</button>

					<button
						type="button"
						aria-pressed={isFavorite}
						onclick={() => onToggleFavorite(lodge.id)}
						class="inline-flex items-center gap-1.5 rounded-lg px-4 py-2 border bg-obsidian/70 backdrop-blur-xl font-label text-xs font-medium hover:border-gold/50 transition-colors cursor-pointer {isFavorite
							? 'text-gold border-gold/50'
							: 'text-soft-white border-white/15'}"
					>
						<span
							class="material-symbols-outlined text-[15px] {isFavorite
								? 'icon-filled text-gold'
								: 'icon-outlined'}"
							aria-hidden="true"
						>
							favorite
						</span>
						<span>{isFavorite ? 'Saved' : 'Save'}</span>
					</button>
				</div>
			</div>

			<!-- 5-Image Photo Mosaic (700ms hover zoom + inner gold glow) -->
			<div
				use:reveal={{ delay: 100 }}
				class="relative grid grid-cols-1 md:grid-cols-4 md:grid-rows-2 gap-2.5 h-[340px] sm:h-[450px] rounded-2xl overflow-hidden border border-gold/20 shadow-[0_24px_60px_rgba(0,0,0,0.75)]"
			>
				{#each lodge.gallery.slice(0, 5) as photo, idx}
					<button
						type="button"
						onclick={() => openLightbox(idx)}
						aria-label="Inspect photo {idx + 1} of {lodge.name}"
						class="group relative overflow-hidden bg-dark-surface-container-high cursor-pointer {idx ===
						0
							? 'md:col-span-2 md:row-span-2 h-full'
							: 'hidden md:block h-full'}"
					>
						<img
							src={photo}
							alt="{lodge.name} — view {idx + 1}"
							loading="lazy"
							class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
						/>
						<div
							class="absolute inset-0 pointer-events-none transition-shadow duration-700 group-hover:shadow-[inset_0_0_48px_rgba(197,160,89,0.22)]"
						></div>
					</button>
				{/each}

				<button
					type="button"
					onclick={() => openLightbox(0)}
					class="absolute bottom-4 right-4 inline-flex items-center gap-2 rounded-lg px-4 py-2.5 bg-obsidian/80 backdrop-blur-xl text-soft-white border border-gold/30 shadow-xl font-label text-xs font-medium tracking-wide hover:border-gold hover:text-gold-light transition-all duration-200 cursor-pointer"
				>
					<span class="material-symbols-outlined text-[16px] text-gold" aria-hidden="true">
						grid_view
					</span>
					<span>Show all photos</span>
				</button>
			</div>
		</div>
	</div>

	<!-- Two-Column Detailed Content & Sticky Reservation Sidebar -->
	<div class="max-w-7xl w-full mx-auto px-6 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
		<!-- Left Column -->
		<div class="lg:col-span-7 flex flex-col gap-9">
			<!-- Host Details -->
			<div
				use:reveal={{ direction: 'left', delay: 60 }}
				class="pb-7 border-b border-white/10 flex items-center justify-between gap-4"
			>
				<div class="flex flex-col gap-1">
					<h3 class="font-headline text-[26px] leading-[34px] font-medium text-soft-white">
						Entire chalet hosted by Sylvan Living
					</h3>
					<p class="font-body text-[15px] font-light text-dark-on-surface-variant">
						{lodge.guests} Guests · {lodge.bedrooms}
						{lodge.bedrooms === 1 ? 'Bedroom' : 'Bedrooms'} · {lodge.beds}
						{lodge.beds === 1 ? 'Bed' : 'Beds'} · {lodge.baths} Baths
					</p>
				</div>
				<div
					class="w-12 h-12 rounded-full bg-gradient-to-br from-[#c5a059] to-[#9f7c3c] text-obsidian flex items-center justify-center font-headline text-xl font-semibold shrink-0 shadow-[0_0_20px_rgba(197,160,89,0.28)]"
					aria-hidden="true"
				>
					SL
				</div>
			</div>

			<!-- About Sanctuary & Suites -->
			<div
				id="about-sanctuary"
				class="pb-7 border-b border-white/10 flex flex-col gap-5 scroll-mt-24"
			>
				<h3
					use:reveal={{ direction: 'left', delay: 60 }}
					class="font-headline text-[24px] leading-[30px] font-medium text-soft-white"
				>
					About This Sanctuary
				</h3>
				<p
					use:reveal={{ direction: 'right', delay: 130 }}
					class="font-body text-[15px] leading-[26px] font-light text-dark-on-surface-variant text-pretty max-w-prose"
				>
					{lodge.description}
				</p>

				<div class="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
					{#each lodge.suites as suite, idx}
						<div
							use:reveal={{ direction: idx % 2 === 0 ? 'left' : 'right', delay: 140 + idx * 90 }}
							class="rounded-xl bg-forest-obsidian/45 backdrop-blur-lg border border-white/10 hover:border-gold/30 transition-colors p-4 flex flex-col gap-1.5"
						>
							<span class="material-symbols-outlined text-xl text-gold mb-1" aria-hidden="true">
								{suite.icon}
							</span>
							<h4 class="font-title text-sm font-bold text-soft-white">{suite.title}</h4>
							<p class="font-body text-[13px] font-light text-dark-on-surface-variant">
								{suite.detail}
							</p>
						</div>
					{/each}
				</div>
			</div>

			<!-- Luxury Amenities -->
			<div class="pb-7 border-b border-white/10 flex flex-col gap-5">
				<h3
					use:reveal={{ direction: 'left', delay: 60 }}
					class="font-headline text-[24px] leading-[30px] font-medium text-soft-white"
				>
					What This Place Offers
				</h3>
				<div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
					{#each amenityHighlights as item, idx}
						<div
							use:reveal={{ direction: idx % 2 === 0 ? 'left' : 'right', delay: 80 + idx * 50 }}
							class="flex items-center gap-3 text-dark-on-surface"
						>
							<span class="material-symbols-outlined text-xl text-gold" aria-hidden="true">
								{item.icon}
							</span>
							<span class="font-body text-[15px] font-light">{item.label}</span>
						</div>
					{/each}
				</div>
			</div>

			<!-- Guest Rating Breakdown & Reviews (Triggered when entering viewport) -->
			<div
				id="reviews"
				use:onVisible={{ callback: () => (reviewsVisible = true) }}
				class="flex flex-col gap-6 scroll-mt-24"
			>
				<div class="flex items-center gap-2.5">
					<span
						style="--pop-delay: 40ms;"
						class="material-symbols-outlined text-[22px] text-gold icon-filled {reviewsVisible
							? 'review-pop-visible'
							: 'review-pop-hidden'}"
						aria-hidden="true"
					>
						star
					</span>
					<h3
						use:reveal={{ direction: 'left', delay: 60 }}
						class="font-headline text-[24px] leading-[30px] font-medium text-soft-white tabular-nums"
					>
						<span
							style="--pop-delay: 120ms;"
							class="inline-block {reviewsVisible ? 'review-pop-visible' : 'review-pop-hidden'}"
						>
							{lodge.rating.toFixed(1)}
						</span>
						· {lodge.reviewCount} Guest Reviews
					</h3>
				</div>

				<!-- Expanding Gold Progress Lines (width: 0% -> target% left-to-right) -->
				<div class="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3">
					{#each ratingBreakdown as metric, idx}
						<div class="flex items-center justify-between gap-4">
							<span class="font-body text-[13px] font-light text-dark-on-surface-variant">
								{metric.label}
							</span>
							<div class="flex items-center gap-2.5 w-36">
								<div class="flex-1 h-1.5 rounded-full bg-white/10 overflow-hidden">
									<div
										style="width: {reviewsVisible ? metric.width : '0%'}; transition: width 900ms cubic-bezier(0.22, 1, 0.36, 1) {idx * 120}ms;"
										class="h-full bg-gradient-to-r from-[#c5a059] to-[#e2c58d] rounded-full shadow-[0_0_10px_rgba(197,160,89,0.35)]"
									></div>
								</div>
								<span
									style="--pop-delay: {220 + idx * 110}ms;"
									class="font-mono text-[11px] font-medium text-gold-light tabular-nums {reviewsVisible
										? 'review-pop-visible'
										: 'review-pop-hidden'}"
								>
									{metric.score}
								</span>
							</div>
						</div>
					{/each}
				</div>

				<div class="grid grid-cols-1 md:grid-cols-2 gap-4">
					{#each guestReviews as review, idx (review.id)}
						<article
							use:reveal={{ direction: idx % 2 === 0 ? 'left' : 'right', delay: 140 + idx * 100 }}
							class="rounded-xl bg-forest-obsidian/45 backdrop-blur-lg border border-white/10 p-5 flex flex-col gap-3"
						>
							<div class="flex items-center justify-between gap-2">
								<div class="flex items-center gap-3">
									<div
										class="w-9 h-9 rounded-full bg-obsidian border border-gold/30 text-gold-light flex items-center justify-center font-label text-xs font-semibold shrink-0"
										aria-hidden="true"
									>
										{review.initials}
									</div>
									<div>
										<h4 class="font-title text-sm font-bold text-soft-white">
											{review.author}
										</h4>
										<p class="font-body text-xs font-light text-dark-on-surface-variant">
											{review.date}
										</p>
									</div>
								</div>
								<span
									style="--pop-delay: {380 + idx * 120}ms;"
									class="font-mono text-xs font-medium text-gold tabular-nums inline-flex items-center gap-1 {reviewsVisible
										? 'review-pop-visible'
										: 'review-pop-hidden'}"
								>
									{review.rating}
									<span class="material-symbols-outlined text-[13px] icon-filled" aria-hidden="true">
										star
									</span>
								</span>
							</div>
							<p class="font-body text-[13px] leading-[21px] font-light text-dark-on-surface-variant text-pretty">
								{review.comment}
							</p>
						</article>
					{/each}
				</div>
			</div>
		</div>

		<!-- Right Column (Sticky Reservation Card Sidebar) -->
		<aside id="booking-card" class="lg:col-span-5 lg:sticky lg:top-24 scroll-mt-24">
			<div
				use:reveal={{ delay: 140 }}
				class="rounded-2xl bg-[#0c1810]/70 backdrop-blur-xl border border-gold/25 shadow-[0_24px_60px_rgba(0,0,0,0.75)] p-6 sm:p-7 flex flex-col gap-5"
			>
				<div class="flex items-center justify-between gap-2 pb-4 border-b border-white/10">
					<div>
						<span class="font-headline text-[30px] font-medium text-soft-white tabular-nums">
							${lodge.price}
						</span>
						<span class="font-body text-[14px] font-light text-dark-on-surface-variant">
							/ night
						</span>
					</div>
					<span class="inline-flex items-center gap-1 font-label text-xs font-medium text-soft-white tabular-nums">
						<span class="material-symbols-outlined text-[14px] text-gold icon-filled" aria-hidden="true">
							star
						</span>
						{lodge.rating.toFixed(1)} · {lodge.reviewCount} reviews
					</span>
				</div>

				<div class="rounded-xl border border-white/10 bg-obsidian/70 backdrop-blur-md overflow-hidden">
					<div class="grid grid-cols-2 border-b border-white/10">
						<label class="p-3 border-r border-white/10 flex flex-col gap-0.5">
							<span
								class="font-label text-[10px] font-medium uppercase tracking-[1.5px] text-gold"
							>
								Check-in
							</span>
							<input
								type="date"
								bind:value={checkinDate}
								class="border-0 p-0 font-body text-[13px] font-light text-soft-white bg-transparent focus:ring-0 tabular-nums"
							/>
						</label>
						<label class="p-3 flex flex-col gap-0.5">
							<span
								class="font-label text-[10px] font-medium uppercase tracking-[1.5px] text-gold"
							>
								Check-out
							</span>
							<input
								type="date"
								bind:value={checkoutDate}
								class="border-0 p-0 font-body text-[13px] font-light text-soft-white bg-transparent focus:ring-0 tabular-nums"
							/>
						</label>
					</div>
					<label class="p-3 flex flex-col gap-0.5">
						<span class="font-label text-[10px] font-medium uppercase tracking-[1.5px] text-gold">
							Guests
						</span>
						<select
							bind:value={selectedGuests}
							class="border-0 p-0 font-body text-[13px] font-light text-soft-white bg-transparent focus:ring-0 cursor-pointer"
						>
							{#each Array.from({ length: lodge.guests }, (_, i) => i + 1) as count}
								<option value={count} class="bg-obsidian">
									{count} {count === 1 ? 'Guest' : 'Guests'}
								</option>
							{/each}
						</select>
					</label>
				</div>

				<button
					type="button"
					onclick={() => (checkoutConfirmed = true)}
					class="w-full inline-flex items-center justify-center rounded-lg px-6 py-3.5 bg-gradient-to-r from-[#c5a059] via-[#d8b674] to-[#c5a059] text-obsidian font-label text-xs font-semibold uppercase tracking-[0.08em] shadow-[0_0_24px_rgba(197,160,89,0.25)] hover:shadow-[0_0_32px_rgba(197,160,89,0.45)] hover:brightness-105 transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
				>
					<span>{checkoutConfirmed ? 'Proceed to Payment' : 'Reserve'}</span>
				</button>

				<p class="font-body text-[12px] font-light text-dark-on-surface-variant text-center">
					You won't be charged yet
				</p>

				<!-- Live Price Breakdown -->
				<div class="rounded-xl bg-obsidian/70 border border-white/10 p-4 flex flex-col gap-2.5">
					<div class="flex items-center justify-between font-body text-[14px] font-light text-dark-on-surface">
						<span>${lodge.price} × {nights} {nights === 1 ? 'night' : 'nights'}</span>
						<span class="font-mono text-sm tabular-nums">${nightsSubtotal.toLocaleString()}</span>
					</div>
					<div class="flex items-center justify-between font-body text-[14px] font-light text-dark-on-surface">
						<span>Cleaning fee</span>
						<span class="font-mono text-sm tabular-nums">${cleaningFee}</span>
					</div>
					<div class="flex items-center justify-between font-body text-[14px] font-light text-dark-on-surface">
						<span>Sylvan service fee</span>
						<span class="font-mono text-sm tabular-nums">${serviceFee}</span>
					</div>
					<div class="pt-2.5 border-t border-white/10 flex items-center justify-between font-title text-base font-bold text-soft-white">
						<span>Total</span>
						<span class="font-mono text-base text-gold-light tabular-nums">
							${totalPrice.toLocaleString()}
						</span>
					</div>
				</div>

				{#if checkoutConfirmed}
					<div
						class="rounded-xl bg-forest-obsidian border border-gold/40 p-4 flex flex-col gap-1.5"
					>
						<div class="flex items-center gap-2 text-gold-light">
							<span class="material-symbols-outlined text-base" aria-hidden="true">
								check_circle
							</span>
							<span class="font-title text-sm font-bold">Reservation Hold Confirmed</span>
						</div>
						<p class="font-body text-[13px] leading-[19px] font-light text-dark-on-surface-variant">
							Your dates ({nights} {nights === 1 ? 'night' : 'nights'} for {selectedGuests}
							{selectedGuests === 1 ? 'guest' : 'guests'}) are held for 15 minutes at {lodge.name}.
						</p>
					</div>
				{/if}
			</div>
		</aside>
	</div>
</section>

<!-- Fullscreen Lightbox Modal with Horizontal Snap-Scroll Gallery -->
{#if lightboxOpen}
	<div
		transition:fade={{ duration: 180 }}
		class="fixed inset-0 z-50 bg-black/95 backdrop-blur-xl flex flex-col justify-between p-4 sm:p-8"
		role="dialog"
		aria-modal="true"
		aria-label="{lodge.name} photo gallery"
	>
		<div class="flex items-center justify-between max-w-6xl w-full mx-auto">
			<div>
				<p class="font-headline text-xl text-soft-white">{lodge.name}</p>
				<p class="font-mono text-xs text-gold-light tabular-nums">
					Photo {lightboxIndex + 1} of {lodge.gallery.length}
				</p>
			</div>
			<button
				type="button"
				onclick={() => (lightboxOpen = false)}
				aria-label="Close photo gallery"
				class="w-10 h-10 rounded-full bg-white/10 border border-white/15 text-soft-white hover:border-gold/50 flex items-center justify-center transition-colors cursor-pointer"
			>
				<span class="material-symbols-outlined">close</span>
			</button>
		</div>

		<div class="relative flex-1 flex items-center justify-center max-w-5xl w-full mx-auto my-4">
			<button
				type="button"
				aria-label="Previous photo"
				onclick={() =>
					(lightboxIndex = (lightboxIndex - 1 + lodge.gallery.length) % lodge.gallery.length)}
				class="absolute left-2 sm:left-4 z-10 w-11 h-11 rounded-full bg-black/70 border border-gold/30 text-soft-white hover:border-gold flex items-center justify-center transition-colors cursor-pointer"
			>
				<span class="material-symbols-outlined">chevron_left</span>
			</button>

			<img
				src={lodge.gallery[lightboxIndex]}
				alt="{lodge.name} gallery view {lightboxIndex + 1}"
				class="max-h-[72vh] w-auto max-w-full rounded-xl object-contain shadow-2xl border border-white/10"
			/>

			<button
				type="button"
				aria-label="Next photo"
				onclick={() => (lightboxIndex = (lightboxIndex + 1) % lodge.gallery.length)}
				class="absolute right-2 sm:right-4 z-10 w-11 h-11 rounded-full bg-black/70 border border-gold/30 text-soft-white hover:border-gold flex items-center justify-center transition-colors cursor-pointer"
			>
				<span class="material-symbols-outlined">chevron_right</span>
			</button>
		</div>

		<div class="sylvan-carousel-scroll flex items-center justify-center gap-2.5 overflow-x-auto snap-x pb-2">
			{#each lodge.gallery as thumb, idx}
				<button
					type="button"
					onclick={() => (lightboxIndex = idx)}
					aria-label="Jump to photo {idx + 1}"
					class="snap-center w-16 h-12 rounded-md overflow-hidden border-2 transition-all cursor-pointer shrink-0 {lightboxIndex ===
					idx
						? 'border-gold opacity-100 scale-105'
						: 'border-transparent opacity-50 hover:opacity-85'}"
				>
					<img src={thumb} alt="" class="w-full h-full object-cover" />
				</button>
			{/each}
		</div>
	</div>
{/if}
