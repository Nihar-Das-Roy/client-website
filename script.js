// ================================
// PRELOADER & PAGE INITIALIZATION
// ================================

window.addEventListener("load", () => {
  const preloader = document.getElementById("preloader")
  if (preloader) {
    setTimeout(() => {
      preloader.style.opacity = "0"
      preloader.style.pointerEvents = "none"
    }, 1500)
  }
})

// ================================
// NAVIGATION & MOBILE MENU
// ================================

const hamburger = document.getElementById("hamburger")
const navMenu = document.getElementById("navMenu")
const navLinks = document.querySelectorAll(".nav-link")

if (hamburger) {
  hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("active")
    navMenu.classList.toggle("active")
  })

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      hamburger.classList.remove("active")
      navMenu.classList.remove("active")
    })
  })
}

// Close menu on outside click
document.addEventListener("click", (e) => {
  if (hamburger && navMenu && !hamburger.contains(e.target) && !navMenu.contains(e.target)) {
    hamburger.classList.remove("active")
    navMenu.classList.remove("active")
  }
})

// Navbar scroll effect
window.addEventListener("scroll", () => {
  const navbar = document.querySelector(".navbar")
  if (navbar) {
    if (window.scrollY > 50) {
      navbar.classList.add("scrolled")
    } else {
      navbar.classList.remove("scrolled")
    }
  }
})

// Update active nav link based on scroll position
window.addEventListener("scroll", () => {
  const currentPath = window.location.pathname.split("/").pop() || "index.html"
  navLinks.forEach((link) => {
    const href = link.getAttribute("href")
    if (href === currentPath) {
      link.classList.add("active")
    } else {
      link.classList.remove("active")
    }
  })
})

// ================================
// THREE.JS ANIMATION
// ================================

// Import or declare the THREE variable before using it
const THREE = window.THREE

function initThreeJsAnimation() {
  const canvas = document.getElementById("canvas")
  if (!canvas || typeof THREE === "undefined") return

  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000)
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true })

  renderer.setSize(window.innerWidth, window.innerHeight)
  renderer.setClearColor(0x000000, 0)
  camera.position.z = 5

  // Create particles
  const particleCount = 100
  const particles = new THREE.BufferGeometry()
  const particlePositions = new Float32Array(particleCount * 3)

  for (let i = 0; i < particleCount * 3; i += 3) {
    particlePositions[i] = (Math.random() - 0.5) * 20
    particlePositions[i + 1] = (Math.random() - 0.5) * 20
    particlePositions[i + 2] = (Math.random() - 0.5) * 20
  }

  particles.setAttribute("position", new THREE.BufferAttribute(particlePositions, 3))

  const particleMaterial = new THREE.PointsMaterial({
    color: 0x0066cc,
    size: 0.1,
    sizeAttenuation: true,
    transparent: true,
    opacity: 0.6,
  })

  const particleSystem = new THREE.Points(particles, particleMaterial)
  scene.add(particleSystem)

  // Animation
  const animate = () => {
    requestAnimationFrame(animate)
    particleSystem.rotation.x += 0.0001
    particleSystem.rotation.y += 0.0001
    renderer.render(scene, camera)
  }

  animate()

  // Handle window resize
  window.addEventListener("resize", () => {
    const width = window.innerWidth
    const height = window.innerHeight
    camera.aspect = width / height
    camera.updateProjectionMatrix()
    renderer.setSize(width, height)
  })
}

// Initialize Three.js when DOM is loaded
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initThreeJsAnimation)
} else {
  initThreeJsAnimation()
}

// ================================
// CONTACT FORM HANDLING
// ================================

const contactForm = document.getElementById("contactForm")
if (contactForm) {
  contactForm.addEventListener("submit", async (e) => {
    e.preventDefault()

    const formData = {
      name: document.getElementById("name").value,
      email: document.getElementById("email").value,
      phone: document.getElementById("phone").value,
      subject: document.getElementById("subject").value,
      message: document.getElementById("message").value,
    }

    // Validate form
    if (!formData.name || !formData.email || !formData.subject || !formData.message) {
      showFormMessage("Please fill in all required fields", "error")
      return
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(formData.email)) {
      showFormMessage("Please enter a valid email address", "error")
      return
    }

    // Show success message (since we can't send without a backend)
    showFormMessage("Thank you for your message! We will get back to you soon.", "success")
    contactForm.reset()

    // Clear message after 5 seconds
    setTimeout(() => {
      document.getElementById("formMessage").textContent = ""
      document.getElementById("formMessage").className = "form-message"
    }, 5000)
  })
}

function showFormMessage(message, type) {
  const formMessage = document.getElementById("formMessage")
  formMessage.textContent = message
  formMessage.className = `form-message ${type}`
}

// ================================
// SCROLL ANIMATIONS
// ================================

const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -100px 0px",
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.animation = "fadeInUp 0.6s ease both"
      observer.unobserve(entry.target)
    }
  })
}, observerOptions)

// Observe all cards and animated elements
document.querySelectorAll(".feature-card, .service-card, .message-card, .value-item").forEach((el) => {
  observer.observe(el)
})

// ================================
// SMOOTH SCROLL BEHAVIOR
// ================================

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault()
    const target = document.querySelector(this.getAttribute("href"))
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" })
    }
  })
})

// ================================
// ACTIVE LINK UPDATE ON PAGE LOAD
// ================================

function updateActiveLink() {
  const currentPage = window.location.pathname.split("/").pop() || "index.html"
  document.querySelectorAll(".nav-link").forEach((link) => {
    const href = link.getAttribute("href")
    if (href === currentPage || (currentPage === "" && href === "index.html")) {
      link.classList.add("active")
    } else {
      link.classList.remove("active")
    }
  })
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", updateActiveLink)
} else {
  updateActiveLink()
}

// ================================
// CONSOLE MESSAGE
// ================================

console.log("%c Recent Global Facilities Management L.L.C", "color: #0066cc; font-size: 16px; font-weight: bold;")
console.log("%c We Make Satisfied Our Clients!", "color: #666; font-size: 12px;")
