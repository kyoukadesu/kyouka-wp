/**
 * Vietnamese WordPress Developer Landing Page
 * Modern vanilla JavaScript - No dependencies
 */

document.addEventListener("DOMContentLoaded", () => {
	// ========================================
	// 1. STICKY HEADER ON SCROLL
	// ========================================
	const header = document.querySelector("header");
	let ticking = false;

	const updateHeader = () => {
		const scrollY = window.scrollY;

		if (header) {
			if (scrollY > 100) {
				header.classList.add("scrolled");
			} else {
				header.classList.remove("scrolled");
			}
		}

		ticking = false;
	};

	const onScroll = () => {
		if (!ticking) {
			window.requestAnimationFrame(updateHeader);
			ticking = true;
		}
	};

	window.addEventListener("scroll", onScroll, { passive: true });

	// ========================================
	// 2. MOBILE MENU TOGGLE
	// ========================================
	const hamburger = document.querySelector(".hamburger");
	const mobileMenu = document.querySelector(".mobile-menu");
	const mobileMenuLinks = document.querySelectorAll(".mobile-menu nav a");
	const body = document.body;

	const closeMobileMenu = () => {
		if (hamburger && mobileMenu) {
			hamburger.classList.remove("active");
			hamburger.setAttribute("aria-expanded", "false");
			mobileMenu.classList.remove("active");
			body.style.overflow = "";
		}
	};

	const toggleMobileMenu = () => {
		if (hamburger && mobileMenu) {
			const isActive = hamburger.classList.toggle("active");
			hamburger.setAttribute("aria-expanded", String(isActive));
			mobileMenu.classList.toggle("active");

			// Toggle body overflow
			body.style.overflow = isActive ? "hidden" : "";
		}
	};

	if (hamburger) {
		hamburger.addEventListener("click", toggleMobileMenu);
	}

	// Close menu when clicking on nav links
	mobileMenuLinks.forEach((link) => {
		link.addEventListener("click", closeMobileMenu);
	});

	// ========================================
	// 3. SMOOTH SCROLL NAVIGATION
	// ========================================
	const smoothScrollLinks = document.querySelectorAll('a[href^="#"]');
	const headerOffset = 80;

	const smoothScrollTo = (targetId) => {
		const targetElement = document.querySelector(targetId);

		if (targetElement) {
			const elementPosition = targetElement.getBoundingClientRect().top;
			const offsetPosition = elementPosition + window.scrollY - headerOffset;

			window.scrollTo({
				top: offsetPosition,
				behavior: "smooth",
			});
		}
	};

	smoothScrollLinks.forEach((link) => {
		link.addEventListener("click", (e) => {
			const href = link.getAttribute("href");

			// Only handle internal anchor links
			if (href && href !== "#" && href.startsWith("#")) {
				e.preventDefault();
				smoothScrollTo(href);

				// Close mobile menu if open
				closeMobileMenu();
			}
		});
	});

	// ========================================
	// 4. ACTIVE NAVIGATION HIGHLIGHT
	// ========================================
	const sections = document.querySelectorAll("section[id]");
	const navLinks = document.querySelectorAll('nav a[href^="#"]');

	const updateActiveNav = (entries) => {
		entries.forEach((entry) => {
			if (entry.isIntersecting) {
				const sectionId = entry.target.getAttribute("id");

				// Remove active class from all nav links
				navLinks.forEach((link) => {
					link.classList.remove("active");

					// Add active class to matching link
					const href = link.getAttribute("href");
					if (href === `#${sectionId}`) {
						link.classList.add("active");
					}
				});
			}
		});
	};

	if (sections.length > 0) {
		const navObserver = new IntersectionObserver(updateActiveNav, {
			root: null,
			rootMargin: "-20% 0px -70% 0px",
			threshold: 0,
		});

		sections.forEach((section) => {
			navObserver.observe(section);
		});
	}

	// ========================================
	// 5. FAQ ACCORDION
	// ========================================
	const faqQuestions = document.querySelectorAll(".faq-question");

	const closeAllFaqs = () => {
		document.querySelectorAll(".faq-item").forEach((item) => {
			item.classList.remove("active");
			const answer = item.querySelector(".faq-answer");
			if (answer) {
				answer.style.maxHeight = null;
			}
		});
	};

	const toggleFaq = (faqItem) => {
		const faqAnswer = faqItem.querySelector(".faq-answer");
		const isActive = faqItem.classList.contains("active");

		// Close all FAQs first
		closeAllFaqs();

		// If the clicked item wasn't active, open it
		if (!isActive) {
			faqItem.classList.add("active");
			if (faqAnswer) {
				faqAnswer.style.maxHeight = faqAnswer.scrollHeight + "px";
			}
		}
	};

	faqQuestions.forEach((question) => {
		question.addEventListener("click", () => {
			const faqItem = question.closest(".faq-item");
			if (faqItem) {
				toggleFaq(faqItem);
			}
		});

		// Keyboard accessibility: Enter and Space toggle FAQ
		question.addEventListener("keydown", (e) => {
			if (e.key === "Enter" || e.key === " ") {
				e.preventDefault();
				const faqItem = question.closest(".faq-item");
				if (faqItem) {
					toggleFaq(faqItem);
				}
			}
		});
	});

	// ========================================
	// 6. SCROLL ANIMATIONS (AOS-like)
	// ========================================
	const animatedElements = document.querySelectorAll("[data-aos]");

	const animateOnScroll = (entries, observer) => {
		entries.forEach((entry) => {
			if (entry.isIntersecting) {
				const element = entry.target;
				const delay = element.getAttribute("data-aos-delay");

				// Apply delay if specified
				if (delay) {
					element.style.transitionDelay = `${delay}ms`;
				}

				// Add animation class
				element.classList.add("aos-animate");

				// Unobserve after animation (animate once only)
				observer.unobserve(element);
			}
		});
	};

	if (animatedElements.length > 0) {
		const aosObserver = new IntersectionObserver(animateOnScroll, {
			root: null,
			rootMargin: "0px",
			threshold: 0.1,
		});

		animatedElements.forEach((element) => {
			aosObserver.observe(element);
		});
	}

	// ========================================
	// 7. SCROLL INDICATOR HIDE
	// ========================================
	const scrollIndicator = document.querySelector(".scroll-indicator");
	let indicatorHidden = false;

	const updateScrollIndicator = () => {
		if (scrollIndicator && !indicatorHidden) {
			if (window.scrollY > 200) {
				scrollIndicator.style.opacity = "0";
				scrollIndicator.style.pointerEvents = "none";
				indicatorHidden = true;
			}
		}
	};

	window.addEventListener("scroll", updateScrollIndicator, { passive: true });

	// ========================================
	// UTILITIES & ENHANCEMENTS
	// ========================================

	// Handle window resize - close mobile menu if window becomes desktop size
	let resizeTimer;
	window.addEventListener(
		"resize",
		() => {
			clearTimeout(resizeTimer);
			resizeTimer = setTimeout(() => {
				if (
					window.innerWidth > 640 &&
					mobileMenu?.classList.contains("active")
				) {
					closeMobileMenu();
				}
			}, 250);
		},
		{ passive: true },
	);

	// Portfolio hover effect for touch devices
	const portfolioItems = document.querySelectorAll(".portfolio-item");

	if ("ontouchstart" in window) {
		portfolioItems.forEach((item) => {
			let touchStarted = false;

			item.addEventListener(
				"touchstart",
				() => {
					touchStarted = true;
				},
				{ passive: true },
			);

			item.addEventListener("touchend", (e) => {
				if (touchStarted) {
					e.preventDefault();
					item.classList.toggle("touch-active");

					// Remove touch-active from other items
					portfolioItems.forEach((otherItem) => {
						if (otherItem !== item) {
							otherItem.classList.remove("touch-active");
						}
					});
				}
				touchStarted = false;
			});
		});
	}

	// Recalculate FAQ heights on window resize
	window.addEventListener(
		"resize",
		() => {
			const activeFaqItems = document.querySelectorAll(".faq-item.active");
			activeFaqItems.forEach((item) => {
				const answer = item.querySelector(".faq-answer");
				if (answer) {
					answer.style.maxHeight = answer.scrollHeight + "px";
				}
			});
		},
		{ passive: true },
	);

	// Initial call to set header state on page load
	updateHeader();
	updateScrollIndicator();
});
