/**
 * Keyboard navigation utilities
 */

/**
 * Check if Enter or Space key was pressed
 */
export function isActivationKey(event: KeyboardEvent): boolean {
  return event.key === 'Enter' || event.key === ' '
}

/**
 * Check if Escape key was pressed
 */
export function isEscapeKey(event: KeyboardEvent): boolean {
  return event.key === 'Escape' || event.key === 'Esc'
}

/**
 * Check if Tab key was pressed
 */
export function isTabKey(event: KeyboardEvent): boolean {
  return event.key === 'Tab'
}

/**
 * Navigation keys for arrow navigation
 */
export enum NavigationKey {
  ArrowUp = 'ArrowUp',
  ArrowDown = 'ArrowDown',
  ArrowLeft = 'ArrowLeft',
  ArrowRight = 'ArrowRight',
  Home = 'Home',
  End = 'End'
}

/**
 * Check if key is a navigation key
 */
export function isNavigationKey(key: string): key is NavigationKey {
  return Object.values(NavigationKey).includes(key as NavigationKey)
}

/**
 * Handle arrow key navigation in a list
 */
export function handleArrowNavigation(
  event: KeyboardEvent,
  elements: HTMLElement[],
  currentIndex: number,
  options: {
    vertical?: boolean
    horizontal?: boolean
    loop?: boolean
  } = {}
): number {
  const { vertical = true, horizontal = false, loop = true } = options

  let nextIndex = currentIndex

  if (vertical) {
    if (event.key === NavigationKey.ArrowDown) {
      event.preventDefault()
      nextIndex = currentIndex + 1
    } else if (event.key === NavigationKey.ArrowUp) {
      event.preventDefault()
      nextIndex = currentIndex - 1
    }
  }

  if (horizontal) {
    if (event.key === NavigationKey.ArrowRight) {
      event.preventDefault()
      nextIndex = currentIndex + 1
    } else if (event.key === NavigationKey.ArrowLeft) {
      event.preventDefault()
      nextIndex = currentIndex - 1
    }
  }

  if (event.key === NavigationKey.Home) {
    event.preventDefault()
    nextIndex = 0
  } else if (event.key === NavigationKey.End) {
    event.preventDefault()
    nextIndex = elements.length - 1
  }

  // Handle looping
  if (loop) {
    if (nextIndex < 0) {
      nextIndex = elements.length - 1
    } else if (nextIndex >= elements.length) {
      nextIndex = 0
    }
  } else {
    nextIndex = Math.max(0, Math.min(nextIndex, elements.length - 1))
  }

  // Focus the element
  elements[nextIndex]?.focus()

  return nextIndex
}
