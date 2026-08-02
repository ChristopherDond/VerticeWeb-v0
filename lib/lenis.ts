import Lenis from "lenis"

let lenisInstance: Lenis | null = null

export function setLenis(lenis: Lenis | null) {
  lenisInstance = lenis
}

export function getLenis() {
  return lenisInstance
}

export function scrollToSection(targetId: string, offset = -72) {
  if (lenisInstance) {
    lenisInstance.scrollTo(`#${targetId}`, { offset, duration: 1.2 })
    return
  }
  const el = document.getElementById(targetId)
  if (el) {
    const y = el.getBoundingClientRect().top + window.scrollY + offset
    window.scrollTo({ top: y, behavior: "smooth" })
  }
}

export function scrollToTop() {
  if (lenisInstance) {
    lenisInstance.scrollTo(0, { duration: 1.2 })
    return
  }
  window.scrollTo({ top: 0, behavior: "smooth" })
}
