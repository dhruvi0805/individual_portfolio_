import { nextTick } from 'vue'
import { useRouter } from 'vitepress'

const controls = 'a[href], button, input:not([type="hidden"]), select, textarea, summary'
const directions: Record<string, number> = {
  ArrowUp: -1,
  ArrowLeft: -1,
  ArrowDown: 1,
  ArrowRight: 1
}

function getControls(root: ParentNode) {
  return [...root.querySelectorAll<HTMLElement>(controls)].filter(control =>
    control.tabIndex >= 0 &&
    !control.matches(':disabled, [aria-disabled="true"]') &&
    !control.closest('[inert], [aria-hidden="true"], .fade-leave-active, .flyout-leave-active') &&
    control.getClientRects().length > 0 &&
    getComputedStyle(control).visibility === 'visible'
  )
}

function focusControl(control: HTMLElement) {
  control.focus({ preventScroll: true })
  control.scrollIntoView({ block: 'nearest', inline: 'nearest' })

  const bounds = control.getBoundingClientRect()
  const sticky = document.querySelectorAll('.dm-header, .VPNav, .VPLocalNav')
  const covered = [...sticky].some(header => {
    if (header.contains(control)) return false
    const rect = header.getBoundingClientRect()
    return rect.top <= bounds.top && rect.bottom >= bounds.bottom &&
      rect.left < bounds.right && rect.right > bounds.left
  })
  if (covered) control.scrollIntoView({ block: 'center', inline: 'nearest' })
}

function currentPanel() {
  const search = document.querySelector<HTMLElement>('.VPLocalSearchBox')
  if (search) return { root: search, opener: document.querySelector<HTMLElement>('.VPNavBarSearch button') }

  const sidebar = document.querySelector<HTMLElement>('.VPSidebar.open')
  if (sidebar && matchMedia('(width < 960px)').matches) {
    return { root: sidebar, opener: document.querySelector<HTMLElement>('.VPLocalNav .menu') }
  }

  const hamburger = document.querySelector<HTMLElement>('.VPNavBarHamburger[aria-expanded="true"]')
  const nav = document.querySelector<HTMLElement>('#VPNavScreen')
  if (nav && hamburger?.getClientRects().length) return { root: nav, opener: hamburger }

  return null
}

function panelControls(panel: NonNullable<ReturnType<typeof currentPanel>>) {
  const items = getControls(panel.root)
  if (panel.root.id === 'VPNavScreen' && panel.opener) items.unshift(panel.opener)
  return items
}

function focusHashTarget(hash: string) {
  if (!hash || hash === '#') return
  let id: string
  try {
    id = decodeURIComponent(hash.slice(1))
  } catch {
    return
  }
  const target = document.getElementById(id)
  if (!target) return
  if (!target.hasAttribute('tabindex')) {
    target.tabIndex = -1
    target.addEventListener('blur', () => target.removeAttribute('tabindex'), { once: true })
  }
  target.focus({ preventScroll: true })
}

export function useKeyboardNavigation() {
  const router = useRouter()

  return function installKeyboardNavigation() {
    let previousPanel: ReturnType<typeof currentPanel> = null
    let dismissOutline: HTMLElement | undefined

    function syncPanels() {
      // The visible keycaps are decorative. Expose the shortcut on the search button.
      const searchButton = document.querySelector('.DocSearch-Button')
      const shortcut = searchButton?.querySelector('.DocSearch-Button-Keys')
      if (shortcut && !shortcut.hasAttribute('aria-hidden')) {
        shortcut.setAttribute('aria-hidden', 'true')
        shortcut.querySelector('kbd:last-child')?.replaceChildren()
        searchButton?.setAttribute('aria-keyshortcuts', 'Control+K Meta+K')
      }
      const panel = currentPanel()
      if (panel?.root.classList.contains('VPLocalSearchBox')) {
        const search = panel.root
        if (search.getAttribute('role') !== 'dialog') {
          search.setAttribute('role', 'dialog')
          search.setAttribute('aria-modal', 'true')
          search.removeAttribute('aria-owns')
          search.removeAttribute('aria-expanded')
          search.removeAttribute('aria-haspopup')
        }
        const input = search.querySelector<HTMLInputElement>('#localsearch-input')
        input?.setAttribute('role', 'combobox')
        input?.setAttribute('aria-expanded', String(input.hasAttribute('aria-controls')))
        search.removeAttribute('aria-owns')
      }
      if (previousPanel && !panel) {
        const { root, opener } = previousPanel
        if (document.activeElement === document.body || root.contains(document.activeElement)) {
          opener?.focus({ preventScroll: true })
        }
      }
      if (dismissOutline && !dismissOutline.classList.contains('open')) {
        dismissOutline.focus({ preventScroll: true })
        dismissOutline = undefined
      }
      previousPanel = panel
    }

    function onKeydown(event: KeyboardEvent) {
      if (event.defaultPrevented || event.isComposing ||
          event.altKey || event.ctrlKey || event.metaKey || event.shiftKey && event.key !== 'Tab') return

      const active = document.activeElement
      const panel = currentPanel()
      const isSearch = panel?.root.classList.contains('VPLocalSearchBox')
      if (event.key === 'Escape') {
        const hamburger = panel?.root.id === 'VPNavScreen' ? panel.opener : null
        hamburger?.click()
        if (!panel) {
          const outline = document.querySelector<HTMLElement>('.VPLocalNavOutlineDropdown button.open')
          if (outline?.parentElement?.contains(active)) dismissOutline = outline
        }
        return
      }

      if (event.key === 'Tab' && panel && !isSearch) {
        const items = panelControls(panel)
        const index = items.indexOf(active as HTMLElement)
        const atBoundary = event.shiftKey ? index <= 0 : index < 0 || index === items.length - 1
        if (items.length && atBoundary) {
          event.preventDefault()
          focusControl(event.shiftKey ? items[items.length - 1] : items[0])
        }
        return
      }

      const direction = directions[event.key]
      if (!direction) return

      if (isSearch && active?.id === 'localsearch-input') {
        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') return

        // Let VitePress manage its active descendant until the end of the results.
        const results = getControls(panel!.root).filter(control => control.matches('.result'))
        const selected = results.findIndex(control => control.classList.contains('selected'))
        if (event.key === 'ArrowDown' && selected < results.length - 1 ||
            event.key === 'ArrowUp' && selected > 0) return
        const items = panelControls(panel!).filter(control => !control.matches('.result'))
        const index = items.indexOf(active as HTMLElement)
        const next = items[(index + direction + items.length) % items.length]
        event.preventDefault()
        event.stopPropagation()
        if (next) focusControl(next)
        return
      }

      if (active?.matches('input, textarea, select, [contenteditable]:not([contenteditable="false"])')) return

      const items = panel ? panelControls(panel) : getControls(document)
      const index = items.indexOf(active as HTMLElement)
      let next = items[index + direction]
      if (index < 0) {
        const ordered = direction > 0 ? items : [...items].reverse()
        const relativePosition = direction > 0 ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING
        next = active instanceof HTMLElement && active !== document.body && !panel
          ? ordered.find(control => !!(active.compareDocumentPosition(control) & relativePosition)) ?? ordered[0]
          : ordered[0]
      }
      if (items.length) {
        event.preventDefault()
        if (isSearch) event.stopPropagation()
        if (next) focusControl(next)
      }
    }

    syncPanels()
    const observer = new MutationObserver(syncPanels)
    observer.observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ['class', 'aria-controls']
    })
    const onHashChange = () => focusHashTarget(location.hash)
    const onEnter = (event: KeyboardEvent) => {
      if (event.key !== 'Enter' || event.isComposing || !(event.target instanceof Element)) return
      const search = event.target.closest('.VPLocalSearchBox')
      if (!search) return

      if (event.target.id === 'localsearch-input') {
        event.preventDefault()
        event.stopPropagation()
        search.querySelector<HTMLAnchorElement>('.result.selected')?.click()
      } else if (event.target.closest('.result')) {
        // The result link already handles Enter through its native click.
        event.stopPropagation()
      }
    }

    router.onAfterRouteChanged = async href => {
      await nextTick()
      focusHashTarget(new URL(href, location.href).hash)
    }
    window.addEventListener('keydown', onKeydown, true)
    window.addEventListener('keydown', onEnter, true)
    window.addEventListener('hashchange', onHashChange)
    return () => {
      observer.disconnect()
      window.removeEventListener('keydown', onKeydown, true)
      window.removeEventListener('keydown', onEnter, true)
      window.removeEventListener('hashchange', onHashChange)
      router.onAfterRouteChanged = undefined
    }
  }
}
