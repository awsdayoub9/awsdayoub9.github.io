/** Words of the live progress claim. {n} and friends are filled by src/scripts/progress-claim.ts. */
import type { Locale } from '../../i18n';

const en = {
  title: 'Progress claim calculator: move the progress',
  lead: 'Six items of one contract. Slide the completed percentage of an item, and watch the building, the claim and the amount that reaches your account.',
  sample: 'The contract is invented. Replace the values and rates with those of your own contract; nothing you enter leaves your browser.',
  picture: 'Model of the sample building at the progress you entered. Turn it with the arrow keys or by dragging.',
  hint: 'Drag to turn the building',
  items: 'Items of the contract', value: 'Value in the contract', progress: 'Completed to date', was: 'In the last claim: {n}%',
  rates: 'From your contract', advance: 'Advance payment %', retention: 'Retention %', vat: 'VAT %',
  month: 'Let a month pass', issue: 'Issue the claim', restart: 'Start the project again', example: 'Month {n}',
  paper: 'Progress claim no. {n}', sar: 'SAR', stampDraft: 'Draft', stampIssued: 'Issued', stampFinal: 'Final claim',
  rows: {
    toDate: 'Work completed to date', previous: 'Less: certified in earlier claims', work: 'Work in this claim', recovery: 'Less: recovery of the advance ({n}%)',
    taxable: 'Taxable amount', vat: 'VAT ({n}%)', invoice: 'Total of the tax invoice', retention: 'Less: retention ({n}%)', net: 'Net payable now',
  },
  done: 'Of the contract completed', held: 'Held by the owner so far', left: 'Advance still to recover',
  history: 'Claims issued so far', none: 'None yet. Issue this one and it appears here.', entry: 'Claim {i}: SAR {n}',
  first: 'The advance payment', firstNote: 'paid before work starts, on its own tax invoice',
  finished: 'The building is finished. What remains is the SAR {n} held back: you ask for it when the warranty terms of the contract are met, with no new VAT, because its VAT was in the earlier invoices.',
  excel: 'Download this claim in Excel', blank: 'Blank form, Excel', pdf: 'Blank form, PDF',
  cta: 'I want my claims to come out of a system',
  message: 'Hello Aws, I tried the live progress claim on your site. We prepare our claims in Excel today and I would like to ask how they would come out of a system.',
  file: 'progress-claim', sheet: 'Progress claim', thItem: 'Item', thTo: 'Value to date', thPrev: 'Earlier %', thPrevValue: 'Earlier value', thNow: 'To date %', thThis: 'This claim',
  said: 'Claim {i} issued. Net payable: SAR {n}.',
};
export type ProgressClaimCopy = typeof en;
const ar: ProgressClaimCopy = {
  title: 'حاسبة المستخلص: حركوا نسب الإنجاز',
  lead: 'ستة بنود من عقد واحد. حركوا نسبة المنجز في أي بند، وانظروا إلى المبنى وإلى المستخلص وإلى المبلغ الذي يصل إلى حسابكم.',
  sample: 'العقد مثال مبتكر. ضعوا قيم عقدكم ونسبه مكان الأرقام، ولا يغادر شيء مما تكتبونه متصفحكم.',
  picture: 'مجسم المبنى في المثال عند نسبة الإنجاز المدخلة. يدور بالسحب أو بمفاتيح الأسهم.',
  hint: 'اسحبوا لتدوير المبنى',
  items: 'بنود العقد', value: 'قيمته في العقد', progress: 'المنجز حتى تاريخه', was: 'في المستخلص السابق: {n}%',
  rates: 'من عقدكم', advance: 'الدفعة المقدمة %', retention: 'الضمان المحتجز %', vat: 'الضريبة %',
  month: 'مرّر شهرا', issue: 'أصدر المستخلص', restart: 'ابدأ المشروع من جديد', example: 'الشهر {n}',
  paper: 'مستخلص أعمال رقم {n}', sar: 'ريال', stampDraft: 'مسودة', stampIssued: 'صدر', stampFinal: 'مستخلص ختامي',
  rows: {
    toDate: 'قيمة الأعمال المنجزة حتى تاريخه', previous: 'يخصم: ما اعتمد في المستخلصات السابقة', work: 'أعمال هذا المستخلص', recovery: 'يخصم: استرداد الدفعة المقدمة ({n}%)',
    taxable: 'المبلغ الخاضع للضريبة', vat: 'ضريبة القيمة المضافة ({n}%)', invoice: 'إجمالي الفاتورة الضريبية', retention: 'يخصم: ضمان محتجز ({n}%)', net: 'صافي المستحق الآن',
  },
  done: 'المنجز من العقد', held: 'المحتجز لدى المالك حتى الآن', left: 'المتبقي من الدفعة المقدمة',
  history: 'المستخلصات الصادرة', none: 'لا شيء بعد. أصدروا هذا المستخلص فيظهر هنا.', entry: 'المستخلص {i}: {n} ريال',
  first: 'الدفعة المقدمة', firstNote: 'تُدفع قبل بدء العمل، بفاتورة ضريبية خاصة بها',
  finished: 'اكتمل المبنى. يبقى المبلغ المحتجز {n} ريال: تطالبون به عند تحقق شروط الضمان في العقد، دون ضريبة جديدة، لأن ضريبته كانت في الفواتير السابقة.',
  excel: 'حمّل هذا المستخلص Excel', blank: 'النموذج الفارغ Excel', pdf: 'النموذج الفارغ PDF',
  cta: 'أريد أن يصدر المستخلص من النظام',
  message: 'مرحبا أوس، جربت المستخلص الحي في موقعك. نعد مستخلصاتنا اليوم على Excel، وأريد أن أسأل كيف تصدر من نظام.',
  file: 'مستخلص', sheet: 'مستخلص', thItem: 'البند', thTo: 'القيمة حتى تاريخه', thPrev: 'السابق %', thPrevValue: 'القيمة السابقة', thNow: 'حتى تاريخه %', thThis: 'هذا المستخلص',
  said: 'صدر المستخلص {i}. صافي المستحق {n} ريال.',
};
export const progressClaim: Record<Locale, ProgressClaimCopy> = { en, ar };
