#!/usr/bin/env node
/**
 * IndexNow — Soumet toutes les URLs importantes de bttspredict.com à Bing
 * pour forcer l'indexation immédiate.
 * 
 * IndexNow est un protocole supporté par Bing, Yandex et Seznam.
 * ChatGPT utilise l'API Bing pour ses recherches en temps réel.
 */

const INDEXNOW_KEY = 'ba48253f4d8544b3a93cc49a1498381a'
const HOST = 'bttspredict.com'
const KEY_LOCATION = `https://${HOST}/${INDEXNOW_KEY}.txt`

// URLs prioritaires à signaler à l'indexation après publication.
// Liste resynchronisée le 2026-12-05 (accord propriétaire) : retrait des URLs
// mortes (/blog, /bookmakers, /equipe, /presse, anciens slugs 301) et ajout
// des cinq pages promotionnelles dans leurs trois langues FR / EN / AR.
const URLS = [
  // Accueil + pages principales FR
  'https://bttspredict.com/',
  'https://bttspredict.com/pronostics',
  'https://bttspredict.com/vip',
  'https://bttspredict.com/statistiques',
  'https://bttspredict.com/methodologie',
  'https://bttspredict.com/historique',
  'https://bttspredict.com/resultats-verifies',
  'https://bttspredict.com/btts-c-est-quoi',
  'https://bttspredict.com/guide-que-signifie-btts',
  'https://bttspredict.com/btts-and-over-2-5-predictions-today',
  'https://bttspredict.com/ai-correct-score-predictions',
  'https://bttspredict.com/aviator',
  'https://bttspredict.com/competitions',
  'https://bttspredict.com/btts/predictions/today',
  'https://bttspredict.com/over-2-5/predictions/today',
  // Pages promotionnelles FR
  'https://bttspredict.com/code-promo-linebet',
  'https://bttspredict.com/code-promo-linebet-senegal',
  'https://bttspredict.com/code-promo-1xbet',
  'https://bttspredict.com/code-promo-melbet',
  'https://bttspredict.com/bonus-888starz',
  'https://bttspredict.com/bonus-888starz-btts221',
  // Hub promotionnel FR/EN
  'https://bttspredict.com/codes-promo',
  // Pages promotionnelles EN
  'https://bttspredict.com/en',
  'https://bttspredict.com/en/code-promo-linebet',
  'https://bttspredict.com/en/code-promo-linebet-senegal',
  'https://bttspredict.com/en/code-promo-1xbet',
  'https://bttspredict.com/en/code-promo-melbet',
  'https://bttspredict.com/en/bonus-888starz',
  'https://bttspredict.com/en/bonus-888starz-btts221',
  'https://bttspredict.com/en/promo-codes',
  // Pages promotionnelles AR (arabe réservé aux pages promo)
  'https://bttspredict.com/ar/code-promo-linebet',
  'https://bttspredict.com/ar/code-promo-1xbet',
  'https://bttspredict.com/ar/code-promo-melbet',
  'https://bttspredict.com/ar/bonus-888starz',
  'https://bttspredict.com/ar/bonus-888starz-btts221',
]

async function submitToIndexNow() {
  console.log(`[IndexNow] Soumission de ${URLS.length} URLs à Bing...`)
  console.log(`[IndexNow] Key location: ${KEY_LOCATION}`)
  console.log('')

  // The FTP manifest can be correct while the live root key file is missing.
  // Verify the public file before asking Bing to accept URLs for this host.
  let keyResponse
  try {
    keyResponse = await fetch(KEY_LOCATION, { cache: 'no-store', redirect: 'follow' })
    if (!keyResponse.ok) {
      throw new Error(`Fichier de vérification inaccessible: HTTP ${keyResponse.status}`)
    }
    const publishedKey = (await keyResponse.text()).trim()
    if (publishedKey !== INDEXNOW_KEY) {
      throw new Error('Le contenu du fichier de vérification ne correspond pas à la clé IndexNow.')
    }
    console.log('[IndexNow] ✓ Fichier de vérification public accessible et conforme.')
  } catch (err) {
    console.error('[IndexNow] Échec de vérification de la clé:', err.message)
    process.exitCode = 1
    return
  }

  const payload = {
    host: HOST,
    key: INDEXNOW_KEY,
    keyLocation: KEY_LOCATION,
    urlList: URLS,
  }
  let accepted = false

  console.log('[IndexNow] Soumission via api.indexnow.org...')
  try {
    const response = await fetch('https://api.indexnow.org/IndexNow', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify(payload),
    })
    console.log(`[IndexNow] Status: ${response.status} ${response.statusText}`)
    if (response.status === 200 || response.status === 202) {
      accepted = true
      console.log('[IndexNow] ✓ Requête acceptée.')
    } else {
      const body = await response.text().catch(() => '')
      console.error(`[IndexNow] Soumission refusée: HTTP ${response.status} ${body}`)
    }
  } catch (err) {
    console.error('[IndexNow] Erreur réseau:', err.message)
  }

  console.log('')
  console.log('[IndexNow-Bing] Soumission directe à Bing...')
  try {
    const bingResponse = await fetch('https://www.bing.com/indexnow', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify(payload),
    })
    console.log(`[IndexNow-Bing] Status: ${bingResponse.status} ${bingResponse.statusText}`)
    if (bingResponse.status === 200 || bingResponse.status === 202) {
      accepted = true
      console.log('[IndexNow-Bing] ✓ Requête acceptée.')
    } else {
      const body = await bingResponse.text().catch(() => '')
      console.error(`[IndexNow-Bing] Soumission refusée: HTTP ${bingResponse.status} ${body}`)
    }
  } catch (err) {
    console.error('[IndexNow-Bing] Erreur:', err.message)
  }

  console.log('')
  console.log('═══════════════════════════════════════════════════')
  console.log('URLs soumises:')
  URLS.forEach((url, i) => console.log(`  ${i + 1}. ${url}`))
  console.log('═══════════════════════════════════════════════════')

  if (!accepted) {
    console.error('[IndexNow] Aucune soumission acceptée; l’étape sera signalée en échec (sans bloquer le déploiement).')
    process.exitCode = 1
  }
}

submitToIndexNow().catch((err) => {
  console.error('Erreur fatale:', err)
  process.exit(1)
})
