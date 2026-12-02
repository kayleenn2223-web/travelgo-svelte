/**
 * Intersection Observer & Scroll-Driven Motion Actions for TravelGO.
 *
 * 1. `reveal`: One-time directional scroll reveal (`up`, `left` -50px, or `right` +50px)
 *    with a requestAnimationFrame paint guard so visible elements still transition smoothly.
 * 2. `onVisible`: Fires a one-time callback via IntersectionObserver when a container
 *    enters the viewport (used to trigger progress bar expansions and star animations).
 * 3. `sectionCrossfade`: Continuous scroll-driven opacity & translateY crossfade across
 *    sections, leaving `transform: none` when active so `position: sticky` keeps working.
 */

/**
 * Checks whether the OS/browser currently requests reduced motion.
 * @returns {boolean}
 */
export function prefersReducedMotion() {
	return (
		typeof window !== 'undefined' &&
		window.matchMedia('(prefers-reduced-motion: reduce)').matches
	);
}

/**
 * Applies a one-time directional fade-in reveal using IntersectionObserver.
 * @param {HTMLElement} node
 * @param {{ delay?: number, direction?: 'up' | 'left' | 'right', threshold?: number, rootMargin?: string }} [options]
 */
export function reveal(node, options = {}) {
	const {
		delay = 0,
		direction = 'up',
		threshold = 0.08,
		rootMargin = '0px 0px -32px 0px'
	} = options;

	if (typeof window === 'undefined' || prefersReducedMotion()) {
		node.classList.add('reveal-visible');
		return {};
	}

	const hiddenClass =
		direction === 'left'
			? 'reveal-hidden-left'
			: direction === 'right'
				? 'reveal-hidden-right'
				: 'reveal-hidden';

	node.style.setProperty('--reveal-delay', `${delay}ms`);
	node.classList.add(hiddenClass);

	let rafId = 0;

	const observer = new IntersectionObserver(
		(entries) => {
			for (const entry of entries) {
				if (entry.isIntersecting) {
					// Wait one animation frame so the browser paints the initial offset state first.
					rafId = window.requestAnimationFrame(() => {
						node.classList.add('reveal-visible');
					});
					observer.unobserve(node);
				}
			}
		},
		{ threshold, rootMargin }
	);

	observer.observe(node);

	return {
		destroy() {
			if (rafId) window.cancelAnimationFrame(rafId);
			observer.disconnect();
		}
	};
}

/**
 * Invokes a callback once when the observed container enters the viewport.
 * @param {HTMLElement} node
 * @param {{ callback: () => void, threshold?: number, rootMargin?: string }} options
 */
export function onVisible(node, options) {
	const { callback, threshold = 0.18, rootMargin = '0px 0px -40px 0px' } = options;

	if (typeof window === 'undefined' || prefersReducedMotion()) {
		callback();
		return {};
	}

	let rafId = 0;

	const observer = new IntersectionObserver(
		(entries) => {
			for (const entry of entries) {
				if (entry.isIntersecting) {
					rafId = window.requestAnimationFrame(() => {
						callback();
					});
					observer.unobserve(node);
				}
			}
		},
		{ threshold, rootMargin }
	);

	observer.observe(node);

	return {
		destroy() {
			if (rafId) window.cancelAnimationFrame(rafId);
			observer.disconnect();
		}
	};
}

/**
 * Smoothly fades and translates a section as it enters from below and exits above.
 * Keeps `transform: none` while active so sticky child sidebars are never broken.
 * @param {HTMLElement} node
 * @param {{ startActive?: boolean }} [options]
 */
export function sectionCrossfade(node, options = {}) {
	const { startActive = false } = options;

	if (typeof window === 'undefined' || prefersReducedMotion()) {
		node.style.opacity = '1';
		node.style.transform = 'none';
		return {};
	}

	node.style.willChange = 'transform, opacity';
	node.style.transition =
		'opacity 420ms cubic-bezier(0.22, 1, 0.36, 1), transform 420ms cubic-bezier(0.22, 1, 0.36, 1)';

	if (startActive) {
		node.style.opacity = '1';
		node.style.transform = 'none';
	}

	let rafId = 0;

	function updateState() {
		rafId = 0;
		const rect = node.getBoundingClientRect();
		const vh = window.innerHeight;

		if (rect.top > vh * 0.65 && !startActive) {
			const progress = Math.max(0, Math.min(1, (vh * 0.98 - rect.top) / (vh * 0.33)));
			node.style.opacity = progress.toFixed(3);
			const y = ((1 - progress) * 26).toFixed(1);
			node.style.transform = `translate3d(0, ${y}px, 0)`;
			return;
		}

		if (rect.bottom < vh * 0.45 && rect.top < -vh * 0.15) {
			const exitProgress = Math.max(0, Math.min(1, (vh * 0.45 - rect.bottom) / (vh * 0.45)));
			const opacity = Math.max(0.12, 1 - exitProgress * 0.88);
			const y = (-exitProgress * 20).toFixed(1);
			node.style.opacity = opacity.toFixed(3);
			node.style.transform = `translate3d(0, ${y}px, 0)`;
			return;
		}

		node.style.opacity = '1';
		node.style.transform = 'none';
	}

	function onScroll() {
		if (!rafId) {
			rafId = window.requestAnimationFrame(updateState);
		}
	}

	updateState();
	window.addEventListener('scroll', onScroll, { passive: true });
	window.addEventListener('resize', onScroll, { passive: true });

	return {
		destroy() {
			if (rafId) window.cancelAnimationFrame(rafId);
			window.removeEventListener('scroll', onScroll);
			window.removeEventListener('resize', onScroll);
		}
	};
}
