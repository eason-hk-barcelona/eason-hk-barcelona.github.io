// Use the same release on both mirrors. A slow first response can still win.
const primary = 'https://registry.npmmirror.com/twikoo/2.0.20/files/dist/twikoo.min.js'
const secondary = 'https://cdn.jsdelivr.net/npm/twikoo@2.0.20/dist/twikoo.min.js'

export function loadClient () {
  if (window.twikoo?.init) return Promise.resolve()
  const load = url => window.getScript(url).then(() => {
    if (!window.twikoo?.init) throw new Error('Twikoo failed to load')
  })
  const first = load(primary)
  let timer
  const backup = new Promise(resolve => {
    timer = setTimeout(resolve, 4000)
    first.catch(resolve)
  }).then(() => load(secondary))
  return Promise.any([first, backup]).finally(() => clearTimeout(timer))
}

// Loaded when Butterfly scrolls a comment section into view.
export function watchComments (root) {
  if (!root?.isConnected || root.dataset.fallbackReady) return
  root.dataset.fallbackReady = 'true'

  const notice = document.createElement('div')
  notice.setAttribute('role', 'status')
  notice.style.cssText = 'margin:1em 0;padding:1em 1.2em;border-left:3px solid var(--theme-color,#49b1f5);background:rgba(73,177,245,.08)'
  notice.innerHTML = `
    <strong>站内评论暂时无法加载</strong>
    <div>GitHub 留言公开可见，请勿填写邮箱等个人信息。想私下联系我，可以发邮件。</div>
    <div style="display:flex;flex-wrap:wrap;gap:0 1.5em;margin-top:.4em">
      <a style="text-decoration:underline" target="_blank" rel="noopener noreferrer">去 GitHub 留言（需登录）</a>
      <a style="text-decoration:underline">发邮件</a>
      <a style="text-decoration:underline" target="_blank" rel="noopener noreferrer">查看本页的 GitHub 留言</a>
    </div>`
  const [github, email, discussions] = notice.querySelectorAll('a')
  const subject = '博客留言 · ' + document.title.split(' | ')[0]
  const issues = new URL('https://github.com/eason-hk-barcelona/eason-hk-barcelona.github.io/issues')
  const issue = new URL(issues.href + '/new')
  issue.searchParams.set('title', subject)
  issue.searchParams.set('body', '文章链接：' + new URL(location.pathname, 'https://yichenguo0904.com').href + '\n\n')
  github.href = issue.href
  issues.searchParams.set('q', 'is:issue in:title "' + subject + '"')
  discussions.href = issues.href
  email.href = 'mailto:hguok7365@gmail.com?subject=' + encodeURIComponent(subject)

  // Leave the original form in the DOM so a draft survives an outage.
  let timedOut = false
  function update () {
    const failed = root.querySelector('.tk-comments-container .tk-error')
    const missing = timedOut && !root.querySelector('.tk-comments-container')
    if (failed || missing) {
      if (!notice.isConnected) root.before(notice)
      root.hidden = !Array.from(root.querySelectorAll('textarea, input:not([type=hidden])')).some(field => field.value)
    } else if (notice.isConnected) {
      notice.remove()
      root.hidden = false
    }
  }
  const observer = new MutationObserver(update)
  observer.observe(root, { childList: true, subtree: true })
  const timer = setTimeout(() => {
    timedOut = true
    update()
  }, 12000)
  document.addEventListener('pjax:send', () => {
    observer.disconnect()
    clearTimeout(timer)
  }, { once: true })
  update()
}
