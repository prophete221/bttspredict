type Lang = 'fr' | 'en' | 'ar'
const COPY = {
 fr: {
  title:'Plafonds 1xBet par pays : Sénégal, Afrique anglophone et pays arabophones',
  intro:'Le bonus vipbtts est annoncé à 300 % du premier dépôt éligible. Les montants ci-dessous sont des plafonds de bonus, pas des crédits garantis ni une confirmation d’acceptation dans chaque territoire.',
  country:'Pays ou marché',cap:'Plafond du bonus',
  rows:[['Sénégal','78 000 XOF'],['Cameroun','260 000 XAF'],['Côte d’Ivoire','156 000 XOF'],['Bénin','169 000 XOF'],['Maroc','970 MAD'],['Burkina Faso','78 000 XOF']],
  rest:'Tous les autres pays : jusqu’à 130 €',restText:'Pour les pays non individualisés dans le tableau, le plafond de référence communiqué est de 130 €. Le montant final dépend de la devise, du dépôt éligible et de l’offre réellement disponible dans le pays.',
  en:'Marchés anglophones',enList:'Afrique du Sud, Botswana, Eswatini, Gambie, Ghana, Kenya, Lesotho, Liberia, Malawi, Maurice, Namibie, Nigeria, Ouganda, Rwanda, Seychelles, Sierra Leone, Soudan du Sud, Tanzanie, Zambie, Zimbabwe, Royaume-Uni, Irlande, États-Unis, Canada, Australie, Nouvelle-Zélande, Malte, Inde, Pakistan, Singapour, Jamaïque, Bahamas, Barbade, Belize, Guyana, Trinité-et-Tobago, Fidji, Papouasie-Nouvelle-Guinée, Antigua-et-Barbuda, Dominique, Grenade, Saint-Christophe-et-Niévès, Sainte-Lucie, Saint-Vincent-et-les-Grenadines, Philippines, Samoa, Îles Salomon, Tonga, Vanuatu, Kiribati, Nauru, Tuvalu, Palaos, États fédérés de Micronésie et Îles Marshall.',
  ar:'Marchés arabophones',arList:'Algérie, Arabie saoudite, Bahreïn, Comores, Djibouti, Égypte, Émirats arabes unis, Irak, Jordanie, Koweït, Liban, Libye, Mauritanie, Maroc, Oman, Palestine, Qatar, Somalie, Soudan, Syrie, Tchad, Tunisie et Yémen.',
  other:'Autres pays africains',otherList:'Angola, Burundi, Cabo Verde, République centrafricaine, République du Congo, République démocratique du Congo, Guinée équatoriale, Érythrée, Éthiopie, Gabon, Guinée, Guinée-Bissau, Madagascar, Mali, Mozambique, Niger, São Tomé-et-Príncipe et Togo.',
  note:'La liste géographique couvre les recherches locales en français, anglais et arabe. Elle ne garantit pas l’éligibilité : les lois nationales, les restrictions de l’opérateur et la disponibilité du service doivent être vérifiées avant inscription.'
 },
 en:{
  title:'1xBet country bonus caps: Senegal, English-speaking and Arabic-speaking markets',
  intro:'The vipbtts offer is stated as 300% of the first eligible deposit. These amounts are bonus caps, not guaranteed credits or confirmation that the operator accepts registrations in every territory.',
  country:'Country or market',cap:'Bonus cap',
  rows:[['Senegal','XOF 78,000'],['Cameroon','XAF 260,000'],['Côte d’Ivoire','XOF 156,000'],['Benin','XOF 169,000'],['Morocco','MAD 970'],['Burkina Faso','XOF 78,000']],
  rest:'All other countries: up to €130',restText:'For countries not individually listed in the table, the supplied reference cap is €130. The final amount depends on currency, qualifying deposit and the offer actually available in that country.',
  en:'English-speaking markets',enList:'Australia, Bahamas, Barbados, Belize, Botswana, Canada, Eswatini, Fiji, The Gambia, Ghana, Guyana, India, Ireland, Jamaica, Kenya, Lesotho, Liberia, Malawi, Malta, Mauritius, Namibia, New Zealand, Nigeria, Pakistan, Papua New Guinea, Rwanda, Seychelles, Sierra Leone, Singapore, South Africa, South Sudan, Tanzania, Trinidad and Tobago, Uganda, United Kingdom, United States, Zambia, Zimbabwe, Antigua and Barbuda, Dominica, Grenada, Saint Kitts and Nevis, Saint Lucia, Saint Vincent and the Grenadines, Philippines, Samoa, Solomon Islands, Tonga, Vanuatu, Kiribati, Nauru, Tuvalu, Palau, Federated States of Micronesia and Marshall Islands.',
  ar:'Arabic-speaking markets',arList:'Algeria, Bahrain, Comoros, Djibouti, Egypt, Iraq, Jordan, Kuwait, Lebanon, Libya, Mauritania, Morocco, Oman, Palestine, Qatar, Saudi Arabia, Somalia, Sudan, Syria, Chad, Tunisia, United Arab Emirates and Yemen.',
  other:'Other African countries',otherList:'Angola, Burundi, Cabo Verde, Central African Republic, Republic of the Congo, Democratic Republic of the Congo, Equatorial Guinea, Eritrea, Ethiopia, Gabon, Guinea, Guinea-Bissau, Madagascar, Mali, Mozambique, Niger, São Tomé and Príncipe and Togo.',
  note:'This geographic list supports country-specific searches in English, French and Arabic. It is not an eligibility statement: national laws, operator restrictions and service availability must be checked before registration.'
 },
 ar:{
  title:'سقوف مكافأة 1xBet حسب البلد: السنغال والأسواق الناطقة بالإنجليزية والعربية',
  intro:'تُذكر مكافأة vipbtts بنسبة 300% من أول إيداع مؤهل. المبالغ أدناه هي سقوف للمكافأة وليست مبالغ مضمونة أو تأكيداً لقبول التسجيل في كل منطقة.',
  country:'البلد أو السوق',cap:'الحد الأقصى للمكافأة',
  rows:[['السنغال','78,000 XOF'],['الكاميرون','260,000 XAF'],['ساحل العاج','156,000 XOF'],['بنين','169,000 XOF'],['المغرب','970 MAD'],['بوركينا فاسو','78,000 XOF']],
  rest:'جميع البلدان الأخرى: حتى 130 يورو',restText:'بالنسبة إلى البلدان غير المدرجة بصورة منفصلة في الجدول، فإن سقف المرجع المقدم هو 130 يورو. ويتوقف المبلغ النهائي على العملة والإيداع المؤهل والعرض المتاح فعلياً في البلد.',
  en:'الأسواق الناطقة بالإنجليزية',enList:'جنوب أفريقيا، بوتسوانا، إسواتيني، غامبيا، غانا، كينيا، ليسوتو، ليبيريا، ملاوي، موريشيوس، ناميبيا، نيجيريا، أوغندا، رواندا، سيشل، سيراليون، جنوب السودان، تنزانيا، زامبيا، زيمبابوي، المملكة المتحدة، أيرلندا، الولايات المتحدة، كندا، أستراليا، نيوزيلندا، مالطا، الهند، باكستان، سنغافورة، جامايكا، جزر البهاما، بربادوس، بليز، غيانا، ترينيداد وتوباغو، فيجي وبابوا غينيا الجديدة وأنتيغوا وبربودا ودومينيكا وغرينادا وسانت كيتس ونيفيس وسانت لوسيا وسانت فنسنت والغرينادين والفلبين وساموا وجزر سليمان وتونغا وفانواتو وكيريباتي وناورو وتوفالو وبالاو وولايات ميكرونيسيا المتحدة وجزر مارشال.',
  ar:'الأسواق الناطقة بالعربية',arList:'الجزائر، السعودية، البحرين، جزر القمر، جيبوتي، مصر، الإمارات، العراق، الأردن، الكويت، لبنان، ليبيا، موريتانيا، المغرب، عُمان، فلسطين، قطر، الصومال، السودان، سوريا، تشاد، تونس واليمن.',
  other:'بلدان أفريقية أخرى',otherList:'أنغولا، بوروندي، الرأس الأخضر، جمهورية أفريقيا الوسطى، جمهورية الكونغو، جمهورية الكونغو الديمقراطية، غينيا الاستوائية، إريتريا، إثيوبيا، الغابون، غينيا، غينيا بيساو، مدغشقر، مالي، موزمبيق، النيجر، ساو تومي وبرينسيبي وتوغو.',
  note:'تُستخدم هذه القائمة الجغرافية لتغطية عمليات البحث المحلية باللغات الفرنسية والإنجليزية والعربية. وهي لا تعني ضمان الأهلية؛ إذ يجب التحقق من القوانين الوطنية وقيود المشغّل وتوفر الخدمة قبل التسجيل.'
 }
} as const
export default function OneXbetCountryCaps({lang}:{lang:Lang}) {
 const c=COPY[lang]
 const rows = c.rows as readonly (readonly [string, string])[]
 return <section className="mt-6 rounded-xl border border-[var(--at-line)] bg-[var(--at-surface-2)] p-4 sm:p-5" aria-label={c.title}>
  <h3 className="text-lg font-bold text-[var(--at-text-1)]">{c.title}</h3><p className="mt-2 text-sm leading-7 text-[var(--at-text-2)]">{c.intro}</p>
  <div className="mt-4 overflow-x-auto rounded-lg border border-[var(--at-line)]"><table className="w-full min-w-[340px] border-collapse text-start text-sm"><thead><tr className="bg-[var(--at-surface-1)]"><th className="px-3 py-2 text-start font-semibold text-[var(--at-text-1)]">{c.country}</th><th className="px-3 py-2 text-start font-semibold text-[var(--at-text-1)]">{c.cap}</th></tr></thead><tbody>{rows.map(([country,cap])=><tr key={country} className="border-t border-[var(--at-line)]"><td className="px-3 py-2 text-[var(--at-text-2)]">{country}</td><td className="px-3 py-2 font-semibold text-[var(--at-text-1)]"><bdi dir="ltr">{cap}</bdi></td></tr>)}</tbody></table></div>
  <h4 className="mt-4 font-bold text-[var(--at-text-1)]">{c.rest}</h4><p className="mt-1 text-sm leading-7 text-[var(--at-text-2)]">{c.restText}</p>
  <h4 className="mt-4 font-semibold text-[var(--at-text-1)]">{c.en}</h4><p className="mt-1 text-sm leading-7 text-[var(--at-text-2)]">{c.enList}</p>
  <h4 className="mt-4 font-semibold text-[var(--at-text-1)]">{c.ar}</h4><p className="mt-1 text-sm leading-7 text-[var(--at-text-2)]">{c.arList}</p>
  <h4 className="mt-4 font-semibold text-[var(--at-text-1)]">{c.other}</h4><p className="mt-1 text-sm leading-7 text-[var(--at-text-2)]">{c.otherList}</p>
  <p className="mt-4 border-t border-[var(--at-line)] pt-3 text-xs leading-6 text-[var(--at-text-3)]">{c.note}</p>
 </section>
}
