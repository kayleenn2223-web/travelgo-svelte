<script>
	import { onMount } from 'svelte';
	import { fade, fly } from 'svelte/transition';
	import { cubicOut } from 'svelte/easing';
	import { sectionCrossfade } from '#lib/utils/reveal.js';

	/**
	 * Section 1: Welcome & Hero Page
	 * Features multi-layer parallax scrolling, Svelte `fade` + `fly` staggered
	 * load transitions, a metallic-gold accented glassmorphic discovery bar,
	 * and scroll-driven crossfade when exiting upward.
	 */

	/**
	 * @type {{
	 *   destination: string,
	 *   experience: string,
	 *   travelDate: string,
	 *   onSearch: (filters: { destination: string, experience: string, travelDate: string }) => void
	 * }}
	 */
	let {
		destination = $bindable(''),
		experience = $bindable(''),
		travelDate = $bindable('Oct 14 – Oct 18'),
		onSearch = () => {}
	} = $props();

	let scrollY = $state(0);
	let heroReady = $state(false);
	let reducedMotion = $state(false);

	onMount(() => {
		reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		heroReady = true;
	});

	// Multi-layer GPU parallax speeds: primary background slower, atmospheric mist layer slightly faster.
	let bgParallax = $derived(reducedMotion ? 0 : Math.min(scrollY * 0.28, 128));
	let mistParallax = $derived(reducedMotion ? 0 : Math.min(scrollY * 0.12, 54));
	let baseDuration = $derived(reducedMotion ? 0 : 850);

	/**
	 * Applies discovery filters and smoothly scrolls to the Catalog & Map section.
	 * @param {SubmitEvent} event
	 */
	function handleSubmit(event) {
		event.preventDefault();
		onSearch({ destination, experience, travelDate });
	}

	/**
	 * Smoothly scrolls down to Section 2 (Curated Escapes).
	 */
	function scrollToNext() {
		const el = document.querySelector('#destinations');
		if (el) {
			el.scrollIntoView({ behavior: 'smooth', block: 'start' });
		}
	}
</script>

<svelte:window bind:scrollY />

<section
	id="discover"
	use:sectionCrossfade={{ startActive: true }}
	class="relative min-h-screen w-full flex flex-col justify-between overflow-hidden bg-obsidian"
>
	<!-- Layer 1: Full-Bleed Atmospheric Twilight Cabin Background (Slow Parallax) -->
	<div
		class="absolute inset-0 will-change-transform pointer-events-none"
		style="transform: translate3d(0, {bgParallax}px, 0);"
	>
		{#if heroReady}
			<img
				in:fade={{ duration: reducedMotion ? 0 : 1100, easing: cubicOut }}
				src="/images/hero-lake-cabin.jpg"
				alt="Contemporary glass-and-timber cabin beside a still mountain lake at twilight"
				class="w-full h-full object-cover object-center scale-[1.09]"
			/>
		{:else}
			<img
				src="/images/hero-lake-cabin.jpg"
				alt="Contemporary glass-and-timber cabin beside a still mountain lake at twilight"
				class="w-full h-full object-cover object-center scale-[1.09] opacity-0"
			/>
		{/if}
	</div>

	<!-- Layer 2: Multi-Layer Forest Obsidian & Vignette Depth (Differential Parallax) -->
	<div
		class="absolute inset-0 will-change-transform pointer-events-none"
		style="transform: translate3d(0, {mistParallax}px, 0);"
	>
		<div
			class="absolute inset-0 bg-gradient-to-r from-[#0a0a0a]/92 via-[#0c1810]/55 to-transparent"
		></div>
		<div
			class="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-[#0a0a0a]/65"
		></div>
	</div>

	<!-- Fixed Navbar Offset -->
	<div class="h-24 shrink-0"></div>

	<!-- Main Hero Editorial Content & Gold-Accented Glassmorphic Search Bar -->
	<div
		class="relative z-20 flex-1 max-w-7xl w-full mx-auto px-6 sm:px-8 flex flex-col justify-end pb-8 pt-12 gap-10 md:gap-12"
	>
		{#if heroReady}
			<div class="max-w-2xl flex flex-col gap-5">
				<div
					in:fly={{ y: 18, duration: baseDuration, delay: reducedMotion ? 0 : 80, easing: cubicOut }}
					class="inline-flex items-center gap-3"
				>
					<span class="w-7 h-px bg-gold"></span>
					<span
						class="font-inter text-[11px] leading-[16px] tracking-[2.4px] font-medium uppercase text-gold-light"
					>
						ESCAPE INTO THE UNEXPECTED
					</span>
				</div>

				<h1
					in:fly={{ y: 26, duration: baseDuration, delay: reducedMotion ? 0 : 180, easing: cubicOut }}
					class="font-welcome text-[40px] leading-[46px] md:text-[66px] md:leading-[70px] tracking-[-0.5px] font-medium text-soft-white text-balance"
				>
					Find Your Place <span class="text-gold-gradient italic font-normal">Beyond</span> the Ordinary.
				</h1>

				<p
					in:fly={{ y: 24, duration: baseDuration, delay: reducedMotion ? 0 : 300, easing: cubicOut }}
					class="font-inter text-[16px] leading-[27px] md:text-[17px] md:leading-[29px] font-light text-dark-on-surface-variant max-w-xl text-pretty"
				>
					Discover extraordinary wilderness sanctuaries, crafted with charred timber and acoustic
					glass for quiet mornings and unhurried stillness.
				</p>
			</div>

			<!-- Glassmorphic Floating Search/Filter Bar with Subtle Gold Borders -->
			<div
				in:fly={{ y: 28, duration: baseDuration, delay: reducedMotion ? 0 : 420, easing: cubicOut }}
				class="w-full"
			>
				<form
					onsubmit={handleSubmit}
					aria-label="Retreat discovery search"
					class="rounded-2xl bg-[#0a0a0a]/65 backdrop-blur-xl border border-gold/20 shadow-[0_24px_60px_rgba(0,0,0,0.65)] p-5 sm:p-6 grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-0 items-center"
				>
					<label
						class="md:col-span-3 flex flex-col gap-1.5 md:pr-6 md:border-r md:border-white/10 cursor-pointer"
					>
						<span
							class="font-inter text-[11px] tracking-[1.6px] font-medium uppercase text-gold"
						>
							Destination
						</span>
						<select
							aria-label="Destination"
							bind:value={destination}
							class="w-full border-0 p-0 bg-transparent font-inter text-[15px] font-light text-soft-white focus:ring-0 cursor-pointer"
						>
							<option value="" class="bg-obsidian text-soft-white">Where do you want to go?</option>
							<option value="olympic" class="bg-obsidian text-soft-white">Olympic Peninsula, WA</option>
							<option value="cascades" class="bg-obsidian text-soft-white">North Cascades, WA</option>
							<option value="big-sur" class="bg-obsidian text-soft-white">Big Sur Redwoods, CA</option>
							<option value="mount-hood" class="bg-obsidian text-soft-white">Mount Hood, OR</option>
						</select>
					</label>

					<label
						class="md:col-span-3 flex flex-col gap-1.5 md:px-6 md:border-r md:border-white/10 cursor-pointer"
					>
						<span
							class="font-inter text-[11px] tracking-[1.6px] font-medium uppercase text-gold"
						>
							Experience
						</span>
						<select
							aria-label="Experience"
							bind:value={experience}
							class="w-full border-0 p-0 bg-transparent font-inter text-[15px] font-light text-soft-white focus:ring-0 cursor-pointer"
						>
							<option value="" class="bg-obsidian text-soft-white">Choose your escape</option>
							<option value="alpine" class="bg-obsidian text-soft-white">Alpine Sanctuary</option>
							<option value="lakefront" class="bg-obsidian text-soft-white">Lakefront Timber</option>
							<option value="forest" class="bg-obsidian text-soft-white">Deep Forest Glass</option>
						</select>
					</label>

					<label class="md:col-span-3 flex flex-col gap-1.5 md:px-6 cursor-pointer">
						<span
							class="font-inter text-[11px] tracking-[1.6px] font-medium uppercase text-gold"
						>
							Travel Date
						</span>
						<input
							type="text"
							bind:value={travelDate}
							placeholder="Select your dates"
							aria-label="Travel Date"
							class="w-full border-0 p-0 bg-transparent font-inter text-[15px] font-light text-soft-white placeholder:text-white/55 focus:ring-0"
						/>
					</label>

					<div class="md:col-span-3 flex md:justify-end">
						<button
							type="submit"
							class="w-full md:w-auto inline-flex items-center justify-center gap-2 rounded-lg px-6 py-3.5 bg-gradient-to-r from-[#c5a059] via-[#d7b573] to-[#c5a059] text-[#0a0a0a] font-inter text-xs font-semibold uppercase tracking-[0.08em] shadow-[0_0_24px_rgba(197,160,89,0.28)] hover:shadow-[0_0_32px_rgba(197,160,89,0.48)] hover:brightness-105 transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold group"
						>
							<span>Discover Destinations</span>
							<span
								class="material-symbols-outlined text-[16px] transition-transform duration-200 group-hover:translate-x-1"
								aria-hidden="true"
							>
								arrow_forward
							</span>
						</button>
					</div>
				</form>
			</div>
		{:else}
			<div class="h-[340px]" aria-hidden="true"></div>
		{/if}
	</div>

	<!-- Animated Scroll Indicator Arrow -->
	<div class="relative z-20 w-full pb-6 flex justify-center">
		{#if heroReady}
			<button
				in:fade={{ duration: baseDuration, delay: reducedMotion ? 0 : 520 }}
				type="button"
				onclick={scrollToNext}
				aria-label="Scroll to Curated Escapes"
				class="inline-flex flex-col items-center gap-1.5 text-gold-light/80 hover:text-gold-light transition-colors cursor-pointer"
			>
				<span class="font-inter text-[10px] uppercase tracking-[2.4px] font-medium">Scroll</span>
				<span class="material-symbols-outlined text-lg animate-scroll-cue" aria-hidden="true">
					keyboard_arrow_down
				</span>
			</button>
		{/if}
	</div>
</section>
