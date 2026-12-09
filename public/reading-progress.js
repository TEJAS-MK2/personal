(() => {
  const progress = document.querySelector('progress.reading-progress')
  if (!progress) return

  let frame = 0
  const updateProgress = () => {
    frame = 0
    const root = document.documentElement
    const scrollableHeight = Math.max(root.scrollHeight - window.innerHeight, 0)
    const percentage = scrollableHeight === 0
      ? 100
      : Math.min(100, Math.max(0, (window.scrollY / scrollableHeight) * 100))
    progress.value = Math.round(percentage * 10) / 10
  }
  const scheduleUpdate = () => {
    if (frame) return
    frame = window.requestAnimationFrame(updateProgress)
  }

  window.addEventListener('scroll', scheduleUpdate, { passive: true })
  window.addEventListener('resize', scheduleUpdate)
  updateProgress()
})()
