import DefaultTheme from 'vitepress/theme'
import { defineComponent, h, onMounted, onUnmounted } from 'vue'
import { useKeyboardNavigation } from './keyboard-navigation'
import './keyboard-navigation.css'
import './portfolio.css'

export default {
  extends: DefaultTheme,
  Layout: defineComponent({
    setup() {
      const installKeyboardNavigation = useKeyboardNavigation()
      let cleanup: (() => void) | undefined
      onMounted(() => { cleanup = installKeyboardNavigation() })
      onUnmounted(() => cleanup?.())

      return () => h(DefaultTheme.Layout, null, {
        'sidebar-nav-before': () => h('button', {
          class: 'sidebar-close',
          type: 'button',
          'aria-label': 'Close sidebar',
          onClick: () => document.querySelector<HTMLElement>('.Layout > .backdrop')?.click()
        }, h('span', { class: 'vpi-close', 'aria-hidden': 'true' }))
      })
    }
  })
}
