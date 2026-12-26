(() => {
	const STYLE_ID = 'cw-christmas-style';
	const SNOW_LAYER_ID = 'cw-christmas-snow';

	function isChristmasSeason() {
		const now = new Date();
		const currentYear = now.getFullYear();
		const startDate = new Date(currentYear, 10, 25, 0, 0, 0, 0); // Nov 25
		const endDate = new Date(currentYear, 11, 26, 12, 0, 0, 0); // Dec 26 noon, exclusive

		return now >= startDate && now < endDate;
	}


	function injectStyles() {
		if (document.getElementById(STYLE_ID)) {
			return;
		}

		const style = document.createElement('style');
		style.id = STYLE_ID;
		style.textContent = `
			#${SNOW_LAYER_ID} {
				position: fixed;
				inset: 0;
				pointer-events: none;
				overflow: hidden;
				z-index: 70;
			}

			.cw-christmas-snowflake {
				position: absolute;
				top: -12vh;
				left: 0;
				color: #fff;
				/* Blue rim so the white flakes still read on white page sections
				   (cropwatch.io is mostly white), not only over dark heroes. */
				text-shadow:
					0 0 1px rgba(23, 62, 122, 0.9),
					0 0 3px rgba(44, 108, 183, 0.65),
					0 0 8px rgba(255, 255, 255, 0.6);
				animation-name: cw-christmas-fall;
				animation-timing-function: linear;
				/* !important (with the per-flake duration set as important inline)
				   so the snow keeps falling even where a site-wide
				   prefers-reduced-motion reset forces every animation to a single
				   0.01ms pass, which would otherwise park each flake off screen at
				   top:-12vh. The snow is meant to fall for every visitor. */
				animation-iteration-count: infinite !important;
				will-change: transform;
			}

			@keyframes cw-christmas-fall {
				from {
					transform: translate3d(0, -15vh, 0) rotate(0deg);
				}
				to {
					transform: translate3d(var(--drift, 0px), 110vh, 0) rotate(360deg);
				}
			}
		`;

		document.head.appendChild(style);
	}

	function createSnowLayer() {
		if (document.getElementById(SNOW_LAYER_ID)) {
			return;
		}

		const snowLayer = document.createElement('div');
		snowLayer.id = SNOW_LAYER_ID;
		snowLayer.setAttribute('aria-hidden', 'true');

		const snowflakeCount = window.matchMedia('(max-width: 768px)').matches ? 20 : 32;
		for (let i = 0; i < snowflakeCount; i += 1) {
			const flake = document.createElement('span');
			flake.className = 'cw-christmas-snowflake';
			flake.textContent = '❄';

			const size = 0.55 + Math.random() * 0.65;
			const duration = 7 + Math.random() * 9;
			const delay = -Math.random() * duration;
			const left = Math.random() * 100;
			const drift = -45 + Math.random() * 90;
			const opacity = 0.55 + Math.random() * 0.45;

			flake.style.left = `${left}vw`;
			flake.style.fontSize = `${size}rem`;
			flake.style.opacity = `${opacity}`;
			flake.style.setProperty('animation-duration', `${duration}s`, 'important');
			flake.style.animationDelay = `${delay}s`;
			flake.style.setProperty('--drift', `${drift}px`);

			snowLayer.appendChild(flake);
		}

		document.body.appendChild(snowLayer);
	}

	function addTreeToHeader() {
		const picture = document.querySelector('#header-logo')?.closest('picture');
		const source = picture?.querySelector('source');
		const img = picture?.querySelector('img');

		if (source) {
			source.type = 'image/webp';
			source.srcset = '/cropwatch_icons/christmas_cropwatch.webp';
		}
		if (img) img.src = '/cropwatch_icons/christmas_cropwatch.png';
	}

	function initChristmasDecor() {
		injectStyles();
		createSnowLayer();
		addTreeToHeader();
	}

	if (!isChristmasSeason()) {
		return;
	}

	if (document.readyState === 'loading') {
		document.addEventListener('DOMContentLoaded', initChristmasDecor, { once: true });
	} else {
		initChristmasDecor();
	}
})();
