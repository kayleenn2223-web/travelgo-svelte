<script>
	/**
	 * Minimal Editorial Luxury Footer
	 * Anchors the base of the single-page experience with obsidian tones,
	 * subtle gold border framing, and smooth section navigation.
	 */

	/**
	 * @param {MouseEvent} event
	 * @param {string} href
	 */
	function jumpTo(event, href) {
		event.preventDefault();
		const target = document.querySelector(href);
		if (target) {
			target.scrollIntoView({ behavior: "smooth", block: "start" });
		}
	}
</script>

<footer class="bg-[#070707] border-t border-white/10 py-11">
	<div
		class="max-w-7xl mx-auto px-6 sm:px-8 flex flex-col md:flex-row items-center justify-between gap-5"
	>
		<div
			class="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 text-center sm:text-left"
		>
			<span
				class="font-headline text-[22px] font-medium text-soft-white tracking-wide"
			>
				TravelGO
			</span>
			<span class="hidden sm:inline text-gold/50">·</span>
			<span
				class="font-body text-[13px] font-light text-dark-on-surface-variant"
			>
				Secluded Wilderness Retreats
			</span>
		</div>

		<nav
			aria-label="Footer navigation"
			class="flex flex-wrap items-center justify-center gap-6"
		>
			<a
				href="#discover"
				onclick={(e) => jumpTo(e, "#discover")}
				class="font-label text-xs uppercase tracking-wider font-light text-dark-on-surface-variant hover:text-gold-light transition-colors"
			>
				Discover
			</a>
			<a
				href="#destinations"
				onclick={(e) => jumpTo(e, "#destinations")}
				class="font-label text-xs uppercase tracking-wider font-light text-dark-on-surface-variant hover:text-gold-light transition-colors"
			>
				Curated Escapes
			</a>
			<a
				href="#catalog"
				onclick={(e) => jumpTo(e, "#catalog")}
				class="font-label text-xs uppercase tracking-wider font-light text-dark-on-surface-variant hover:text-gold-light transition-colors"
			>
				Catalog &amp; Map
			</a>
			<a
				href="#lodge-detail"
				onclick={(e) => jumpTo(e, "#lodge-detail")}
				class="font-label text-xs uppercase tracking-wider font-light text-dark-on-surface-variant hover:text-gold-light transition-colors"
			>
				Reserve
			</a>
		</nav>

		<p
			class="font-body text-[12px] font-light text-dark-on-surface-variant"
		>
			© 2026 TravelGO Hospitality. All rights reserved.
		</p>
	</div>
</footer>
