/* ===== DARK MODE TOGGLE (SEO + ACCESSIBILITY) ===== */
const toggleBtn = document.createElement("button");
toggleBtn.className = "toggle-btn";
toggleBtn.setAttribute("aria-label", "Toggle dark mode");
toggleBtn.setAttribute("type", "button");
toggleBtn.textContent = "🌙 Dark Mode";

document.body.appendChild(toggleBtn);

// Load saved preference (SEO UX boost)
const savedTheme = localStorage.getItem("theme");
if (savedTheme === "dark") {
  document.body.classList.add("dark-mode");
  toggleBtn.textContent = "☀️ Light Mode";
}

toggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");

  const isDark = document.body.classList.contains("dark-mode");
  toggleBtn.textContent = isDark ? "☀️ Light Mode" : "🌙 Dark Mode";

  // Save user preference
  localStorage.setItem("theme", isDark ? "dark" : "light");
});

/* ===== SCROLL TO TOP BUTTON ===== */
const scrollBtn = document.createElement("button");
scrollBtn.className = "scroll-top";
scrollBtn.setAttribute("aria-label", "Scroll to top");
scrollBtn.setAttribute("type", "button");
scrollBtn.textContent = "⬆";

document.body.appendChild(scrollBtn);

// Passive listener = better performance (Core Web Vitals)
window.addEventListener(
  "scroll",
  () => {
    scrollBtn.style.display = window.scrollY > 300 ? "block" : "none";
  },
  { passive: true }
);

scrollBtn.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});

/* ===== SMOOTH SCROLL (SEO-SAFE) ===== */
document.querySelectorAll("nav a[href^='#']").forEach(link => {
  link.addEventListener("click", e => {
    const targetId = link.getAttribute("href");
    const target = document.querySelector(targetId);

    if (target) {
      e.preventDefault();

      target.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });

      // Update URL without reload (SEO + accessibility)
      history.pushState(null, "", targetId);
    }
  });
});
