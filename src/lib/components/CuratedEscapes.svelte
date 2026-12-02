<script>
	import { onMount } from "svelte";
	import { reveal, sectionCrossfade } from "#lib/utils/reveal.js";

	/**
	 Menampilkan rekomendasi penginapan.
	 */

	/**
	 * @type {{
	 *   lodges: import('#lib/data/lodges.js').Lodge[],
	 *   favorites: Record<string, boolean>,
	 *   location: string,
	 *   dates: string,
	 *   guests: number,
	 *   onToggleFavorite: (id: string) => void,
	 *   onSearchSubmit: () => void,
	 *   onSelectLodge: (lodge: import('#lib/data/lodges.js').Lodge) => void
	 * }}
	 */
	let {
		lodges = [],
		favorites = {},
		location = $bindable(""),
		dates = $bindable("Oct 14 – Oct 28"),
		guests = $bindable(4),
		onToggleFavorite = () => {},
		onSearchSubmit = () => {},
		onSelectLodge = () => {},
	} = $props();

	let scrollY = $state(0);
	let reducedMotion = $state(false);
	/** @type {HTMLElement | undefined} */
	let bannerEl = $state();
	/** @type {HTMLElement | undefined} */
	let carouselEl = $state();

	let isDragging = $state(false);
	let dragStartX = 0;
	let dragStartScrollLeft = 0;
	let hasMovedDuringDrag = false;

	onMount(() => {
		reducedMotion = window.matchMedia(
			"(prefers-reduced-motion: reduce)",
		).matches;
	});

	// Multi-layer relative parallax for the dawn forest backdrop.
	let bannerParallax = $derived.by(() => {
		scrollY;
		if (reducedMotion || !bannerEl || typeof window === "undefined")
			return 0;
		const rect = bannerEl.getBoundingClientRect();
		const viewportCenter = window.innerHeight / 2;
		const sectionCenter = rect.top + rect.height / 2;
		const normalized =
			(viewportCenter - sectionCenter) / window.innerHeight;
		return Math.max(-56, Math.min(56, normalized * 72));
	});

	/**
	 * Scrolls the curated escapes carousel smoothly left or right.
	 * @param {number} direction
	 */
	function scrollCarousel(direction) {
		if (!carouselEl) return;
		const step = Math.max(320, carouselEl.clientWidth * 0.65);
		carouselEl.scrollBy({ left: direction * step, behavior: "smooth" });
	}

	/** @param {PointerEvent} event */
	function handlePointerDown(event) {
		if (event.pointerType !== "mouse" || !carouselEl) return;
		isDragging = true;
		hasMovedDuringDrag = false;
		dragStartX = event.clientX;
		dragStartScrollLeft = carouselEl.scrollLeft;
	}

	/** @param {PointerEvent} event */
	function handlePointerMove(event) {
		if (!isDragging || !carouselEl) return;
		const deltaX = event.clientX - dragStartX;
		if (Math.abs(deltaX) > 6) hasMovedDuringDrag = true;
		carouselEl.scrollLeft = dragStartScrollLeft - deltaX;
	}

	function handlePointerUp() {
		isDragging = false;
	}

	/** @param {SubmitEvent} event */
	function handleQuickSearch(event) {
		event.preventDefault();
		onSearchSubmit();
	}

	/** @param {MouseEvent} event */
	function scrollToCatalog(event) {
		event.preventDefault();
		const target = document.querySelector("#catalog");
		if (target) {
			target.scrollIntoView({ behavior: "smooth", block: "start" });
		}
	}
</script>

<svelte:window bind:scrollY onpointerup={handlePointerUp} />

<section
	id="destinations"
	use:sectionCrossfade
	class="relative w-full bg-obsidian border-t border-white/10 overflow-x-clip"
>
	<!-- Atmospheric Dawn Forest Section Divider with Smooth Parallax -->
	<div
		bind:this={bannerEl}
		class="relative w-full h-[540px] sm:h-[600px] overflow-hidden"
	>
		<div
			class="absolute inset-0 will-change-transform pointer-events-none"
			style="transform: translate3d(0, {bannerParallax}px, 0);"
		>
			<img
				src="/images/hero-forest-dawn.jpg"
				alt="Contemporary minimalist glass-and-wood cabin nestled in a misty pine forest at dawn"
				class="w-full h-full object-cover object-center scale-[1.14]"
			/>
		</div>
		<div
			class="absolute inset-0 bg-gradient-to-t from-obsidian via-forest-obsidian/70 to-obsidian/60 pointer-events-none"
		></div>

		<div
			class="relative z-10 h-full max-w-7xl mx-auto px-6 sm:px-8 flex flex-col justify-center pb-12"
		>
			<div class="max-w-2xl flex flex-col gap-4">
				<span
					use:reveal={{ direction: "left", delay: 40 }}
					class="font-label text-[11px] uppercase tracking-[2.2px] font-medium text-gold"
				>
					Architectural Sanctuaries
				</span>
				<h2
					use:reveal={{ direction: "left", delay: 120 }}
					class="font-display text-[34px] leading-[40px] md:text-[56px] md:leading-[62px] tracking-[-0.6px] font-medium text-soft-white text-balance"
				>
					Disconnect to Connect in the Heart of Nature.
				</h2>
				<p
					use:reveal={{ direction: "right", delay: 200 }}
					class="font-body text-[16px] leading-[27px] md:text-[17px] md:leading-[29px] font-light text-dark-on-surface-variant max-w-xl text-pretty"
				>
					A curated collection of secluded wilderness retreats,
					crafted with architectural timber and glass for quiet
					mornings and restorative stillness.
				</p>
			</div>
		</div>
	</div>

	<!-- Overlapping Floating Frosted-Glass Quick Booking Bar -->
	<div
		use:reveal={{ delay: 140 }}
		class="max-w-6xl mx-auto px-6 sm:px-8 -mt-14 relative z-20"
	>
		<form
			onsubmit={handleQuickSearch}
			class="rounded-2xl bg-[#0c1810]/75 backdrop-blur-xl border border-gold/20 shadow-[0_24px_60px_rgba(0,0,0,0.65)] p-4 sm:p-5 grid grid-cols-1 md:grid-cols-12 gap-4 items-end"
		>
			<label class="md:col-span-4 flex flex-col gap-1.5 px-1">
				<span
					class="font-label text-[11px] font-medium tracking-[1.6px] uppercase text-gold flex items-center gap-1.5"
				>
					<span
						class="material-symbols-outlined text-[15px]"
						aria-hidden="true"
					>
						location_on
					</span>
					Location
				</span>
				<select
					bind:value={location}
					aria-label="Quick search location"
					class="w-full rounded-lg border border-white/10 bg-obsidian/70 backdrop-blur-md px-3 py-2.5 font-body text-[14px] font-light text-soft-white focus:border-gold focus:ring-1 focus:ring-gold"
				>
					<option value="">All Wilderness Regions</option>
					<option value="olympic">Olympic Peninsula, WA</option>
					<option value="cascades">North Cascades, WA</option>
					<option value="big-sur">Big Sur Redwoods, CA</option>
					<option value="mount-hood">Mount Hood, OR</option>
				</select>
			</label>

			<label class="md:col-span-3 flex flex-col gap-1.5 px-1">
				<span
					class="font-label text-[11px] font-medium tracking-[1.6px] uppercase text-gold flex items-center gap-1.5"
				>
					<span
						class="material-symbols-outlined text-[15px]"
						aria-hidden="true"
					>
						calendar_today
					</span>
					Check-in / Check-out
				</span>
				<input
					type="text"
					bind:value={dates}
					aria-label="Check-in and Check-out dates"
					class="w-full rounded-lg border border-white/10 bg-obsidian/70 backdrop-blur-md px-3 py-2.5 font-body text-[14px] font-light text-soft-white tabular-nums focus:border-gold focus:ring-1 focus:ring-gold"
				/>
			</label>

			<label class="md:col-span-2 flex flex-col gap-1.5 px-1">
				<span
					class="font-label text-[11px] font-medium tracking-[1.6px] uppercase text-gold flex items-center gap-1.5"
				>
					<span
						class="material-symbols-outlined text-[15px]"
						aria-hidden="true"
					>
						group
					</span>
					Guests
				</span>
				<select
					bind:value={guests}
					aria-label="Guest count"
					class="w-full rounded-lg border border-white/10 bg-obsidian/70 backdrop-blur-md px-3 py-2.5 font-body text-[14px] font-light text-soft-white focus:border-gold focus:ring-1 focus:ring-gold"
				>
					<option value={2}>2 Guests</option>
					<option value={4}>4 Guests</option>
					<option value={6}>6 Guests</option>
				</select>
			</label>

			<div class="md:col-span-3 flex items-center">
				<button
					type="submit"
					class="w-full inline-flex items-center justify-center gap-2 rounded-lg px-6 py-3 bg-gradient-to-r from-[#c5a059] via-[#d7b573] to-[#c5a059] text-obsidian font-label text-xs font-semibold uppercase tracking-[0.08em] shadow-[0_0_20px_rgba(197,160,89,0.22)] hover:shadow-[0_0_28px_rgba(197,160,89,0.42)] hover:brightness-105 transition-all duration-200 cursor-pointer"
				>
					<span
						class="material-symbols-outlined text-[18px]"
						aria-hidden="true"
					>
						search
					</span>
					<span>Search Lodges</span>
				</button>
			</div>
		</form>
	</div>

	<!-- Curated Escapes Horizontal Snap-Carousel -->
	<div class="max-w-7xl mx-auto px-6 sm:px-8 py-20 md:py-24">
		<div
			class="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10"
		>
			<div
				use:reveal={{ direction: "left", delay: 60 }}
				class="flex flex-col gap-2 max-w-2xl"
			>
				<h2
					class="font-headline text-[30px] leading-[36px] md:text-[40px] md:leading-[46px] tracking-[-0.25px] font-medium text-soft-white text-balance"
				>
					Curated Escapes
				</h2>
				<p
					class="font-body text-[16px] leading-[26px] font-light text-dark-on-surface-variant text-pretty"
				>
					Handpicked cabins designed for absolute privacy and comfort.
				</p>
			</div>

			<div
				use:reveal={{ direction: "right", delay: 140 }}
				class="flex items-center gap-4 shrink-0"
			>
				<div class="flex items-center gap-2">
					<button
						type="button"
						aria-label="Scroll curated escapes left"
						onclick={() => scrollCarousel(-1)}
						class="w-9 h-9 rounded-full bg-dark-surface-container border border-white/10 text-dark-on-surface hover:border-gold/50 hover:text-gold-light flex items-center justify-center transition-colors cursor-pointer"
					>
						<span class="material-symbols-outlined text-[18px]">
							chevron_left
						</span>
					</button>
					<button
						type="button"
						aria-label="Scroll curated escapes right"
						onclick={() => scrollCarousel(1)}
						class="w-9 h-9 rounded-full bg-dark-surface-container border border-white/10 text-dark-on-surface hover:border-gold/50 hover:text-gold-light flex items-center justify-center transition-colors cursor-pointer"
					>
						<span class="material-symbols-outlined text-[18px]">
							chevron_right
						</span>
					</button>
				</div>

				<a
					href="#catalog"
					onclick={scrollToCatalog}
					class="font-label text-xs uppercase tracking-[0.08em] font-semibold text-gold-light hover:text-soft-white transition-colors inline-flex items-center gap-1.5 group"
				>
					<span>Explore all 24 lodges</span>
					<span
						class="material-symbols-outlined text-[17px] transition-transform duration-200 group-hover:translate-x-1"
						aria-hidden="true"
					>
						arrow_forward
					</span>
				</a>
			</div>
		</div>

		<div
			bind:this={carouselEl}
			onpointerdown={handlePointerDown}
			onpointermove={handlePointerMove}
			role="region"
			aria-label="Curated wilderness escapes carousel"
			class="sylvan-carousel-scroll flex gap-6 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-6 select-none {isDragging
				? 'cursor-grabbing'
				: 'cursor-grab'}"
		>
			{#each lodges as lodge, index (lodge.id)}
				{@const isFav = Boolean(favorites[lodge.id])}
				<article
					use:reveal={{ delay: index * 100 }}
					class="group shrink-0 w-[85vw] sm:w-[340px] md:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] snap-start flex flex-col rounded-xl bg-forest-obsidian/45 backdrop-blur-lg border border-white/10 overflow-hidden shadow-xl transition-all duration-500 hover:border-gold/30 hover:shadow-[0_20px_50px_rgba(0,0,0,0.75)]"
				>
					<!-- Lodge Photography with 700ms Scale Hover + Subtle Inner Gold Shadow Glow -->
					<div
						class="relative aspect-[4/3] bg-dark-surface-container-high overflow-hidden"
					>
						<img
							src={lodge.image}
							alt={lodge.imageAlt}
							loading="lazy"
							draggable="false"
							class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
						/>
						<div
							class="absolute inset-0 pointer-events-none transition-shadow duration-700 group-hover:shadow-[inset_0_0_48px_rgba(197,160,89,0.2)]"
						></div>
						<div
							class="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-obsidian/70 to-transparent pointer-events-none"
						></div>

						<button
							type="button"
							aria-label="Save {lodge.name} to favorites"
							aria-pressed={isFav}
							onclick={() => onToggleFavorite(lodge.id)}
							class="absolute top-3 right-3 inline-flex items-center justify-center w-10 h-10 rounded-full bg-obsidian/70 backdrop-blur-md border border-white/15 transition-colors duration-200 hover:border-gold/40 cursor-pointer {isFav
								? 'text-gold'
								: 'text-soft-white'}"
						>
							<span
								class="material-symbols-outlined text-[19px] {isFav
									? 'icon-filled'
									: 'icon-outlined'}"
							>
								favorite
							</span>
						</button>
					</div>

					<div class="p-6 flex flex-col gap-1.5 flex-1">
						<div class="flex items-start justify-between gap-2">
							<button
								type="button"
								onclick={() => {
									if (!hasMovedDuringDrag)
										onSelectLodge(lodge);
								}}
								class="text-left font-headline text-[23px] leading-[28px] font-medium text-soft-white group-hover:text-gold-light transition-colors cursor-pointer"
							>
								{lodge.name}
							</button>
							<span
								class="inline-flex items-center gap-1 font-label text-xs font-semibold text-soft-white tabular-nums shrink-0 mt-1"
							>
								<span
									class="material-symbols-outlined text-[15px] text-gold icon-filled"
									aria-hidden="true"
								>
									star
								</span>
								<span>{lodge.rating.toFixed(1)}</span>
							</span>
						</div>

						<p
							class="font-body text-[13px] font-light text-dark-on-surface-variant"
						>
							{lodge.location}
						</p>

						<div class="flex flex-wrap gap-1.5 pt-2.5">
							{#each lodge.amenities as amenity}
								<span
									class="inline-flex items-center rounded-full px-2.5 py-0.5 bg-white/5 border border-white/10 text-dark-on-surface/85 font-label text-[11px] font-light"
								>
									{amenity}
								</span>
							{/each}
						</div>
					</div>

					<div
						class="px-6 pb-6 pt-3.5 border-t border-white/10 flex items-center justify-between gap-2"
					>
						<p
							class="font-mono text-[15px] font-medium text-soft-white tabular-nums"
						>
							${lodge.price}
							<span
								class="font-body text-[12px] text-dark-on-surface-variant font-light"
							>
								/ night
							</span>
						</p>
						<span
							class="font-label text-[11px] uppercase tracking-wider text-gold"
						>
							{lodge.highlightTag}
						</span>
					</div>
				</article>
			{/each}
		</div>
	</div>
</section>
