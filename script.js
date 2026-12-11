// Arrabola Srishanth — Portfolio scripts
// 1. Footer year updates automatically
// 2. Sections fade in as you scroll to them
// 3. Nav link highlights for the section currently on screen

// 1. Footer year
document.getElementById("year").textContent = new Date().getFullYear();

// 2. Reveal sections on scroll
const revealTargets = document.querySelectorAll(".section, .project");
revealTargets.forEach((el) => el.classList.add("reveal"));

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

revealTargets.forEach((el) => revealObserver.observe(el));

// 3. Highlight the nav link of the section in view
const navLinks = document.querySelectorAll(".site-nav a");
const sections = document.querySelectorAll("main section[id]");

const navObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navLinks.forEach((link) =>
          link.classList.toggle("active", link.getAttribute("href") === "#" + entry.target.id)
        );
      }
    });
  },
  { rootMargin: "-40% 0px -55% 0px" }
);

sections.forEach((section) => navObserver.observe(section));
