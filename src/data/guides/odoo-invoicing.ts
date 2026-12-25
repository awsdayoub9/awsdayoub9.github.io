import type { Guide } from './types';

const guide: Guide = {
  key: 'odoo-invoicing',
  app: 'app_invoicing',
  roles: ['accounts'],
  story: {
    en: 'The school also pays you 1,000 to assemble the chairs, and nobody wrote an order for it. You invoice the work, record the transfer and read the entry behind it.',
    ar: 'طلبت المدرسة أيضا تركيب الكراسي مقابل 1,000 دون أمر بيع. تصدرون الفاتورة وتسجلون التحويل ثم تقرؤون القيد الذي خلفها.',
  },
  heads: {
    try: { en: 'Try it: from invoice to paid', ar: 'جربوا بأنفسكم: من الفاتورة إلى السداد' },
    steps: { en: 'How to invoice and record a payment in Odoo, step by step', ar: 'إصدار الفاتورة وتسجيل الدفعة خطوة بخطوة' },
  },
  flow: [
    { label: { en: 'Sales order', ar: 'أمر البيع' }, guide: 'odoo-sales' },
    { label: { en: 'Invoice', ar: 'الفاتورة' } },
    { label: { en: 'Payment', ar: 'الدفع' } },
    { label: { en: 'Accounting entry', ar: 'القيد المحاسبي' } },
  ],
  steps: [
    {
      who: 'accounts',
      do: { en: 'Click [[new]] in the list of customer invoices', ar: 'اضغطوا [[new]] في قائمة فواتير العملاء' },
      why: {
        en: 'Start here only when there is no sales order. If there is one, use [[create_invoice]] on the order, or the order will wait for its invoice for ever.',
        ar: 'ابدؤوا من هنا فقط حين لا يوجد أمر بيع. فإن وجد فاستخدموا [[create_invoice]] في الأمر نفسه، وإلا بقي ينتظر فاتورته إلى الأبد.',
      },
      then: { en: 'An empty invoice opens with the status [[draft]].', ar: 'تفتح فاتورة فارغة بحالة [[draft]].' },
    },
    {
      who: 'accounts',
      do: { en: 'Choose the [[customer]]', ar: 'اختاروا [[customer]]' },
      why: {
        en: 'The customer brings the payment terms, and the tax number that has to be printed on the invoice.',
        ar: 'يجلب العميل معه شروط الدفع والرقم الضريبي الذي يجب أن يطبع على الفاتورة.',
      },
      then: { en: 'The [[inv_payment_terms]] fill in by themselves: 30 days.', ar: 'تمتلئ [[inv_payment_terms]] تلقائيا: 30 يوما.' },
    },
    {
      who: 'accounts',
      do: { en: 'Click [[add_line]] and choose the assembly service', ar: 'اضغطوا [[add_line]] واختاروا خدمة التركيب' },
      why: {
        en: 'The product carries its price, its tax and its revenue account. Set it up properly once, and nobody has to think about accounts while invoicing.',
        ar: 'يحمل المنتج سعره وضريبته وحساب إيراده. جهزوه مرة واحدة كما يجب فلا يفكر أحد في الحسابات وقت الفوترة.',
      },
      then: { en: 'The total is 1,150.00: 1,000.00 for the work and 150.00 tax.', ar: 'الإجمالي 1,150.00، منها 1,000.00 للخدمة و150.00 ضريبة.' },
    },
    {
      who: 'accounts',
      do: { en: 'Read it once more, then click [[confirm]]', ar: 'راجعوها مرة أخيرة ثم اضغطوا [[confirm]]' },
      why: {
        en: 'A draft has no number and no effect on the accounts. After this click it has both.',
        ar: 'المسودة بلا رقم ولا أثر لها في الحسابات. وبعد هذه الضغطة يصبح لها الاثنان.',
      },
      then: { en: 'The invoice gets its number, and its status is [[posted]].', ar: 'تأخذ الفاتورة رقمها وتصبح حالتها [[posted]].' },
    },
    {
      who: 'accounts',
      do: { en: 'Click [[send]] to email it', ar: 'اضغطوا [[send]] لإرسالها بالبريد' },
      why: {
        en: 'An email sent from here leaves a trace on the invoice: who sent it, when and to which address.',
        ar: 'الرسالة المرسلة من هنا تترك أثرا في الفاتورة: من أرسلها ومتى وإلى أي عنوان.',
      },
      then: { en: 'A message opens with the invoice attached as a PDF.', ar: 'تفتح رسالة جاهزة ومعها الفاتورة بصيغة PDF.' },
    },
    {
      who: 'accounts',
      do: { en: 'Click [[send]] in the window', ar: 'اضغطوا [[send]] داخل النافذة' },
      why: {
        en: 'The message also holds a link to the invoice, so the customer can open it again without asking you for a copy.',
        ar: 'في الرسالة أيضا رابط إلى الفاتورة، فيفتحها العميل متى شاء دون أن يطلب منكم نسخة.',
      },
      then: { en: 'The customer has the invoice. Now you wait for the money.', ar: 'وصلت الفاتورة إلى العميل، وبقي انتظار المال.' },
    },
    {
      who: 'accounts',
      do: { en: 'The transfer has arrived: click [[pay]]', ar: 'وصل التحويل: اضغطوا [[pay]]' },
      why: {
        en: 'Record the money on the invoice that it settles. Recorded anywhere else, it leaves the invoice open, and the customer gets a reminder for something they have paid.',
        ar: 'سجلوا المال على الفاتورة التي يسددها. فلو سجل في مكان آخر بقيت الفاتورة مفتوحة، ووصل إلى العميل تذكير بما سدده.',
      },
      then: { en: 'A window proposes the full amount, the bank and today\'s date.', ar: 'تقترح النافذة المبلغ كاملا والبنك وتاريخ اليوم.' },
    },
    {
      who: 'accounts',
      do: { en: 'The amount matches: click [[create_payment]]', ar: 'المبلغ مطابق: اضغطوا [[create_payment]]' },
      why: {
        en: 'If less arrived, type the amount you received and choose [[keep_open]]. The rest stays due.',
        ar: 'إن وصل مبلغ أقل فاكتبوا ما وصل واختاروا [[keep_open]]، فيبقى الباقي مستحقا.',
      },
      then: { en: 'A green ribbon says [[paid]], and the [[amount_due]] is 0.00.', ar: 'يظهر شريط أخضر كتب عليه [[paid]]، ويصبح [[amount_due]] 0.00.' },
    },
    {
      who: 'accounts',
      do: { en: 'Click [[journal_items]] to see the entry', ar: 'اضغطوا [[journal_items]] لرؤية القيد' },
      why: {
        en: 'Odoo wrote this entry when you confirmed the invoice. You never type it yourself, but you should know where to find it.',
        ar: 'كتب أودو هذا القيد عند تأكيد الفاتورة. لن تكتبوه بأنفسكم أبدا، لكن من المفيد أن تعرفوا مكانه.',
      },
      then: {
        en: 'The [[debit]] side holds 1,150.00 for the customer. The [[credit]] side holds 1,000.00 of revenue and 150.00 of tax. The two sides are equal.',
        ar: 'في عمود [[debit]] مبلغ 1,150.00 على العميل، وفي عمود [[credit]] مبلغ 1,000.00 إيرادا و150.00 ضريبة. والطرفان متساويان.',
      },
    },
  ],
  quiz: [
    {
      q: { en: 'You sent an invoice and then noticed that the price is wrong. What do you do?', ar: 'أرسلتم فاتورة ثم لاحظتم أن السعر خاطئ. ماذا تفعلون؟' },
      options: [
        { en: 'Click [[reset_to_draft]] and change the price', ar: 'الضغط على [[reset_to_draft]] وتغيير السعر' },
        { en: 'Issue a [[credit_note]], then a correct invoice', ar: 'إصدار [[credit_note]] ثم فاتورة صحيحة' },
        { en: 'Send a new invoice and forget the first one', ar: 'إرسال فاتورة جديدة ونسيان الأولى' },
      ],
      answer: 1,
      why: {
        en: 'The customer already holds the first invoice. A credit note cancels it on paper and in the accounts, and both companies can explain what happened.',
        ar: 'الفاتورة الأولى أصبحت لدى العميل. والإشعار الدائن يلغيها على الورق وفي الحسابات، فتستطيع الشركتان تفسير ما حدث.',
      },
    },
    {
      q: { en: 'The customer transfers 500 of the 1,150. What does the invoice show after you record it?', ar: 'حول العميل 500 من أصل 1,150. ماذا تعرض الفاتورة بعد تسجيل المبلغ؟' },
      options: [
        { en: '[[partial]], with 650.00 still due', ar: '[[partial]] والمتبقي 650.00' },
        { en: '[[paid]]', ar: '[[paid]]' },
        { en: '[[draft]]', ar: '[[draft]]' },
      ],
      answer: 0,
      why: {
        en: 'Every payment brings the [[amount_due]] down. The invoice counts as paid when it reaches zero.',
        ar: 'كل دفعة تنقص [[amount_due]]، ولا تعد الفاتورة مدفوعة حتى يصل إلى الصفر.',
      },
    },
    {
      q: { en: 'In the Enterprise edition the ribbon says [[in_payment]] and not [[paid]]. What is missing?', ar: 'في نسخة Enterprise يظهر [[in_payment]] بدلا من [[paid]]. ما الذي ينقص؟' },
      options: [
        { en: 'The customer has not paid', ar: 'لم يدفع العميل بعد' },
        { en: 'The invoice was not confirmed', ar: 'لم تؤكد الفاتورة' },
        { en: 'The payment is not matched with the bank statement yet', ar: 'لم تطابق الدفعة مع كشف البنك بعد' },
      ],
      answer: 2,
      why: {
        en: 'You recorded the money, but the bank has not confirmed it. Match the payment with its line on the bank statement and the ribbon changes.',
        ar: 'سجلتم المال ولم يؤكده البنك بعد. طابقوا الدفعة مع سطرها في كشف البنك فيتغير الشريط.',
      },
    },
  ],
};
export default guide;
