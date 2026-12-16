// The downloaded HTML runs on its own. Installation is offered on secure web origins.
;(() => {
  if (!window.isSecureContext || !/^https?:$/.test(location.protocol)) return
  const bar = document.getElementById('installBar')
  const button = document.getElementById('installGame')
  const help = document.getElementById('installHelp')
  const status = document.getElementById('availability')
  const display = matchMedia('(display-mode: standalone)')
  const native = document.getElementById('nativeInstall')
  let promptEvent = null
  let installed = false
  const instructions = /iPhone|iPad|iPod/.test(navigator.userAgent)
    ? '在 Safari 中点分享 → 添加到主屏幕。'
    : /Android/.test(navigator.userAgent)
      ? '用 Chrome 打开此页，点右上角 ⋮ → 添加到主屏幕 → 安装。若只有快捷方式，可先添加快捷方式。'
      : '请使用 Chrome 或 Edge 地址栏的安装图标，或查看浏览器菜单中的应用安装选项。'
  function render() {
    const standalone = display.matches || navigator.standalone
    bar.hidden = Boolean(standalone)
    button.hidden = !!standalone || installed || !!native.firstChild
    native.hidden = installed || !!standalone
  }
  function complete() {
    installed = true
    promptEvent = null
    help.textContent = '安装完成，可从设备的应用列表或主屏幕打开词灵岛。'
    render()
  }
  if ('HTMLInstallElement' in window) {
    native.append(document.createElement('install'))
  }
  window.addEventListener('beforeinstallprompt', (event) => {
    if (native.firstChild) return
    event.preventDefault()
    promptEvent = event
    help.textContent = ''
    render()
  })
  window.addEventListener('appinstalled', complete)
  display.addEventListener('change', render)
  button.addEventListener('click', async () => {
    if (button.disabled) return
    button.disabled = true
    help.textContent = ''
    try {
      if (typeof navigator.install === 'function') {
        await navigator.install()
        complete()
      } else if (promptEvent) {
        const event = promptEvent
        promptEvent = null
        await event.prompt()
        const choice = await event.userChoice
        if (!installed)
          help.textContent =
            choice.outcome === 'accepted'
              ? '已接受安装，请等待系统完成。'
              : '已取消，仍可继续游戏。'
      } else {
        help.textContent = instructions
      }
    } catch (error) {
      if (!installed)
        help.textContent =
          error.name === 'AbortError'
            ? '已取消安装，可继续游戏。'
            : instructions
    } finally {
      button.disabled = false
    }
  })
  render()
  if ('serviceWorker' in navigator) {
    status.textContent = '正在准备离线资源…'
    navigator.serviceWorker
      .register('./sw.js')
      .then(async (registration) => {
        const worker = registration.installing
        if (worker)
          worker.addEventListener('statechange', () => {
            if (worker.state === 'redundant' && !registration.active)
              status.textContent = '离线缓存失败，请联网使用'
          })
        await navigator.serviceWorker.ready
        status.textContent = '✓ 离线资源已就绪'
      })
      .catch(() => {
        status.textContent = '请联网使用'
      })
  }
})()
