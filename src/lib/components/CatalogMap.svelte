<script>
	import { reveal, sectionCrossfade } from "#lib/utils/reveal.js";

	/**
	 Menampilkan katalog, filter, dan peta.
	 */

	/**
	 * @type {{
	 *   lodges: import('#lib/data/lodges.js').Lodge[],
	 *   favorites: Record<string, boolean>,
	 *   selectedRegion: string,
	 *   selectedExperience: string,
	 *   travelDate: string,
	 *   minGuests: number,
	 *   onToggleFavorite: (id: string) => void,
	 *   onSelectLodge: (lodge: import('#lib/data/lodges.js').Lodge) => void
	 * }}
	 */
	let {
		lodges = [],
		favorites = {},
		selectedRegion = $bindable(""),
		selectedExperience = $bindable(""),
		travelDate = $bindable("Oct 14 – Oct 28"),
		minGuests = $bindable(2),
		onToggleFavorite = () => {},
		onSelectLodge = () => {},
	} = $props();

	let maxPrice = $state(670);
	let sortBy = $state("recommended");
	/** @type {string[]} */
	let activeAmenities = $state([]);
	let activePinId = $state("pinecone-ridge");
	let hoveredLodgeId = $state("");
	let mapZoom = $state(1);
	let mobileView = $state("grid");

	const amenityOptions = [
		"Fireplace",
		"Hot Tub",
		"Mountain View",
		"Pet Friendly",
	];
	// digunakan untuk menyaring daftar penginapan berdasarkan:
	let filteredLodges = $derived.by(() => {
		const list = lodges.filter((lodge) => {
			if (selectedRegion && lodge.regionKey !== selectedRegion)
				return false;
			if (selectedExperience && lodge.experience !== selectedExperience)
				return false;
			if (lodge.guests < minGuests) return false;
			if (lodge.price > maxPrice) return false;
			for (const amenity of activeAmenities) {
				if (!lodge.filterAmenities.includes(amenity)) return false;
			}
			return true;
		});

		if (sortBy === "price-asc") {
			return [...list].sort((a, b) => a.price - b.price);
		}
		if (sortBy === "rating-desc") {
			return [...list].sort((a, b) => b.rating - a.rating);
		}
		return list;
	});

	let activePinLodge = $derived(
		filteredLodges.find((l) => l.id === activePinId) ||
			lodges.find((l) => l.id === activePinId) ||
			lodges[0],
	);

	/** @param {string} amenity */
	function toggleAmenity(amenity) {
		if (activeAmenities.includes(amenity)) {
			activeAmenities = activeAmenities.filter(
				(item) => item !== amenity,
			);
		} else {
			activeAmenities = [...activeAmenities, amenity];
		}
	}

	function resetFilters() {
		selectedRegion = "";
		selectedExperience = "";
		minGuests = 2;
		maxPrice = 670;
		activeAmenities = [];
		sortBy = "recommended";
	}

	/** @param {number} delta */
	function adjustZoom(delta) {
		mapZoom = Math.min(
			1.36,
			Math.max(0.9, Number((mapZoom + delta).toFixed(2))),
		);
	}
</script>

<section
	id="catalog"
	use:sectionCrossfade
	class="relative w-full bg-obsidian border-t border-white/10 pt-20 pb-24 overflow-x-clip"
>
	<!-- Subtle deep forest ambient backdrop glow -->
	<div
		class="absolute inset-x-0 top-0 h-96 bg-gradient-to-b from-forest-obsidian/75 via-obsidian to-transparent pointer-events-none"
	></div>

	<div
		class="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 flex flex-col gap-9"
	>
		<!-- Section Header -->
		<div
			class="flex flex-col md:flex-row md:items-end justify-between gap-4"
		>
			<div class="flex flex-col gap-2 max-w-2xl">
				<span
					use:reveal={{ direction: "left", delay: 40 }}
					class="font-label text-[11px] uppercase tracking-[2.2px] font-medium text-gold"
				>
					Interactive Sanctuary Discovery
				</span>
				<h2
					use:reveal={{ direction: "left", delay: 110 }}
					class="font-display text-[30px] leading-[36px] md:text-[46px] md:leading-[52px] tracking-[-0.5px] font-medium text-soft-white text-balance"
				>
					Pacific Northwest &amp; Redwood Lodges
				</h2>
				<p
					use:reveal={{ direction: "right", delay: 180 }}
					class="font-body text-[16px] leading-[26px] font-light text-dark-on-surface-variant"
				>
					Showing {filteredLodges.length} available
					{filteredLodges.length === 1 ? "sanctuary" : "sanctuaries"} for
					{travelDate || "upcoming dates"}
				</p>
			</div>

			<!-- Mobile / Tablet Grid vs Map Switcher -->
			<div
				class="inline-flex lg:hidden rounded-lg bg-forest-obsidian/60 border border-white/10 p-1 self-start"
			>
				<button
					type="button"
					onclick={() => (mobileView = "grid")}
					class="px-3.5 py-1.5 rounded-md font-label text-xs font-semibold transition-colors {mobileView ===
					'grid'
						? 'bg-gold text-obsidian'
						: 'text-dark-on-surface-variant'}"
				>
					Grid View
				</button>
				<button
					type="button"
					onclick={() => (mobileView = "map")}
					class="px-3.5 py-1.5 rounded-md font-label text-xs font-semibold transition-colors {mobileView ===
					'map'
						? 'bg-gold text-obsidian'
						: 'text-dark-on-surface-variant'}"
				>
					Map View
				</button>
			</div>
		</div>

		<!-- Luxury Frosted-Glass Filter Bar -->
		<div
			use:reveal={{ delay: 100 }}
			class="rounded-2xl bg-[#0c1810]/65 backdrop-blur-xl border border-gold/20 shadow-[0_20px_50px_rgba(0,0,0,0.6)] p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4"
		>
			<div class="flex flex-wrap items-center gap-3">
				<label
					class="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-obsidian/70 backdrop-blur-md px-3 py-1.5"
				>
					<span
						class="material-symbols-outlined text-[15px] text-gold"
						aria-hidden="true"
					>
						calendar_today
					</span>
					<input
						type="text"
						bind:value={travelDate}
						aria-label="Filter dates"
						class="border-0 p-0 w-28 font-label text-xs font-light text-soft-white bg-transparent focus:ring-0 tabular-nums"
					/>
				</label>

				<label
					class="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-obsidian/70 backdrop-blur-md px-3 py-1.5"
				>
					<span
						class="material-symbols-outlined text-[15px] text-gold"
						aria-hidden="true"
					>
						group
					</span>
					<select
						bind:value={minGuests}
						aria-label="Minimum guest capacity"
						class="border-0 p-0 pr-6 font-label text-xs font-light text-soft-white bg-transparent focus:ring-0 cursor-pointer"
					>
						<option value={2} class="bg-obsidian">2+ Guests</option>
						<option value={4} class="bg-obsidian">4+ Guests</option>
						<option value={6} class="bg-obsidian">6+ Guests</option>
					</select>
				</label>

				<!-- Price Range Slider -->
				<div
					class="inline-flex items-center gap-2.5 rounded-lg border border-white/10 bg-obsidian/70 backdrop-blur-md px-3 py-1.5"
				>
					<span
						class="font-label text-xs font-light text-dark-on-surface-variant"
					>
						Max Price:
					</span>
					<input
						type="range"
						min="250"
						max="670"
						step="10"
						bind:value={maxPrice}
						aria-label="Maximum nightly price"
						class="w-24 accent-[#c5a059] cursor-pointer"
					/>
					<span
						class="font-mono text-xs font-medium text-gold-light tabular-nums min-w-[38px]"
					>
						${maxPrice}
					</span>
				</div>

				<!-- Luxury Amenity Filter Pills -->
				<div class="flex flex-wrap items-center gap-2 pl-1">
					{#each amenityOptions as amenity}
						{@const active = activeAmenities.includes(amenity)}
						<button
							type="button"
							aria-pressed={active}
							onclick={() => toggleAmenity(amenity)}
							class="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 font-label text-xs font-medium border transition-all duration-200 cursor-pointer {active
								? 'bg-gold text-obsidian border-gold shadow-[0_0_16px_rgba(197,160,89,0.28)]'
								: 'bg-obsidian/60 text-dark-on-surface/85 border-white/10 hover:border-gold/40'}"
						>
							<span
								class="material-symbols-outlined text-[14px]"
								aria-hidden="true"
							>
								{active ? "check" : "add"}
							</span>
							<span>{amenity}</span>
						</button>
					{/each}
				</div>
			</div>

			<div class="flex items-center gap-2">
				<span
					class="font-label text-xs font-light text-dark-on-surface-variant"
				>
					Sort:
				</span>
				<select
					bind:value={sortBy}
					aria-label="Sort lodge results"
					class="rounded-lg border border-white/10 bg-obsidian/70 backdrop-blur-md py-1.5 pl-3 pr-8 font-label text-xs font-light text-soft-white focus:border-gold focus:ring-1 focus:ring-gold cursor-pointer"
				>
					<option value="recommended" class="bg-obsidian">
						Recommended
					</option>
					<option value="price-asc" class="bg-obsidian">
						Price: Low to High
					</option>
					<option value="rating-desc" class="bg-obsidian">
						Highest Rated
					</option>
				</select>
			</div>
		</div>

		<!-- Split Layout: 60% Lodge Grid / 40% Sticky Dark Topographic Map -->
		<div class="flex flex-col lg:flex-row gap-8 items-start">
			<!-- Left Side (60% width): Lodge Grid -->
			<div
				class="w-full lg:w-[60%] {mobileView === 'map'
					? 'hidden lg:grid'
					: 'grid'} grid-cols-1 md:grid-cols-2 gap-6 items-stretch"
			>
				{#if filteredLodges.length === 0}
					<div
						class="md:col-span-2 rounded-2xl bg-forest-obsidian/45 border border-white/10 p-10 text-center flex flex-col items-center gap-3"
					>
						<span
							class="material-symbols-outlined text-3xl text-gold"
							aria-hidden="true"
						>
							forest
						</span>
						<h3 class="font-headline text-2xl text-soft-white">
							No sanctuaries match your active filters
						</h3>
						<p
							class="font-body text-sm font-light text-dark-on-surface-variant max-w-md"
						>
							Widen your nightly budget or clear selected
							amenities to reveal all available forest lodges.
						</p>
						<button
							type="button"
							onclick={resetFilters}
							class="mt-2 rounded-lg px-5 py-2.5 bg-gold text-obsidian font-label text-xs font-semibold uppercase tracking-wider hover:brightness-110 transition-all cursor-pointer"
						>
							Reset All Filters
						</button>
					</div>
				{:else}
					{#each filteredLodges as lodge, index (lodge.id)}
						{@const isFav = Boolean(favorites[lodge.id])}
						<article
							use:reveal={{ delay: index * 80 }}
							onmouseenter={() => {
								hoveredLodgeId = lodge.id;
								activePinId = lodge.id;
							}}
							onmouseleave={() => (hoveredLodgeId = "")}
							class="group h-full flex flex-col rounded-xl bg-forest-obsidian/45 backdrop-blur-lg border overflow-hidden shadow-xl transition-all duration-500 hover:shadow-[0_20px_50px_rgba(0,0,0,0.75)] {activePinId ===
							lodge.id
								? 'border-gold/45'
								: 'border-white/10'}"
						>
							<div
								class="relative aspect-[4/3] bg-dark-surface-container-high overflow-hidden"
							>
								<img
									src={lodge.image}
									alt={lodge.imageAlt}
									loading="lazy"
									class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
								/>
								<div
									class="absolute inset-0 pointer-events-none transition-shadow duration-700 group-hover:shadow-[inset_0_0_48px_rgba(197,160,89,0.2)]"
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

							<div class="p-5 flex flex-col gap-3 flex-1">
								<header class="flex flex-col gap-1">
									<div
										class="flex items-start justify-between gap-2"
									>
										<h3
											class="font-headline text-[21px] leading-[27px] font-medium text-soft-white"
										>
											{lodge.name}
										</h3>
										<span
											class="inline-flex items-center gap-1 font-label text-xs font-semibold text-soft-white tabular-nums shrink-0 mt-1"
										>
											<span
												class="material-symbols-outlined text-[14px] text-gold icon-filled"
												aria-hidden="true"
											>
												star
											</span>
											<span>
												{lodge.rating.toFixed(1)}
											</span>
										</span>
									</div>
									<p
										class="font-body text-[13px] font-light text-dark-on-surface-variant"
									>
										{lodge.location} · {lodge.guests} Guests
										· {lodge.beds}
										{lodge.beds === 1 ? "Bed" : "Beds"}
									</p>
								</header>

								<div class="flex flex-wrap gap-1.5">
									{#each lodge.amenities as amenity}
										<span
											class="inline-flex items-center rounded-full px-2.5 py-0.5 bg-white/5 border border-white/10 text-dark-on-surface/85 font-label text-[11px] font-light"
										>
											{amenity}
										</span>
									{/each}
								</div>

								<footer
									class="mt-auto pt-3 border-t border-white/10 flex items-center justify-between gap-2"
								>
									<span
										class="font-mono text-[15px] font-medium text-soft-white tabular-nums"
									>
										${lodge.price}
										<span
											class="font-body text-[12px] text-dark-on-surface-variant font-light"
										>
											/ night
										</span>
									</span>
									<button
										type="button"
										onclick={() => onSelectLodge(lodge)}
										class="rounded-lg px-4 py-2 bg-gradient-to-r from-[#c5a059] to-[#dfbf7f] text-obsidian font-label text-xs font-semibold uppercase tracking-wider hover:brightness-105 transition-all duration-200 cursor-pointer"
									>
										View Details
									</button>
								</footer>
							</div>
						</article>
					{/each}
				{/if}
			</div>

			<!-- Right Side (40% width): Sticky Dark Topographic Cartography Map -->
			<aside
				class="w-full lg:w-[40%] lg:sticky lg:top-24 {mobileView ===
				'grid'
					? 'hidden lg:block'
					: 'block'}"
			>
				<div
					class="relative rounded-2xl overflow-hidden bg-obsidian border border-gold/25 shadow-[0_24px_60px_rgba(0,0,0,0.75)] h-[560px] lg:h-[640px]"
				>
					<div
						class="absolute inset-0 transition-transform duration-300 ease-out origin-center"
						style="transform: scale({mapZoom});"
					>
						<svg
							viewBox="0 0 600 720"
							class="w-full h-full object-cover"
							aria-label="Dark topographic map of Pacific Northwest wilderness lodges"
						>
							<defs>
								<radialGradient
									id="ridgeGlow"
									cx="50%"
									cy="42%"
									r="60%"
								>
									<stop
										offset="0%"
										stop-color="#0c1810"
										stop-opacity="0.92"
									/>
									<stop
										offset="72%"
										stop-color="#0a0a0a"
										stop-opacity="0.98"
									/>
									<stop
										offset="100%"
										stop-color="#050505"
										stop-opacity="1"
									/>
								</radialGradient>
							</defs>

							<rect
								width="600"
								height="720"
								fill="url(#ridgeGlow)"
							/>

							<g
								stroke="#c5a059"
								stroke-opacity="0.08"
								stroke-width="0.8"
							>
								<line x1="120" y1="0" x2="120" y2="720" />
								<line x1="240" y1="0" x2="240" y2="720" />
								<line x1="360" y1="0" x2="360" y2="720" />
								<line x1="480" y1="0" x2="480" y2="720" />
								<line x1="0" y1="140" x2="600" y2="140" />
								<line x1="0" y1="280" x2="600" y2="280" />
								<line x1="0" y1="420" x2="600" y2="420" />
								<line x1="0" y1="560" x2="600" y2="560" />
							</g>

							<path
								d="M-10,90 C70,130 95,210 75,300 C55,390 110,480 65,610 L-10,720 Z"
								fill="#060c0e"
								stroke="#2B5770"
								stroke-opacity="0.35"
								stroke-width="1.5"
							/>
							<path
								d="M190,110 C240,190 300,220 350,310 C395,390 420,470 480,580"
								fill="none"
								stroke="#2B5770"
								stroke-opacity="0.3"
								stroke-width="2"
								stroke-dasharray="4 4"
							/>

							<g
								fill="none"
								stroke="#8BA592"
								stroke-opacity="0.2"
								stroke-width="1.1"
							>
								<path
									d="M110,200 C160,150 250,155 290,210 C320,250 280,315 215,325 C150,335 80,255 110,200 Z"
								/>
								<path
									d="M135,215 C170,175 235,180 260,215 C280,245 250,290 205,298 C160,305 115,245 135,215 Z"
								/>
								<path
									d="M160,228 C185,202 225,205 240,228 C252,248 232,272 200,276 C172,280 148,248 160,228 Z"
								/>

								<path
									d="M310,160 C385,120 495,145 535,235 C565,315 510,405 420,415 C340,425 270,310 310,160 Z"
								/>
								<path
									d="M340,185 C395,155 475,175 502,240 C524,295 480,370 412,378 C355,385 305,295 340,185 Z"
								/>
								<path
									d="M368,215 C405,195 455,210 472,250 C486,285 455,335 410,340 C372,344 345,280 368,215 Z"
								/>

								<path
									d="M150,430 C215,390 310,410 340,475 C365,535 315,610 235,615 C165,620 110,515 150,430 Z"
								/>
								<path
									d="M180,455 C225,428 290,442 310,485 C325,525 290,575 235,580 C188,582 152,510 180,455 Z"
								/>
							</g>

							<g
								fill="none"
								stroke="#c5a059"
								stroke-opacity="0.3"
								stroke-width="1"
								stroke-dasharray="6 5"
							>
								<path d="M165,205 Q265,285 345,320 T430,250" />
								<path d="M210,445 Q285,390 345,320" />
							</g>
						</svg>
					</div>

					<div
						class="absolute top-4 left-4 right-4 flex items-center justify-between gap-2 z-10"
					>
						<div
							class="rounded-full bg-obsidian/80 backdrop-blur-xl border border-gold/25 px-3.5 py-1.5 flex items-center gap-1.5"
						>
							<span
								class="material-symbols-outlined text-[15px] text-gold"
								aria-hidden="true"
							>
								explore
							</span>
							<span
								class="font-label text-xs font-medium text-soft-white"
							>
								Olympic &amp; Cascade Range
							</span>
						</div>

						<div class="flex flex-col gap-1">
							<button
								type="button"
								aria-label="Zoom in map"
								onclick={() => adjustZoom(0.12)}
								class="w-8 h-8 rounded-lg bg-obsidian/80 backdrop-blur-md border border-white/15 text-soft-white flex items-center justify-center hover:border-gold/50 transition-colors cursor-pointer"
							>
								<span
									class="material-symbols-outlined text-[16px]"
								>
									add
								</span>
							</button>
							<button
								type="button"
								aria-label="Zoom out map"
								onclick={() => adjustZoom(-0.12)}
								class="w-8 h-8 rounded-lg bg-obsidian/80 backdrop-blur-md border border-white/15 text-soft-white flex items-center justify-center hover:border-gold/50 transition-colors cursor-pointer"
							>
								<span
									class="material-symbols-outlined text-[16px]"
								>
									remove
								</span>
							</button>
						</div>
					</div>

					<!-- Interactive Gold-Accented Price Pins -->
					{#each lodges as lodge (lodge.id)}
						{@const isSelected = activePinId === lodge.id}
						{@const isHovered = hoveredLodgeId === lodge.id}
						{@const isVisible = filteredLodges.some(
							(item) => item.id === lodge.id,
						)}
						<button
							type="button"
							style="top: {lodge.mapCoords.top}; left: {lodge
								.mapCoords.left};"
							aria-label="Select {lodge.name} (${lodge.price} per night) on map"
							onclick={() => (activePinId = lodge.id)}
							onmouseenter={() => (activePinId = lodge.id)}
							class="absolute -translate-x-1/2 -translate-y-1/2 z-10 rounded-full px-3 py-1.5 font-mono text-sm font-medium shadow-lg border tabular-nums transition-all duration-200 cursor-pointer {isSelected ||
							isHovered
								? 'bg-gold text-obsidian border-gold-light scale-110 z-20 shadow-[0_0_20px_rgba(197,160,89,0.45)]'
								: 'bg-obsidian/85 backdrop-blur-md text-soft-white border-white/20 hover:border-gold/50 hover:scale-105'} {isVisible
								? 'opacity-100'
								: 'opacity-35'}"
						>
							${lodge.price}
						</button>
					{/each}

					<!-- Active Pin Preview Popup -->
					{#if activePinLodge}
						<div
							class="absolute bottom-4 left-4 right-4 z-20 rounded-xl bg-[#0c1810]/85 backdrop-blur-xl border border-gold/25 shadow-2xl p-3 flex items-center gap-3"
						>
							<img
								src={activePinLodge.image}
								alt={activePinLodge.name}
								class="w-20 h-20 rounded-lg object-cover shrink-0"
							/>
							<div class="flex-1 min-w-0 flex flex-col gap-0.5">
								<div
									class="flex items-center justify-between gap-2"
								>
									<h3
										class="font-title text-sm font-bold text-soft-white truncate"
									>
										{activePinLodge.name}
									</h3>
									<span
										class="inline-flex items-center gap-0.5 font-label text-xs font-semibold text-soft-white tabular-nums shrink-0"
									>
										<span
											class="material-symbols-outlined text-[13px] text-gold icon-filled"
											aria-hidden="true"
										>
											star
										</span>
										{activePinLodge.rating.toFixed(1)}
									</span>
								</div>
								<p
									class="font-body text-xs font-light text-dark-on-surface-variant truncate"
								>
									{activePinLodge.location}
								</p>
								<div
									class="flex items-center justify-between gap-2 mt-1"
								>
									<p
										class="font-mono text-xs font-medium text-gold-light tabular-nums"
									>
										${activePinLodge.price} / night
									</p>
									<button
										type="button"
										onclick={() =>
											onSelectLodge(activePinLodge)}
										class="font-label text-xs font-semibold text-gold hover:text-soft-white transition-colors cursor-pointer"
									>
										View Details →
									</button>
								</div>
							</div>
						</div>
					{/if}
				</div>
			</aside>
		</div>
	</div>
</section>
