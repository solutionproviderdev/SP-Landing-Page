document.addEventListener('DOMContentLoaded', () => {
	// Initialize dataLayer for page view tracking
	window.dataLayer = window.dataLayer || [];
	dataLayer.push({
		'event': 'pageView',
		'pageTitle': document.title,
		'pageUrl': window.location.href
	});

	// Select the stats section and all stat numbers
	const statsSection = document.getElementById('stats');
	if (statsSection) {
		const statsNumbers = statsSection.querySelectorAll('h3');

		// Helper function to animate the counter
		const animateCounter = (element, target) => {
			const duration = 2000; // Animation duration in milliseconds
			const increment = target / (duration / 16); // Increment value per frame
			let current = 0;

			const updateCounter = () => {
				current += increment;
				if (current >= target) {
					element.textContent = Math.ceil(target) + '+'; // Append "+" to the final value
				} else {
					element.textContent = Math.ceil(current) + '+'; // Append "+" during the animation
					requestAnimationFrame(updateCounter);
				}
			};

			updateCounter();
		};

		// Intersection Observer to detect when the stats section is in view
		const observer = new IntersectionObserver(
			(entries, observer) => {
				entries.forEach(entry => {
					if (entry.isIntersecting) {
						// Track stats section view
						dataLayer.push({
							'event': 'sectionView',
							'sectionName': 'stats',
							'sectionId': 'stats'
						});

						statsNumbers.forEach(stat => {
							const target = parseInt(stat.textContent.replace('+', ''));
							animateCounter(stat, target);
						});

						// Disconnect the observer to prevent re-triggering
						observer.disconnect();
					}
				});
			},
			{ threshold: 0.5 } // Trigger when 50% of the section is visible
		);

		// Observe the stats section
		observer.observe(statsSection);
	}

	// Track CTA button clicks
	const ctaButtons = document.querySelectorAll('.bg-sky-600, .bg-sky-700');
	ctaButtons.forEach(button => {
		button.addEventListener('click', function(e) {
			dataLayer.push({
				'event': 'ctaClick',
				'ctaText': this.textContent.trim(),
				'ctaUrl': this.href || '',
				'ctaLocation': 'body'
			});
		});
	});

	// Track navigation link clicks
	const navLinks = document.querySelectorAll('nav a');
	navLinks.forEach(link => {
		link.addEventListener('click', function(e) {
			dataLayer.push({
				'event': 'navigationClick',
				'linkText': this.textContent.trim(),
				'linkUrl': this.href || '',
				'linkLocation': 'navigation'
			});
		});
	});

	// Track phone number clicks
	const phoneLinks = document.querySelectorAll('a[href^="tel:"]');
	phoneLinks.forEach(link => {
		link.addEventListener('click', function(e) {
			dataLayer.push({
				'event': 'phoneClick',
				'phoneNumber': this.href.replace('tel:', ''),
				'linkLocation': this.closest('section')?.id || 'unknown'
			});
		});
	});

	// Track social media clicks
	const socialLinks = document.querySelectorAll('a[href*="facebook.com"], a[href*="instagram.com"], a[href*="linkedin.com"], a[href*="twitter.com"]');
	socialLinks.forEach(link => {
		link.addEventListener('click', function(e) {
			let platform = 'unknown';
			if (this.href.includes('facebook.com')) platform = 'facebook';
			if (this.href.includes('instagram.com')) platform = 'instagram';
			if (this.href.includes('linkedin.com')) platform = 'linkedin';
			if (this.href.includes('twitter.com')) platform = 'twitter';

			dataLayer.push({
				'event': 'socialClick',
				'socialPlatform': platform,
				'socialUrl': this.href
			});
		});
	});
});

// Toggle Mobile Menu
const menuToggle = document.getElementById('menu-toggle');
const mobileMenu = document.getElementById('mobile-menu');

menuToggle.addEventListener('click', () => {
	mobileMenu.classList.toggle('hidden');
});

// Form Submission with DataLayer tracking
function handleFormSubmission(event, formId) {
	event.preventDefault(); // Prevent default form submission

	const formData = new FormData(event.target);

	// Create an object from the FormData
	const data = {};
	formData.forEach((value, key) => {
		data[key] = value;
	});

	console.log(data); // Log the entire form data as an object

	// Push form submission event to dataLayer
	window.dataLayer = window.dataLayer || [];
	dataLayer.push({
		'event': 'formSubmission',
		'formType': 'contact',
		'formId': formId,
		'formData': {
			'name': data.name,
			'email': data.email,
			'phone': data.phone,
			'projectLocation': data.projectLocation,
			'budget': data.budget,
			'contactPreference': data.contactPreference
		}
	});

	// Redirect to thank you page
	window.location.href = '/pages/thank-you.html';
}

// Main contact form handler
const contactForm = document.getElementById('contactForm');
if (contactForm) {
	contactForm.addEventListener('submit', function (event) {
		handleFormSubmission(event, 'contactForm');
	});
}

// Modal contact form handler
const modalContactForm = document.getElementById('modalContactForm');
if (modalContactForm) {
	modalContactForm.addEventListener('submit', function (event) {
		handleFormSubmission(event, 'modalContactForm');
	});
}

// Track form field interactions
document.querySelectorAll('#contactForm input, #contactForm textarea').forEach(field => {
	field.addEventListener('focus', function() {
		window.dataLayer = window.dataLayer || [];
		dataLayer.push({
			'event': 'formInteraction',
			'formType': 'contact',
			'formId': 'contactForm',
			'fieldName': this.name,
			'interactionType': 'focus'
		});
	});
});


// Close modal when "Close" button is clicked
document.getElementById('closeModal').addEventListener('click', function () {
	const modal = document.getElementById('thankYouModal');
	modal.classList.add('hidden');
});

// FAQ Accordion
document.querySelectorAll('[data-target]').forEach(button => {
	button.addEventListener('click', () => {
		const targetId = button.getAttribute('data-target');
		const targetElement = document.getElementById(targetId);
		const icon = button.querySelector(`[data-icon="${targetId}"]`);

		// Close all other accordions
		document.querySelectorAll('.faq-answer').forEach(el => {
			if (el !== targetElement) {
				el.classList.add('hidden');
			}
		});

		// Reset all icons
		document.querySelectorAll('.faq-icon').forEach(el => {
			if (el !== icon) {
				el.classList.remove('rotate-180');
			}
		});

		// Toggle the current accordion
		targetElement.classList.toggle('hidden');
		icon.classList.toggle('rotate-180');
	});
});

document.addEventListener('DOMContentLoaded', () => {
	// Filter functionality
	const filterButtons = document.querySelectorAll('.filter-btn');
	const galleryItems = document.querySelectorAll('.gallery-item');

	filterButtons.forEach(button => {
		button.addEventListener('click', () => {
			const category = button.dataset.category;

			galleryItems.forEach(item => {
				if (category === 'all' || item.dataset.category === category) {
					item.classList.remove('hidden');
				} else {
					item.classList.add('hidden');
				}
			});
		});
	});
});

document.addEventListener('DOMContentLoaded', () => {
	const modal = document.getElementById('contactModal');
	const closeModal = document.getElementById('closeModal');

	// Show modal on load
	setTimeout(() => {
		modal.classList.remove('hidden');
	}, 500);

	// Close modal on close button click
	closeModal.addEventListener('click', () => {
		modal.classList.add('hidden');
	});

	// Close modal when clicking outside the modal content
	modal.addEventListener('click', event => {
		if (event.target === modal) {
			modal.classList.add('hidden');
		}
	});
});
