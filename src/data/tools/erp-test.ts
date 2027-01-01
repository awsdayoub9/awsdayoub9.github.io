/** The eight questions of «do we need an ERP?», how the answers count, and what each result says. The thresholds are Aws's rule of thumb. */
import type { Locale } from '../../i18n';

export const keys = ['people', 'places', 'retype', 'stock', 'closing', 'approval', 'absence', 'tools'] as const;
export type Key = (typeof keys)[number];
export type Level = 'none' | 'light' | 'edge' | 'yes';
export const most = keys.length * 2;
/** Where each result ends. */
export const limits: [Level, number][] = [['none', 3], ['light', 7], ['edge', 11], ['yes', most]];
/** A small team in one place does not need an ERP, whatever else hurts. */
export function level(answers: readonly number[]): { score: number; level: Level } {
  const score = answers.reduce((s, v) => s + v, 0);
  const found = limits.find(([, to]) => score <= to)![0];
  const small = answers[0] === 0 && answers[1] === 0;
  return { score, level: small && (found === 'edge' || found === 'yes') ? 'light' : found };
}

interface Question { q: string; a: [label: string, points: number][]; why: string; short: string }
interface Result { title: string; text: string; steps: string[] }
const en = {
  title: 'Does your company need an ERP?',
  lead: 'Eight questions, about a minute. Each answer adds its threads to the map of your company. At the end, see what one system would do with them.',
  map: 'Map of a company: management, sales, purchasing, warehouse, accounts and branches, joined by the threads your answers add.',
  nodes: { boss: 'Management', sales: 'Sales', buy: 'Purchasing', store: 'Warehouse', books: 'Accounts', branch: 'Branches' },
  media: { excel: 'Excel', chat: 'WhatsApp', paper: 'Paper', call: 'A call' }, hub: 'One system',
  calm: 'Your map is still quiet', count: '{n} threads outside any system', joined: 'Everything passes through one place', viewLabel: 'The map of your company',
  step: 'Question {i} of {n}', back: 'Previous question', again: 'Take the test again', today: 'Today', after: 'With one system',
  points: '{n} of 16', reasons: 'What weighs most in your answers', next: 'What I would do in your place', list: 'Build your requirements list',
  cta: 'Ask me about this result',
  scale: { none: 'Not now', light: 'Accounting software', edge: 'On the edge', yes: 'Yes' },
  small: 'Your points are high, but you are a small team in one place. Good accounting software is cheaper and faster for you than an ERP.',
  questions: {
    people: { q: 'How many people enter data or need figures every day?', a: [['One to three', 0], ['Four to ten', 1], ['More than ten', 2]], why: 'More than ten people need the same figures, and each has a copy.', short: 'many people on the same figures' },
    places: { q: 'How many branches, warehouses or sites do you have?', a: [['One', 0], ['Two', 1], ['Three or more', 2]], why: 'With three places or more, nobody can see the whole picture from where they sit.', short: 'several branches' },
    retype: { q: 'How many times is an order written before it becomes an invoice?', a: [['Once', 0], ['Twice', 1], ['Three times or more', 2]], why: 'One order is written three times or more, and each time is a chance for a mistake.', short: 'typing the same order again' },
    stock: { q: 'If you ask now how many you have of an item, what happens?', a: [['I see it in a system, and it is right', 0], ['We call the warehouse', 1], ['Someone goes to count', 2], ['We keep no stock', 0]], why: 'The quantity is known only by counting, so you buy what you have and promise what you do not.', short: 'stock we cannot trust' },
    closing: { q: 'When do you know last month’s profit?', a: [['Within a week', 0], ['After two or three weeks', 1], ['Later, or never exactly', 2]], why: 'The month’s profit arrives after the time to act on it.', short: 'late monthly figures' },
    approval: { q: 'How is a purchase or a discount approved?', a: [['In a system, with a limit', 0], ['By WhatsApp or a call', 1], ['Whoever is there decides', 2]], why: 'Purchases and discounts pass without a limit and without a trace.', short: 'approvals without a rule' },
    absence: { q: 'If one employee is away for a month, what stops?', a: [['Nothing', 0], ['Something slows down', 1], ['An important part stops', 2]], why: 'An important part of the work lives in one person’s head.', short: 'work that depends on one person' },
    tools: { q: 'What do you work with today?', a: [['One system that covers most of it', 0], ['Accounting software and Excel', 1], ['Excel, paper and WhatsApp', 2]], why: 'Your work is spread over files and chats, and nothing joins them.', short: 'work spread over Excel and WhatsApp' },
  } as Record<Key, Question>,
  results: {
    none: { title: 'You do not need an ERP now', text: 'Your work is clear and your figures are close at hand. Any system you buy now will add work, not remove it.', steps: ['Keep what you have, and make sure your e-invoices are linked with ZATCA.', 'Take the test again when you open a branch or a warehouse.'] },
    light: { title: 'Accounting software is probably enough', text: 'You have some tangles, but they can be solved with cheaper tools and a few rules.', steps: ['Choose accounting software that covers stock, if you keep any.', 'Write one rule for approving purchases and discounts.', 'Return to this page when the same mistake happens every month.'] },
    edge: { title: 'You are on the edge', text: 'What you have still works, at a price you pay in time and mistakes. This is the best moment to choose: nobody is rushing you.', steps: ['Pick the one area that hurts most, and start there only.', 'Write your requirements before you call any supplier.', 'Ask for a demo with your own data, not with theirs.'] },
    yes: { title: 'Yes, your work has outgrown your tools', text: 'The threads are many and they cross in every department. Waiting will not untangle them, and adding another file will add a thread.', steps: ['Name one person in the company to own the project.', 'Build the requirements list and send the same one to three suppliers.', 'Start with the two departments that exchange the most paper, then grow.'] },
  } as Record<Level, Result>,
  message: 'Hello Aws, I took the “do we need an ERP” test on your site. The result is {n} of 16: {r}. {w}I would like to ask about the next step.',
  weighs: 'What weighs most: {list}. ',
  note: 'A rule of thumb, not a study. It tells you whether the question deserves your time. Your answers stay in your browser.',
};
export type ErpTestCopy = typeof en;
const ar: ErpTestCopy = {
  title: 'هل تحتاج شركتكم إلى نظام ERP؟',
  lead: 'ثمانية أسئلة في نحو دقيقة. كل جواب يضيف خيوطه إلى خريطة شركتكم، وفي النهاية ترون ما الذي يفعله بها نظام واحد.',
  map: 'خريطة شركة: الإدارة والمبيعات والمشتريات والمستودع والحسابات والفروع، تصل بينها الخيوط التي تضيفها إجاباتكم.',
  nodes: { boss: 'الإدارة', sales: 'المبيعات', buy: 'المشتريات', store: 'المستودع', books: 'الحسابات', branch: 'الفروع' },
  media: { excel: 'Excel', chat: 'واتساب', paper: 'ورقة', call: 'اتصال' }, hub: 'نظام واحد',
  calm: 'خريطتكم هادئة حتى الآن', count: '{n} من الخيوط خارج أي نظام', joined: 'كل شيء يمر من مكان واحد', viewLabel: 'خريطة شركتكم',
  step: 'السؤال {i} من {n}', back: 'السؤال السابق', again: 'أعد الاختبار', today: 'اليوم', after: 'مع نظام واحد',
  points: '{n} من 16', reasons: 'أكثر ما يثقل إجاباتكم', next: 'ما كنت سأفعله مكانكم', list: 'ابنوا قائمة متطلباتكم',
  cta: 'اسألني عن هذه النتيجة',
  scale: { none: 'ليس الآن', light: 'برنامج محاسبة', edge: 'على الحد', yes: 'نعم' },
  small: 'نقاطكم مرتفعة، لكنكم فريق صغير في مكان واحد. برنامج محاسبة جيد أرخص لكم وأسرع من نظام ERP.',
  questions: {
    people: { q: 'كم شخصا يدخل بيانات أو يحتاج إلى أرقام كل يوم؟', a: [['من واحد إلى ثلاثة', 0], ['من أربعة إلى عشرة', 1], ['أكثر من عشرة', 2]], why: 'أكثر من عشرة أشخاص يحتاجون إلى الأرقام نفسها، ولكل منهم نسخة.', short: 'كثرة من يعملون على الأرقام نفسها' },
    places: { q: 'كم فرعا أو مستودعا أو موقعا لديكم؟', a: [['واحد', 0], ['اثنان', 1], ['ثلاثة أو أكثر', 2]], why: 'مع ثلاثة مواقع أو أكثر لا يرى أحد الصورة كاملة من مكانه.', short: 'تعدد الفروع' },
    retype: { q: 'كم مرة يكتب الطلب الواحد قبل أن يصبح فاتورة؟', a: [['مرة واحدة', 0], ['مرتين', 1], ['ثلاث مرات أو أكثر', 2]], why: 'الطلب الواحد يكتب ثلاث مرات أو أكثر، وكل مرة فرصة لخطأ.', short: 'إعادة كتابة الطلب نفسه' },
    stock: { q: 'لو سألتم الآن عن كمية صنف، فماذا يحدث؟', a: [['أراها في النظام وهي صحيحة', 0], ['نتصل بالمستودع', 1], ['يذهب أحد ليعد', 2], ['لا مخزون لدينا', 0]], why: 'لا تعرف الكمية إلا بالعد، فتشترون ما لديكم وتعدون بما ليس لديكم.', short: 'مخزون لا نثق بأرقامه' },
    closing: { q: 'متى تعرفون ربح الشهر الماضي؟', a: [['خلال أسبوع', 0], ['بعد أسبوعين أو ثلاثة', 1], ['بعد ذلك، أو لا نعرفه بدقة', 2]], why: 'يصل ربح الشهر بعد أن يفوت وقت التصرف.', short: 'تأخر أرقام الشهر' },
    approval: { q: 'كيف يوافق المدير على شراء أو خصم؟', a: [['في النظام وبحد معروف', 0], ['برسالة واتساب أو اتصال', 1], ['يقرر من كان موجودا', 2]], why: 'تمر المشتريات والخصومات بلا حد وبلا أثر.', short: 'موافقات بلا قاعدة' },
    absence: { q: 'لو غاب موظف واحد شهرا، فما الذي يتوقف؟', a: [['لا شيء', 0], ['يتباطأ جزء من العمل', 1], ['يتوقف جزء مهم', 2]], why: 'جزء مهم من العمل محفوظ في رأس شخص واحد.', short: 'عمل يعتمد على شخص واحد' },
    tools: { q: 'على ماذا تعملون اليوم؟', a: [['نظام واحد يغطي أغلب العمل', 0], ['برنامج محاسبة مع Excel', 1], ['Excel وورق وواتساب', 2]], why: 'عملكم موزع على ملفات ومحادثات لا يجمعها شيء.', short: 'عمل موزع بين Excel وواتساب' },
  },
  results: {
    none: { title: 'لا تحتاجون إلى نظام ERP الآن', text: 'عملكم واضح وأرقامكم قريبة منكم. أي نظام تشترونه الآن سيزيد العمل ولن ينقصه.', steps: ['ابقوا على ما لديكم، وتأكدوا أن فواتيركم مرتبطة مع هيئة الزكاة.', 'أعيدوا الاختبار حين تفتحون فرعا أو مستودعا.'] },
    light: { title: 'برنامج محاسبة يكفيكم على الأغلب', text: 'لديكم بعض العقد، لكن حلها ممكن بأدوات أرخص وبضع قواعد.', steps: ['اختاروا برنامج محاسبة يشمل المخزون إن كان لديكم مخزون.', 'اكتبوا قاعدة واحدة للموافقة على المشتريات والخصومات.', 'عودوا إلى هذه الصفحة حين يتكرر الخطأ نفسه كل شهر.'] },
    edge: { title: 'أنتم على الحد', text: 'ما لديكم ما زال يعمل، بثمن تدفعونه وقتا وأخطاء. وهذا أفضل وقت للاختيار، لأن أحدا لا يستعجلكم.', steps: ['اختاروا القسم الذي يؤلم أكثر وابدؤوا به وحده.', 'اكتبوا متطلباتكم قبل الاتصال بأي مورد.', 'اطلبوا عرضا حيا ببياناتكم أنتم لا ببيانات المورد.'] },
    yes: { title: 'نعم، عملكم أكبر من أدواتكم', text: 'الخيوط كثيرة وتتقاطع في كل قسم. لن يفكها الانتظار، وكل ملف جديد يضيف خيطا.', steps: ['سموا شخصا واحدا في الشركة يملك المشروع.', 'ابنوا قائمة المتطلبات وأرسلوا القائمة نفسها إلى ثلاثة موردين.', 'ابدؤوا بالقسمين اللذين يتبادلان أكثر الأوراق ثم توسعوا.'] },
  },
  message: 'مرحبا أوس، أجريت اختبار الحاجة إلى نظام ERP في موقعك. النتيجة {n} من 16: {r}. {w}أريد أن أسأل عن الخطوة التالية.',
  weighs: 'أكثر ما يتعبنا: {list}. ',
  note: 'قاعدة تقريبية وليست دراسة. تخبركم إن كان السؤال يستحق وقتكم. وتبقى إجاباتكم في متصفحكم.',
};
export const erpTest: Record<Locale, ErpTestCopy> = { en, ar };
