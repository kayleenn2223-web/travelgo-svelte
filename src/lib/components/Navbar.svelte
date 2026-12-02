<script>
	import { fade, fly } from "svelte/transition";

	/**
	 * Floating Glass Navigation Bar
	 * Fixed luxury sticky header (`backdrop-blur-xl bg-black/60 border-b border-white/10 z-50`)
	 * featuring refined serif wordmark, minimal links, and a glowing metallic gold CTA button.
	 */

	/** @type {{ onBookClick?: () => void }} */
	let { onBookClick = () => {} } = $props();

	let scrollY = $state(0);
	let mobileMenuOpen = $state(false);
	let signInModalOpen = $state(false);
	let emailInput = $state("");
	let signInSuccess = $state(false);

	let isScrolled = $derived(scrollY > 36);

	const navLinks = [
		{ label: "Discover", href: "#discover" },
		{ label: "Destinations", href: "#destinations" },
		{ label: "Catalog & Map", href: "#catalog" },
		{ label: "Sanctuary", href: "#lodge-detail" },
		{ label: "Reviews", href: "#reviews" },
	];

	/**
	 * Smoothly scrolls to a target section ID and closes the mobile drawer if open.
	 * @param {MouseEvent} event
	 * @param {string} href
	 */
	function handleNavClick(event, href) {
		event.preventDefault();
		mobileMenuOpen = false;
		const target = document.querySelector(href);
		if (target) {
			target.scrollIntoView({ behavior: "smooth", block: "start" });
		}
	}

	/**
	 * Handles sign-in form preview submission inside the luxury modal.
	 * @param {SubmitEvent} event
	 */
	function handleSignInSubmit(event) {
		event.preventDefault();
		if (emailInput.trim()) {
			signInSuccess = true;
		}
	}
</script>

<svelte:window bind:scrollY />

<header
	class="fixed top-0 inset-x-0 z-50 backdrop-blur-xl border-b transition-all duration-300 {isScrolled
		? 'bg-[#0a0a0a]/85 border-gold/20 shadow-[0_10px_40px_rgba(0,0,0,0.65)]'
		: 'bg-black/60 border-white/10'}"
>
	<div
		class="max-w-7xl mx-auto px-5 sm:px-8 py-3.5 flex items-center justify-between gap-4"
	>
		<!-- Brand Wordmark -->
		<a
			href="#discover"
			onclick={(e) => handleNavClick(e, "#discover")}
			class="font-headline text-[23px] leading-[28px] font-medium text-soft-white tracking-wider flex items-center gap-2.5 hover:text-gold-light transition-colors duration-200"
		>
			<span
				class="w-1.5 h-1.5 rounded-full bg-gold shadow-[0_0_8px_#c5a059]"
				aria-hidden="true"
			></span>
			<span>TravelGO</span>
		</a>

		<!-- Desktop Anchor Links -->
		<nav
			aria-label="Primary navigation"
			class="hidden lg:flex items-center gap-8"
		>
			{#each navLinks as link}
				<a
					href={link.href}
					onclick={(e) => handleNavClick(e, link.href)}
					class="font-label text-[13px] font-light tracking-[0.06em] uppercase text-dark-on-surface/75 hover:text-gold-light transition-colors duration-200 relative py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-px after:bg-gold hover:after:w-full after:transition-all after:duration-300"
				>
					{link.label}
				</a>
			{/each}
		</nav>

		<!-- Right Actions: Sign In + Glowing Gold CTA -->
		<div class="flex items-center gap-2 sm:gap-4">
			<button
				type="button"
				onclick={() => {
					signInSuccess = false;
					signInModalOpen = true;
				}}
				class="hidden sm:inline-flex font-label text-[13px] font-light tracking-wider uppercase text-dark-on-surface/80 hover:text-gold-light transition-colors duration-200 px-3 py-2 cursor-pointer"
			>
				Sign In
			</button>

			<button
				type="button"
				onclick={onBookClick}
				class="inline-flex items-center justify-center rounded-full px-5 sm:px-6 py-2.5 bg-gradient-to-r from-[#c5a059] via-[#d8b674] to-[#c5a059] text-[#0a0a0a] font-label text-xs font-semibold tracking-[0.08em] uppercase shadow-[0_0_22px_rgba(197,160,89,0.28)] hover:shadow-[0_0_32px_rgba(197,160,89,0.5)] hover:brightness-105 transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
			>
				Book Your Stay
			</button>

			<!-- Mobile Hamburger Button -->
			<button
				type="button"
				aria-label={mobileMenuOpen
					? "Close navigation menu"
					: "Open navigation menu"}
				aria-expanded={mobileMenuOpen}
				onclick={() => (mobileMenuOpen = !mobileMenuOpen)}
				class="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/5 border border-white/10 text-soft-white hover:border-gold/40 transition-colors cursor-pointer"
			>
				<span class="material-symbols-outlined text-xl">
					{mobileMenuOpen ? "close" : "menu"}
				</span>
			</button>
		</div>
	</div>

	<!-- Mobile Slide-Down Glass Drawer -->
	{#if mobileMenuOpen}
		<div
			transition:fly={{ y: -12, duration: 220 }}
			class="lg:hidden border-t border-white/10 bg-[#0a0a0a]/95 backdrop-blur-xl px-6 py-5 flex flex-col gap-2"
		>
			<nav aria-label="Mobile navigation" class="flex flex-col gap-1">
				{#each navLinks as link}
					<a
						href={link.href}
						onclick={(e) => handleNavClick(e, link.href)}
						class="px-3 py-2.5 rounded-md font-label text-xs uppercase tracking-widest text-dark-on-surface hover:bg-white/5 hover:text-gold-light transition-colors"
					>
						{link.label}
					</a>
				{/each}
			</nav>
			<div
				class="pt-3 mt-1 border-t border-white/10 flex items-center justify-between gap-3"
			>
				<button
					type="button"
					onclick={() => {
						mobileMenuOpen = false;
						signInModalOpen = true;
					}}
					class="px-3 py-2 font-label text-xs uppercase tracking-widest text-dark-on-surface-variant hover:text-soft-white"
				>
					Sign In
				</button>
				<button
					type="button"
					onclick={() => {
						mobileMenuOpen = false;
						onBookClick();
					}}
					class="rounded-full px-5 py-2 bg-gold text-[#0a0a0a] font-label text-xs font-semibold uppercase tracking-wider"
				>
					Book Your Stay
				</button>
			</div>
		</div>
	{/if}
</header>

<!-- Minimalist Member Sign-In Modal -->
{#if signInModalOpen}
	<div
		transition:fade={{ duration: 180 }}
		class="fixed inset-0 z-50 bg-black/80 backdrop-blur-xl flex items-center justify-center p-4"
		role="dialog"
		aria-modal="true"
		aria-labelledby="signin-modal-title"
	>
		<div
			transition:fly={{ y: 16, duration: 240 }}
			class="w-full max-w-md rounded-2xl bg-[#0e1310] border border-gold/25 shadow-2xl p-6 sm:p-8 flex flex-col gap-5"
		>
			<div class="flex items-start justify-between gap-4">
				<div>
					<p
						class="font-label text-[11px] uppercase tracking-[2px] text-gold mb-1"
					>
						Private Concierge
					</p>
					<h2
						id="signin-modal-title"
						class="font-headline text-2xl text-soft-white"
					>
						Member Access
					</h2>
				</div>
				<button
					type="button"
					aria-label="Close sign in dialog"
					onclick={() => (signInModalOpen = false)}
					class="w-9 h-9 rounded-full bg-white/5 border border-white/10 text-dark-on-surface-variant hover:text-gold-light flex items-center justify-center transition-colors cursor-pointer"
				>
					<span class="material-symbols-outlined text-lg">close</span>
				</button>
			</div>

			{#if signInSuccess}
				<div
					class="rounded-xl bg-forest-obsidian border border-gold/30 p-4 flex flex-col gap-2"
				>
					<p
						class="font-title text-sm font-bold text-gold-light flex items-center gap-2"
					>
						<span class="material-symbols-outlined text-base">
							mark_email_read
						</span>
						Invitation Dispatched
					</p>
					<p
						class="font-body text-sm font-light text-dark-on-surface-variant"
					>
						A private sign-in link has been sent to <span
							class="text-soft-white"
						>
							{emailInput}
						</span>.
					</p>
				</div>
			{:else}
				<form onsubmit={handleSignInSubmit} class="flex flex-col gap-4">
					<label class="flex flex-col gap-1.5">
						<span
							class="font-label text-[11px] uppercase tracking-[1.6px] text-dark-on-surface-variant"
						>
							Email Address
						</span>
						<input
							type="email"
							required
							bind:value={emailInput}
							placeholder="guest@sylvanhaven.com"
							class="w-full rounded-lg border border-white/15 bg-black/50 px-3.5 py-2.5 font-body text-sm font-light text-soft-white placeholder:text-white/35 focus:border-gold focus:ring-1 focus:ring-gold"
						/>
					</label>
					<button
						type="submit"
						class="w-full rounded-lg py-2.5 bg-gradient-to-r from-[#c5a059] to-[#dfbf7f] text-[#0a0a0a] font-label text-xs font-semibold uppercase tracking-[0.08em] shadow-[0_0_20px_rgba(197,160,89,0.25)] hover:brightness-105 transition-all cursor-pointer"
					>
						Request Access Link
					</button>
				</form>
			{/if}
		</div>
	</div>
{/if}
