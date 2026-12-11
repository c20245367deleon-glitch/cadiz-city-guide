import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

if (!reducedMotion.matches) {
	const media = gsap.matchMedia();

	media.add('(min-width: 1px)', () => {
		const hero = document.querySelector('.hero');
		if (hero) {
			gsap.fromTo(
				hero.querySelectorAll('.hero__eyebrow, h1, .hero__tagline, .hero .button'),
				{ autoAlpha: 0, y: 22 },
				{ autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.12, ease: 'power2.out', delay: 0.15 },
			);
		}

		const pageHero = document.querySelector('.page-hero__content');
		if (pageHero) {
			gsap.fromTo(pageHero.children, { autoAlpha: 0, y: 24 }, {
				autoAlpha: 1,
				y: 0,
				duration: 0.75,
				stagger: 0.1,
				ease: 'power2.out',
			});
		}

		gsap.utils.toArray('.reveal').forEach((element) => {
			gsap.fromTo(element, { autoAlpha: 0, y: 26 }, {
				autoAlpha: 1,
				y: 0,
				duration: 0.7,
				ease: 'power2.out',
				scrollTrigger: {
					trigger: element,
					start: 'top 88%',
					once: true,
				},
			});
		});

		gsap.to('.reading-progress span', {
			scaleX: 1,
			ease: 'none',
			scrollTrigger: { trigger: document.documentElement, start: 'top top', end: 'bottom bottom', scrub: 0.25 },
		});
	});
}
