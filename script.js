const revealItems = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => {
	entries.forEach((entry) => {
		if (entry.isIntersecting) {
			entry.target.classList.add('visible');
		}
	});
}, { threshold: 0.15 });

revealItems.forEach((item) => observer.observe(item));

const counters = document.querySelectorAll('.count');
let statsStarted = false;
const animateCount = () => {
	counters.forEach((counter) => {
		const target = Number(counter.dataset.target);
		const duration = 1400;
		const start = performance.now();

		const step = (timestamp) => {
			const progress = Math.min((timestamp - start) / duration, 1);
			counter.textContent = Math.floor(progress * target);
			if (progress < 1) {
				requestAnimationFrame(step);
			} else {
				counter.textContent = target;
			}
		};

		requestAnimationFrame(step);
	});
};

const heroCard = document.querySelector('.hero-card');
const statsObserver = new IntersectionObserver((entries) => {
	entries.forEach((entry) => {
		if (entry.isIntersecting && !statsStarted) {
			statsStarted = true;
			animateCount();
		}
	});
}, { threshold: 0.45 });

if (heroCard) {
	statsObserver.observe(heroCard);
}

const year = document.getElementById('year');
if (year) {
	year.textContent = new Date().getFullYear();
}

const blobs = document.querySelectorAll('.blob');
window.addEventListener('mousemove', (event) => {
	const x = (event.clientX / window.innerWidth - 0.5) * 24;
	const y = (event.clientY / window.innerHeight - 0.5) * 24;

	blobs.forEach((blob, index) => {
		const factor = (index + 1) * 0.5;
		blob.style.transform = `translate(${x * factor}px, ${y * factor}px)`;
	});
});
const themeBtn = document.getElementById("theme-toggle");

if (localStorage.getItem("theme") === "light") {
	document.body.classList.add("light");
	if (themeBtn) themeBtn.textContent = "☀️";
}

if (themeBtn) {
	themeBtn.addEventListener("click", () => {
		document.body.classList.toggle("light");

		if (document.body.classList.contains("light")) {
			localStorage.setItem("theme", "light");
			themeBtn.textContent = "☀️";
		} else {
			localStorage.setItem("theme", "dark");
			themeBtn.textContent = "🌙";
		}
	});
}
