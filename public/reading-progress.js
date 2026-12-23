(() => {
  const progress = document.querySelector('progress.reading-progress')
  if (!progress) return

  const STORAGE_KEY = 'pijush:reading-progress:v1'
  const canonicalLink = document.querySelector('link[rel="canonical"]')
  let articleId = ''
  try {
    const canonicalUrl = new URL(canonicalLink?.href || window.location.href)
    articleId = canonicalUrl.pathname.split('/').pop()?.replace(/\.html$/, '') || ''
  } catch {
    articleId = ''
  }
  if (!articleId) return

  const readProgressMap = () => {
    try {
      const value = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || '{}')
      return value && typeof value === 'object' && !Array.isArray(value) ? value : {}
    } catch {
      return {}
    }
  }

  const stored = readProgressMap()[articleId]
  let highestSaved = Number.isFinite(Number(stored?.percent))
    ? Math.min(100, Math.max(0, Number(stored.percent)))
    : 0
  let currentPercentage = 0
  let frame = 0
  let didResume = false

  const getPercentage = () => {
    const root = document.documentElement
    const scrollableHeight = Math.max(root.scrollHeight - window.innerHeight, 0)
    return scrollableHeight === 0
      ? 100
      : Math.min(100, Math.max(0, (window.scrollY / scrollableHeight) * 100))
  }

  const saveProgress = () => {
    currentPercentage = getPercentage()
    const percent = currentPercentage >= 99 ? 100 : Math.floor(currentPercentage)
    if (percent <= highestSaved || (percent < 99 && percent - highestSaved < 2)) return

    try {
      const map = readProgressMap()
      const existing = Number(map[articleId]?.percent)
      const nextPercent = Math.max(highestSaved, Number.isFinite(existing) ? existing : 0, percent)
      if (nextPercent <= highestSaved) return
      map[articleId] = { percent: nextPercent, updatedAt: Date.now() }
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(map))
      highestSaved = nextPercent
    } catch {
      // Reading remains functional when storage is disabled or full.
    }
  }

  const updateProgress = () => {
    frame = 0
    currentPercentage = getPercentage()
    progress.value = Math.round(currentPercentage * 10) / 10
    progress.setAttribute?.('aria-valuenow', String(progress.value))
    saveProgress()
  }

  const scheduleUpdate = () => {
    if (frame) return
    frame = window.requestAnimationFrame(updateProgress)
  }

  const resumeFromSavedPosition = () => {
    if (didResume || window.location.hash !== '#continue-reading') return
    didResume = true
    if (highestSaved > 0) {
      const root = document.documentElement
      const scrollableHeight = Math.max(root.scrollHeight - window.innerHeight, 0)
      window.scrollTo(0, scrollableHeight * highestSaved / 100)
    }
    window.history.replaceState(null, document.title, window.location.pathname + window.location.search)
    updateProgress()
  }

  window.addEventListener('scroll', scheduleUpdate, { passive: true })
  window.addEventListener('resize', scheduleUpdate)
  window.addEventListener('pagehide', saveProgress)
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') saveProgress()
  })

  currentPercentage = getPercentage()
  progress.value = Math.round(currentPercentage * 10) / 10
  progress.setAttribute?.('aria-valuenow', String(progress.value))

  if (document.readyState === 'complete') {
    window.requestAnimationFrame(resumeFromSavedPosition)
  } else {
    window.addEventListener('load', resumeFromSavedPosition, { once: true })
  }
  window.setTimeout(resumeFromSavedPosition, 1800)
})()
