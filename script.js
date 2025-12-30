// Mobile Menu Toggle
const mobileMenuToggle = document.querySelector(".mobile-menu-toggle")
const navLinks = document.querySelector(".nav-links")

mobileMenuToggle.addEventListener("click", () => {
  mobileMenuToggle.classList.toggle("active")
  navLinks.classList.toggle("active")
})

// Close mobile menu when clicking on a link
const navLinkItems = document.querySelectorAll(".nav-links a")
navLinkItems.forEach((link) => {
  link.addEventListener("click", () => {
    mobileMenuToggle.classList.remove("active")
    navLinks.classList.remove("active")
  })
})

// Smooth scroll offset for fixed navbar
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    const href = this.getAttribute("href")
    if (href === "#") return

    e.preventDefault()
    const target = document.querySelector(href)
    if (target) {
      const offsetTop = target.offsetTop - 80 // Account for fixed navbar
      window.scrollTo({
        top: offsetTop,
        behavior: "smooth",
      })
    }
  })
})

// Intersection Observer for fade-in animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1"
      entry.target.style.transform = "translateY(0)"
    }
  })
}, observerOptions)

// Observe sections for animation
document.querySelectorAll(".section").forEach((section) => {
  section.style.opacity = "0"
  section.style.transform = "translateY(20px)"
  section.style.transition = "opacity 0.6s ease, transform 0.6s ease"
  observer.observe(section)
})

// Optional: Update stats dynamically (placeholder for future integration)
// You can later fetch these from LeetCode API or update manually
function updateStats() {
  const problemsSolved = document.getElementById("problems-solved")
  const leetcodeRating = document.getElementById("leetcode-rating")

  // Placeholder values - update these with actual data
  problemsSolved.textContent = "250+"
  leetcodeRating.textContent = "1800+"
}

// Initialize stats on page load
window.addEventListener("load", updateStats)
