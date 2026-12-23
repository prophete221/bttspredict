/**
 * LOT 1 (M1.1/M1.5) — Metadata des pages AR restaurées.
 *
 * Textes AR écrits pour la restauration (aucune chaîne FR/EN existante modifiée ;
 * i18n gelé intouché). Contraintes SEO : title ≤ 60 et description ≤ 150
 * (limites soft de src/lib/seo.ts — vérifiées par test).
 *
 * Cluster hreflang : la page AR se canonise sur son URL historique /ar/… et
 * annonce fr + en + ar + x-default(fr). Les jumeaux FR/EN ne sont PAS modifiés
 * (pages protégées / gel : /methodologie figée par test, minimal-diff ailleurs) —
 * réciproque partielle documentée dans le rapport LOT 1.
 */
import { localizedPath, type Locale } from './i18n'

export interface RestoredArMeta {
  title: string
  description: string
}

export const RESTORED_AR_META: Record<string, RestoredArMeta> = {
  '/': {
    title: 'BTTS وأكثر من 2.5 هدف: توقعات اليوم',
    description: 'أفضل توقعات BTTS و Over 2.5 والتحليلات الموثوقة للمباريات الدولية، مع سجل عام ومنهجية موثقة. 18+.',
  },
  '/vip': {
    title: 'VIP: تحليلات BTTS و Over 2.5 الخاصة',
    description: 'تحليلات خاصة لمباريات BTTS و Over 2.5 والنتيجة الدقيقة للمباريات الدولية؛ يُفعَّل الوصول بعد التحقق اليدوي. 18+.',
  },
  '/methodologie': {
    title: 'المنهجية: البيانات وحدود التحليل',
    description: 'منهجية شفافة لتحليل BTTS و Over 2.5: مصادر البيانات وضوابط النشر وحدود التحليل قبل نشر أي اختيار. 18+.',
  },
  '/statistiques': {
    title: 'الإحصائيات: البطولات المتابَعة',
    description: 'البطولات التي يتابعها BTTSPredict لسوقي BTTS و Over 2.5؛ لا تُنشر أي نسبة دون سجل تاريخي ومنهجية قابلة للتحقق.',
  },
  '/resultats-verifies': {
    title: 'نتائج التوقعات الموثقة',
    description: 'سجل التوقعات المنشورة قبل المباريات ونتائجها الموثقة بعدها، ببيانات مؤرخة ومنهجية شفافة. 18+.',
  },
  '/jouer-responsable': {
    title: 'اللعب المسؤول',
    description: 'إشارات الوقاية وعلامات الخطر ومصادر المساعدة للحفاظ على السيطرة على ممارسة ألعاب الحظ. 18+.',
  },
  '/aviator': {
    title: 'Aviator: آلية اللعبة وفهم الجولات',
    description: 'شرح موضوعي لآلية لعبة Aviator وقراءة الجولات: عوامل الجولة، الإحصاءات المتاحة، والمخاطر. بدون ضمان نتائج. 18+.',
  },
  '/ai-correct-score-predictions': {
    title: 'توقعات النتيجة الدقيقة بالذكاء الاصطناعي',
    description: 'تقديرات النتيجة الدقيقة بالذكاء الاصطناعي للمباريات المقبلة، استناداً إلى بيانات الفرق الحديثة وضوابط النشر. الاحتمالات استرشادية. 18+.',
  },
  '/btts/predictions/today': {
    title: 'توقعات BTTS اليوم',
    description: 'اختيارات BTTS لليوم تُعرض بعد اجتياز ضوابط التحقق العامة فقط؛ لا ضمان لأي نتيجة مستقبلية. 18+.',
  },
  '/btts-and-over-2-5-predictions-today': {
    title: 'توقعات BTTS و Over 2.5 اليوم',
    description: 'توقعات مجمّعة BTTS و Over 2.5 لليوم: المباريات التي اجتازت ضوابط التحقق العامة في السوقين معاً فقط. 18+.',
  },
  '/over-2-5/predictions/today': {
    title: 'توقعات Over 2.5 اليوم',
    description: 'اختيارات Over 2.5 لليوم بعد ضوابط التحقق العامة؛ لا توجد نتيجة مستقبلية مضمونة. 18+.',
  },
}

const SITE_URL = 'https://bttspredict.com'

/** Metadata <head> complète d'une page AR restaurée (canonical historique + cluster). */
export function arRestoredAlternates(path: string): {
  canonical: string
  languages: Record<string, string>
} {
  const arUrl = `${SITE_URL}${localizedPath(path, 'ar' as Locale)}`
  return {
    canonical: arUrl,
    languages: {
      fr: `${SITE_URL}${path === '/' ? '/' : path}`,
      en: `${SITE_URL}${localizedPath(path, 'en' as Locale)}`,
      ar: arUrl,
      'x-default': `${SITE_URL}${path === '/' ? '/' : path}`,
    },
  }
}
