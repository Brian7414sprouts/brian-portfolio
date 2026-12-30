// 原生動效：由瀏覽器執行，無動畫套件。
export function createMotionLab(onPreferenceChange) {
  const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
  let animation = null

  function stopAnimation() {
    animation?.cancel()
    animation = null
  }

  function syncPreference() {
    if (preference.matches) stopAnimation()
    onPreferenceChange(preference.matches)
  }

  preference.addEventListener('change', syncPreference)
  syncPreference()

  return {
    update(isOpen, panel) {
      stopAnimation()
      // 關閉交給原生 details；開啟時才播放。
      if (!isOpen || preference.matches || typeof panel?.animate !== 'function') return
      animation = panel.animate(
        [{ opacity: 0.35, transform: 'translateY(6px)' },
         { opacity: 1, transform: 'translateY(0)' }],
        { duration: 240, easing: 'ease-out' }
      )
    },
    dispose() {
      preference.removeEventListener('change', syncPreference)
      stopAnimation()
    }
  }
}
