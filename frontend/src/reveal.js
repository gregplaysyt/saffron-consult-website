// Scroll-reveal helper. A single IntersectionObserver watches every element
// with the `.reveal` class and fades/slides it in the first time it enters
// the viewport. A MutationObserver re-scans so content that arrives later
// (async data, route changes) is picked up automatically.

let started = false

export function initReveal() {
  if (started || typeof window === 'undefined') return
  started = true

  const seen = new WeakSet()

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      })
    },
    { threshold: 0.12, rootMargin: '0px 0px -48px 0px' },
  )

  function scan() {
    document.querySelectorAll('.reveal').forEach((el) => {
      if (!seen.has(el)) {
        seen.add(el)
        observer.observe(el)
      }
    })
  }

  scan()

  const mutations = new MutationObserver(scan)
  mutations.observe(document.body, { childList: true, subtree: true })
}
