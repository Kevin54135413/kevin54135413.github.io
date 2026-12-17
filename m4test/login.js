// Pure helpers for the TEST front page; also loaded by node tests.
(function (root) {
  function readCallback(search, stored) {
    const params = new URLSearchParams(search || '')
    if (!params.has('state')) return null
    const pending = stored ? JSON.parse(stored) : null
    if (!pending || pending.state !== params.get('state')) {
      throw new Error('這次登入不是從這個頁面開始的，請重新按「使用 Google 登入」。')
    }
    if (params.get('error') || !params.get('code')) throw new Error('Google 登入已取消，請重新按「使用 Google 登入」。')
    return { state: pending.state, code: params.get('code'), browserKey: pending.browserKey }
  }
  function isLineApp(userAgent) { return /\bLine\//i.test(userAgent || '') }
  function externalBrowserUrl(href) {
    const url = new URL(href)
    url.search = ''
    url.hash = ''
    url.searchParams.set('openExternalBrowser', '1')
    return url.toString()
  }
  const api = { readCallback, isLineApp, externalBrowserUrl }
  if (typeof module !== 'undefined') module.exports = api
  else root.M4Login = api
})(this)
