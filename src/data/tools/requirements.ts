/** Words of the requirements list. The requirements themselves are in src/data/requirements.json, shared with scripts/forms.py; so are the words that both Excel files use. */
import type { Locale } from '../../i18n';
import { ui } from '../requirements.json';

const en = {
  title: 'ERP requirements list, ready for Excel',
  lead: 'Choose your activity and the list arranges itself. Change what does not fit, add what only you need, then download it in Excel and send the same file to every supplier.',
  sector: 'Your activity', group: '{m} essential, {n} useful',
  must: 'Essential', nice: 'Useful', no: 'No need',
  counts: 'Your list: {m} essential, {n} useful, {o} left out.',
  own: 'Requirements you added', ownLabel: 'A requirement that is not in the list', ownExample: 'For example: a contract reminder three months before it ends', add: 'Add it',
  excel: 'Download my list in Excel', blank: 'The full blank list, Excel',
  cta: 'Ask me which of these Odoo does as it is',
  message: 'Hello Aws, I built a requirements list on your site for {s}: {m} essential and {n} useful. I would like to ask which of them Odoo covers without customisation.',
  file: 'erp-requirements',
  note: 'The suggestions are a starting point, not a standard. In the file each of three suppliers gets a score from 0 to 3, and the second sheet works out who covers your essentials. What you choose stays in your browser.',
};
export type RequirementsCopy = typeof en & { sheet: Record<keyof typeof ui, string> };
const ar: typeof en = {
  title: 'قائمة متطلبات نظام ERP بصيغة Excel',
  lead: 'اختاروا نشاطكم فترتب القائمة نفسها. غيروا ما لا يناسبكم وأضيفوا ما يخصكم وحدكم، ثم حملوها بصيغة Excel وأرسلوا الملف نفسه إلى كل مورد.',
  sector: 'نشاطكم', group: '{m} أساسي، {n} مفيد',
  must: 'أساسي', nice: 'مفيد', no: 'لا نحتاجه',
  counts: 'قائمتكم: {m} أساسي و{n} مفيد، واستبعدتم {o}.',
  own: 'متطلبات أضفتموها', ownLabel: 'متطلب ليس في القائمة', ownExample: 'مثال: تذكير بالعقد قبل انتهائه بثلاثة أشهر', add: 'أضف',
  excel: 'حمّل قائمتي Excel', blank: 'القائمة الكاملة الفارغة Excel',
  cta: 'اسألني أي هذه يأتي جاهزا في أودو',
  message: 'مرحبا أوس، بنيت في موقعك قائمة متطلبات نظام ERP لنشاط {s}: {m} أساسي و{n} مفيد. أريد أن أسأل أيها يغطيه أودو دون تخصيص.',
  file: 'متطلبات-نظام-ERP',
  note: 'الاقتراحات نقطة بداية وليست معيارا. وفي الملف يأخذ كل مورد من الموردين الثلاثة درجة من 0 إلى 3، وتحسب الورقة الثانية من يغطي الأساسيات. ويبقى ما تختارونه في متصفحكم.',
};
const words = (l: Locale) => Object.fromEntries(Object.entries(ui).map(([k, v]) => [k, v[l]])) as RequirementsCopy['sheet'];
export const requirements: Record<Locale, RequirementsCopy> = { en: { ...en, sheet: words('en') }, ar: { ...ar, sheet: words('ar') } };
