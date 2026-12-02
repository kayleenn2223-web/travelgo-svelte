<script>
	import Navbar from "#lib/components/Navbar.svelte";
	import Hero from "#lib/components/Hero.svelte";
	import CuratedEscapes from "#lib/components/CuratedEscapes.svelte";
	import CatalogMap from "#lib/components/CatalogMap.svelte";
	import LodgeDetail from "#lib/components/LodgeDetail.svelte";
	import Footer from "#lib/components/Footer.svelte";
	import { lodges } from "#lib/data/lodges.js";

	//menyimpan lokasi yang dipilih.
	let selectedRegion = $state("");
	//menyimpan jenis pengalaman perjalanan.
	let selectedExperience = $state("");
	//menyimpan tanggal perjalanan.
	let travelDate = $state("Oct 14 – Oct 28");
	//menyimpan jumlah minimal tamu.
	let minGuests = $state(2);
	//menyimpan penginapan yang sedang dipilih.
	let activeLodgeId = $state(lodges[0].id);

	/** @type {Record<string, boolean>} */
	let favorites = $state(
		Object.fromEntries(
			lodges.map((lodge) => [lodge.id, lodge.defaultFavorite]),
		),
	);

	let activeLodge = $derived(
		lodges.find((lodge) => lodge.id === activeLodgeId) || lodges[0],
	);

	/** @param {string} id */
	function toggleFavorite(id) {
		favorites = {
			...favorites,
			[id]: !favorites[id],
		};
	}

	/** @param {string} selector */
	function scrollToSection(selector) {
		const target = document.querySelector(selector);
		if (target) {
			target.scrollIntoView({ behavior: "smooth", block: "start" });
		}
	}

	/** @param {{ destination: string, experience: string, travelDate: string }} filters */
	function handleHeroSearch(filters) {
		selectedRegion = filters.destination;
		selectedExperience = filters.experience;
		travelDate = filters.travelDate || "Oct 14 – Oct 18";
		scrollToSection("#catalog");
	}

	/** @param {import('#lib/data/lodges.js').Lodge} lodge */
	function handleSelectLodge(lodge) {
		activeLodgeId = lodge.id;
		scrollToSection("#lodge-detail");
	}
</script>

<div class="min-h-screen flex flex-col bg-obsidian text-dark-on-surface">
	<Navbar onBookClick={() => scrollToSection("#booking-card")} />
	<!-- komponen dipanggil bagian tampilan -->
	<main class="flex-1">
		<!-- Section 1: Welcome & Hero Page -->
		<Hero
			bind:destination={selectedRegion}
			bind:experience={selectedExperience}
			bind:travelDate
			onSearch={handleHeroSearch}
		/>

		<!-- Section 2: Curated Escapes & Disconnect Intro -->
		<CuratedEscapes
			{lodges}
			{favorites}
			bind:location={selectedRegion}
			bind:dates={travelDate}
			bind:guests={minGuests}
			onToggleFavorite={toggleFavorite}
			onSearchSubmit={() => scrollToSection("#catalog")}
			onSelectLodge={handleSelectLodge}
		/>

		<!-- Section 3: Catalog & Interactive Maps -->
		<CatalogMap
			{lodges}
			{favorites}
			bind:selectedRegion
			bind:selectedExperience
			bind:travelDate
			bind:minGuests
			onToggleFavorite={toggleFavorite}
			onSelectLodge={handleSelectLodge}
		/>

		<!-- Section 4: Detail View & Reviews -->
		<LodgeDetail
			lodge={activeLodge}
			isFavorite={Boolean(favorites[activeLodge.id])}
			onToggleFavorite={toggleFavorite}
		/>
	</main>

	<Footer />
</div>
