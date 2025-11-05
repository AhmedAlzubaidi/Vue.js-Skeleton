/**
 * Screen reader announcement utility
 */

type PolitenessLevel = 'polite' | 'assertive'

let liveRegion: HTMLElement | null = null

/**
 * Create or get the live region for announcements
 */
function getLiveRegion(): HTMLElement {
  if (liveRegion) return liveRegion

  liveRegion = document.createElement('div')
  liveRegion.setAttribute('role', 'status')
  liveRegion.setAttribute('aria-live', 'polite')
  liveRegion.setAttribute('aria-atomic', 'true')
  liveRegion.className = 'sr-only'

  document.body.appendChild(liveRegion)

  return liveRegion
}

/**
 * Announce a message to screen readers
 */
export function announce(message: string, politeness: PolitenessLevel = 'polite'): void {
  const region = getLiveRegion()

  // Update politeness level
  region.setAttribute('aria-live', politeness)

  // Clear previous announcement
  region.textContent = ''

  // Use setTimeout to ensure the change is detected
  setTimeout(() => {
    region.textContent = message
  }, 100)
}

/**
 * Announce an error to screen readers
 */
export function announceError(message: string): void {
  announce(message, 'assertive')
}

/**
 * Announce a success message to screen readers
 */
export function announceSuccess(message: string): void {
  announce(message, 'polite')
}

/**
 * Clear all announcements
 */
export function clearAnnouncements(): void {
  if (liveRegion) {
    liveRegion.textContent = ''
  }
}
