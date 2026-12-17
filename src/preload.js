const fonts = ['DM Sans Variable', 'Space Grotesk Variable']
const fontSample = 'Rapat Koordinasi · Pekerjaan Soekarno-Hatta 0123456789 × m³ fc′'

export async function preloadPresentation(imageUrls, report, signal) {
  const images = [...new Set(imageUrls.filter((url) => !url.startsWith('data:')))]
  const tasks = [
    ...fonts.map((font) => () => document.fonts.load(`400 16px "${font}"`, fontSample)),
    ...images.map((url) => async () => {
      const response = await fetch(url, {
        cache: 'force-cache',
        signal: AbortSignal.any([signal, AbortSignal.timeout(60000)]),
      })
      if (!response.ok) throw new Error(`Asset request failed: ${response.status} ${url}`)
      await response.blob()
    }),
  ]
  let loaded = 0
  let failed = 0
  let nextTask = 0
  report(loaded, tasks.length, failed)

  async function loadQueue() {
    while (!signal.aborted && nextTask < tasks.length) {
      const task = tasks[nextTask++]
      try {
        await task()
        loaded++
      } catch {
        failed++
      }
      if (!signal.aborted) report(loaded, tasks.length, failed)
    }
  }

  await Promise.all(Array.from({ length: 4 }, loadQueue))
  return !signal.aborted && failed === 0
}
