#!/usr/bin/env node
const expectedStatus = Number(process.argv.find(arg => arg.startsWith('--expect='))?.split('=')[1] || 503)
if (![200, 503].includes(expectedStatus)) throw new Error('Expected status must be 200 or 503')
const url = 'https://bttspredict.com/?_maintenance_verify=' + Date.now()
const response = await fetch(url, {
  cache: 'no-store',
  redirect: 'manual',
  headers: { 'user-agent': 'BTTSPredict-Deployment-Healthcheck/1.0' },
})
const html = await response.text()
if (response.status !== expectedStatus) {
  console.error('[maintenance-live] Expected HTTP ' + expectedStatus + ', received ' + response.status)
  process.exit(1)
}
if (!/text\/html/i.test(response.headers.get('content-type') || '')) {
  console.error('[maintenance-live] Response is not HTML.')
  process.exit(1)
}
if (expectedStatus === 503 && !/Temporary service update|Mise à jour en cours/i.test(html)) {
  console.error('[maintenance-live] HTTP 503 did not serve the branded maintenance page.')
  process.exit(1)
}
if (expectedStatus === 200 && !/BTTSPredict/i.test(html)) {
  console.error('[maintenance-live] Site returned HTTP 200 but the homepage marker is missing.')
  process.exit(1)
}
console.log('[maintenance-live] OK — ' + url + ' returned HTTP ' + expectedStatus + ' with the expected page.')
