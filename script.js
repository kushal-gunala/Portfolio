document.addEventListener("DOMContentLoaded", () => {
  // Smooth scrolling for navigation links
  const navLinks = document.querySelectorAll("nav a")

  navLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault()
      const targetId = link.getAttribute("href")
      const targetSection = document.querySelector(targetId)

      if (targetSection) {
        targetSection.scrollIntoView({
          behavior: "smooth",
          block: "start",
        })
      }
    })
  })

  // Highlight active navigation link on scroll
  const sections = document.querySelectorAll("main section")
  const options = {
    root: null, // it is the viewport
    threshold: 0.3, // 30% of the section must be visible
  }

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute("id")
        // Remove active class from all links
        navLinks.forEach((link) => link.classList.remove("active"))
        // Add active class to the current link
        const activeLink = document.querySelector(`nav a[href="#${id}"]`)
        if (activeLink) {
          activeLink.classList.add("active")
        }
      }
    })
  }, options)

  sections.forEach((section) => {
    observer.observe(section)
  })

  // Contact form submission alert
  const contactForm = document.getElementById("contact-form")
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault()
    alert("Thank you for your message! This is a demo form.")
    contactForm.reset()
  })
})
