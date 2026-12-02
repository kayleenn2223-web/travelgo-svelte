/**
 * Central structured dataset for TravelGO wilderness lodges.
 * Used across Curated Escapes (Section 2), Catalog & Map (Section 3),
 * and the Lodge Detail & Reviews view (Section 4) so state stays synchronized.
 */

/**
 * @typedef {Object} LodgeReview
 * @property {string} id
 * @property {string} author
 * @property {string} initials
 * @property {string} date
 * @property {string} rating
 * @property {string} comment
 */

/**
 * @typedef {Object} Lodge
 * @property {string} id
 * @property {string} slug
 * @property {string} name
 * @property {string} location
 * @property {string} regionKey
 * @property {string} experience
 * @property {number} price
 * @property {number} rating
 * @property {number} reviewCount
 * @property {number} guests
 * @property {number} bedrooms
 * @property {number} beds
 * @property {number} baths
 * @property {string} highlightTag
 * @property {string[]} amenities
 * @property {string[]} filterAmenities
 * @property {string} image
 * @property {string} imageAlt
 * @property {string[]} gallery
 * @property {string} description
 * @property {{ title: string, detail: string, icon: string }[]} suites
 * @property {{ top: string, left: string }} mapCoords
 * @property {boolean} defaultFavorite
 */

/** @type {Lodge[]} */
export const lodges = [
	{
		id: 'pinecone-ridge',
		slug: 'pinecone-ridge-glass-cabin',
		name: 'The Pinecone Ridge Glass Cabin',
		location: 'Olympic Peninsula, Washington',
		regionKey: 'olympic',
		experience: 'forest',
		price: 350,
		rating: 4.9,
		reviewCount: 120,
		guests: 4,
		bedrooms: 2,
		beds: 2,
		baths: 1.5,
		highlightTag: '4 Guests · Cedar Deck',
		amenities: ['Wi-Fi', 'Hot tub', 'Fire pit'],
		filterAmenities: ['Fireplace', 'Hot Tub', 'Mountain View'],
		image: '/images/hero-forest-dawn.jpg',
		imageAlt: 'The Pinecone Ridge Glass Cabin nestled in a misty evergreen forest at dawn',
		gallery: [
			'/images/hero-forest-dawn.jpg',
			'/images/gallery-soaking-tub.jpg',
			'/images/gallery-deck-firepit.jpg',
			'/images/lodge-cascade-moss.jpg',
			'/images/lodge-cedar-ridge.jpg'
		],
		description:
			'Cantilevered above a quiet cedar ravine on the Olympic Peninsula, The Pinecone Ridge Glass Cabin pairs charred Douglas fir joinery with triple-pane acoustic glass. Wake to drifting morning mist, brew pour-over coffee beside the basalt hearth, and unwind in the private cedar soaking tub under old-growth canopy.',
		suites: [
			{
				title: 'Primary Forest Suite',
				detail: '1 King platform bed · Panoramic glass',
				icon: 'king_bed'
			},
			{
				title: 'Timber Mezzanine Loft',
				detail: '1 Queen bed · Skylight canopy',
				icon: 'bed'
			}
		],
		mapCoords: { top: '28%', left: '26%' },
		defaultFavorite: false
	},
	{
		id: 'cascade-moss',
		slug: 'cascade-moss-pavilion',
		name: 'Cascade Moss Pavilion',
		location: 'North Cascades, Washington',
		regionKey: 'cascades',
		experience: 'lakefront',
		price: 320,
		rating: 4.8,
		reviewCount: 84,
		guests: 2,
		bedrooms: 1,
		beds: 1,
		baths: 1,
		highlightTag: '2 Guests · Soaking Tub',
		amenities: ['Wi-Fi', 'Hot tub', 'Fireplace'],
		filterAmenities: ['Fireplace', 'Hot Tub'],
		image: '/images/lodge-cascade-moss.jpg',
		imageAlt: 'Cascade Moss Pavilion beside a tranquil forest stream in the North Cascades',
		gallery: [
			'/images/lodge-cascade-moss.jpg',
			'/images/gallery-soaking-tub.jpg',
			'/images/hero-lake-cabin.jpg',
			'/images/gallery-deck-firepit.jpg',
			'/images/hero-forest-dawn.jpg'
		],
		description:
			'Tucked beside a glacial snowmelt stream in the North Cascades, Cascade Moss Pavilion is an intimate timber-and-steel sanctuary designed for two. Listen to rushing water from the covered cedar verandah or sink into the heated stone plunge after dusk.',
		suites: [
			{
				title: 'Riverstone Sanctuary Suite',
				detail: '1 King canopy bed · Creekside deck',
				icon: 'king_bed'
			},
			{
				title: 'Cedar Tea Alcove',
				detail: 'Tatami reading lounge · Wood stove',
				icon: 'weekend'
			}
		],
		mapCoords: { top: '44%', left: '58%' },
		defaultFavorite: true
	},
	{
		id: 'ember-hearth',
		slug: 'ember-hearth-timber-lodge',
		name: 'Ember Hearth Timber Lodge',
		location: 'Big Sur Redwoods, California',
		regionKey: 'big-sur',
		experience: 'forest',
		price: 410,
		rating: 5.0,
		reviewCount: 96,
		guests: 6,
		bedrooms: 3,
		beds: 3,
		baths: 2.5,
		highlightTag: '6 Guests · Stone Hearth',
		amenities: ['Wi-Fi', 'Fire pit', 'Pet friendly'],
		filterAmenities: ['Fireplace', 'Hot Tub', 'Pet Friendly'],
		image: '/images/lodge-ember-hearth.jpg',
		imageAlt: 'Ember Hearth Timber Lodge nestled among tall Big Sur redwoods at dusk',
		gallery: [
			'/images/lodge-ember-hearth.jpg',
			'/images/gallery-deck-firepit.jpg',
			'/images/gallery-soaking-tub.jpg',
			'/images/hero-forest-dawn.jpg',
			'/images/lodge-cedar-ridge.jpg'
		],
		description:
			'Anchored into a coastal redwood ridge above Big Sur, Ember Hearth Timber Lodge centers around a monumental monolithic basalt fireplace. Designed for unhurried gatherings, the lodge opens onto a wraparound redwood terrace overlooking the Pacific fog line.',
		suites: [
			{
				title: 'Redwood Canopy Master',
				detail: '1 California King · Private hearth',
				icon: 'king_bed'
			},
			{
				title: 'West Ridge Guest Wing',
				detail: '2 Queen beds · Coastal forest view',
				icon: 'bed'
			}
		],
		mapCoords: { top: '62%', left: '34%' },
		defaultFavorite: false
	},
	{
		id: 'cedar-ridge',
		slug: 'cedar-ridge-alpine-sanctuary',
		name: 'Cedar Ridge Alpine Sanctuary',
		location: 'Mount Hood, Oregon',
		regionKey: 'mount-hood',
		experience: 'alpine',
		price: 295,
		rating: 4.9,
		reviewCount: 73,
		guests: 4,
		bedrooms: 2,
		beds: 2,
		baths: 2,
		highlightTag: '4 Guests · Alpine View',
		amenities: ['Wi-Fi', 'Mountain view', 'Hot tub'],
		filterAmenities: ['Fireplace', 'Hot Tub', 'Mountain View'],
		image: '/images/lodge-cedar-ridge.jpg',
		imageAlt: 'Cedar Ridge Alpine Sanctuary overlooking misty evergreen peaks near Mount Hood',
		gallery: [
			'/images/lodge-cedar-ridge.jpg',
			'/images/hero-lake-cabin.jpg',
			'/images/gallery-soaking-tub.jpg',
			'/images/gallery-deck-firepit.jpg',
			'/images/lodge-ember-hearth.jpg'
		],
		description:
			'Set along a high timberline ridge facing Mount Hood, Cedar Ridge Alpine Sanctuary pairs pitched dark cedar eaves with heated basalt floors. Spend crisp afternoons on backcountry trails before watching alpenglow fade across the Cascades.',
		suites: [
			{
				title: 'Glacier View Primary',
				detail: '1 King bed · Floor-to-ceiling gable',
				icon: 'king_bed'
			},
			{
				title: 'Pine Study & Bunk Room',
				detail: '1 Queen bed · Writing desk',
				icon: 'bed'
			}
		],
		mapCoords: { top: '34%', left: '72%' },
		defaultFavorite: false
	}
];

export const amenityHighlights = [
	{ icon: 'landscape', label: 'Mountain & ridge view' },
	{ icon: 'kitchen', label: "Chef's kitchen & espresso bar" },
	{ icon: 'work', label: 'Dedicated workspace & fiber Wi-Fi' },
	{ icon: 'fireplace', label: 'Indoor basalt wood-burning fireplace' },
	{ icon: 'hot_tub', label: 'Private outdoor cedar soaking tub' },
	{ icon: 'local_fire_department', label: 'Terrace stone fire pit' }
];

export const ratingBreakdown = [
	{ label: 'Cleanliness', score: '4.9', width: '98%' },
	{ label: 'Accuracy', score: '5.0', width: '100%' },
	{ label: 'Location', score: '5.0', width: '100%' },
	{ label: 'Communication', score: '4.8', width: '96%' }
];

/** @type {LodgeReview[]} */
export const guestReviews = [
	{
		id: 'clara-vance',
		author: 'Clara Vance',
		initials: 'CV',
		date: 'September 2026',
		rating: '5.0',
		comment:
			'Watching the morning fog lift through the floor-to-ceiling glass while sitting by the fireplace felt restorative in a way no hotel has ever matched.'
	},
	{
		id: 'marcus-elena',
		author: 'Marcus & Elena Lin',
		initials: 'ML',
		date: 'August 2026',
		rating: '4.9',
		comment:
			'Every detail from the cedar soaking tub to the stocked pour-over bar was thoughtfully curated. Complete silence and privacy.'
	}
];
