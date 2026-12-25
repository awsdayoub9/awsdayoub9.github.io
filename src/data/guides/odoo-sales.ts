import type { Guide } from './types';

const guide: Guide = {
  key: 'odoo-sales',
  app: 'app_sales',
  roles: ['sales', 'accounts'],
  story: {
    en: 'A school asks for ten office chairs at 300 each. You quote, they accept, you invoice.',
    ar: 'تطلب مدرسة عشرة كراسي مكتب بسعر 300 للكرسي. ترسلون العرض، فتوافق المدرسة، ثم تصدرون الفاتورة.',
  },
  flow: [
    { label: { en: 'Opportunity', ar: 'الفرصة' }, guide: 'odoo-crm' },
    { label: { en: 'Quotation', ar: 'عرض السعر' } },
    { label: { en: 'Sales order', ar: 'أمر البيع' } },
    { label: { en: 'Delivery', ar: 'التسليم' }, guide: 'odoo-inventory' },
    { label: { en: 'Invoice', ar: 'الفاتورة' } },
    { label: { en: 'Payment', ar: 'الدفع' }, guide: 'odoo-invoicing' },
  ],
  heads: {
    try: { en: 'Try it: from quotation to invoice', ar: 'جربوا بأنفسكم: من عرض السعر إلى الفاتورة' },
    steps: { en: 'How to sell in Odoo, step by step', ar: 'خطوات البيع في أودو خطوة بخطوة' },
  },
  steps: [
    {
      who: 'sales',
      do: { en: 'Click [[new]] to start a quotation', ar: 'اضغطوا [[new]] لفتح عرض سعر جديد' },
      why: {
        en: 'Every sale starts as a quotation. It commits nobody to anything, so you can change it or cancel it freely.',
        ar: 'تبدأ كل عملية بيع بعرض سعر. وهو لا يلزم أحدا بشيء، فيمكن تعديله أو إلغاؤه بحرية.',
      },
      then: { en: 'An empty quotation opens with the status [[quotation]].', ar: 'يفتح نموذج فارغ بحالة [[quotation]].' },
    },
    {
      who: 'sales',
      do: { en: 'Fill in the [[customer]]: type a few letters and pick the school', ar: 'املؤوا حقل [[customer]]: اكتبوا بضعة أحرف ثم اختاروا المدرسة' },
      why: {
        en: 'The customer decides the address, the payment terms and the prices, so choose it before the products.',
        ar: 'العميل يحدد العنوان وشروط السداد والأسعار، ولذلك يختار قبل المنتجات.',
      },
      then: { en: 'The address and the payment terms fill in by themselves.', ar: 'يظهر العنوان وشروط السداد تلقائيا.' },
    },
    {
      who: 'sales',
      do: { en: 'Click [[add_product]] and choose the office chair', ar: 'اضغطوا [[add_product]] واختاروا كرسي المكتب' },
      why: {
        en: 'A product brings its price and its tax with it. If you type the price by hand every time, correct it once on the product instead.',
        ar: 'المنتج يجلب معه سعره وضريبته. وإن كنتم تكتبون السعر يدويا في كل مرة فصححوه مرة واحدة في بطاقة المنتج.',
      },
      then: { en: 'One chair is added at 300.00 with 15% tax.', ar: 'يضاف كرسي واحد بسعر 300.00 وضريبة 15%.' },
    },
    {
      who: 'sales',
      do: { en: 'Set the [[quantity]] to 10', ar: 'اجعلوا [[quantity]] تساوي 10' },
      why: {
        en: 'Odoo works out the total from the lines, so you never type a total yourself.',
        ar: 'يحسب أودو الإجمالي من البنود، فلا تكتبونه بأنفسكم أبدا.',
      },
      then: { en: 'The total becomes 3,450.00: 3,000.00 for the chairs and 450.00 tax.', ar: 'يصبح الإجمالي 3,450.00، منها 3,000.00 للكراسي و450.00 ضريبة.' },
    },
    {
      who: 'sales',
      do: { en: 'Click [[send]] to prepare the email', ar: 'اضغطوا [[send]] لتجهيز رسالة البريد' },
      why: {
        en: 'Sending from Odoo keeps a copy on the quotation, so anyone in the team can see what the customer received.',
        ar: 'الإرسال من أودو يحفظ نسخة داخل عرض السعر، فيرى أي زميل ما وصل إلى العميل.',
      },
      then: { en: 'A message opens with the quotation attached as a PDF.', ar: 'تفتح رسالة جاهزة ومعها عرض السعر بصيغة PDF.' },
    },
    {
      who: 'sales',
      do: { en: 'Read the message, then click [[send]] in the window', ar: 'اقرؤوا الرسالة ثم اضغطوا [[send]] داخل النافذة' },
      why: {
        en: 'If this button is greyed out, the customer has no email address saved.',
        ar: 'إذا كان الزر غير متاح فالسبب أن بطاقة العميل بلا بريد إلكتروني.',
      },
      then: { en: 'The status moves to [[quotation_sent]].', ar: 'تنتقل الحالة إلى [[quotation_sent]].' },
    },
    {
      who: 'sales',
      do: { en: 'The school agrees: click [[confirm]]', ar: 'وافقت المدرسة: اضغطوا [[confirm]]' },
      why: {
        en: 'This is the step that counts. Before it you have an offer; after it you have an order the warehouse must deliver.',
        ar: 'هذه هي الخطوة الفاصلة: قبلها عرض فقط، وبعدها طلب على المستودع أن يسلمه.',
      },
      then: { en: 'The status becomes [[sales_order]] and a delivery is created for the warehouse.', ar: 'تصبح الحالة [[sales_order]] وينشأ أمر توصيل للمستودع.' },
    },
    {
      who: 'sales',
      do: { en: 'Click [[create_invoice]]', ar: 'اضغطوا [[create_invoice]]' },
      why: {
        en: 'Whether you can invoice now or only after delivery depends on the [[invoicing_policy]] set on the product.',
        ar: 'إصدار الفاتورة الآن أو بعد التسليم يتبع [[invoicing_policy]] المحددة في بطاقة المنتج.',
      },
      then: { en: 'Odoo asks which kind of invoice you want: the full amount or a down payment.', ar: 'يسأل أودو عن نوع الفاتورة: كامل المبلغ أو دفعة مقدمة.' },
    },
    {
      who: 'sales',
      do: { en: 'Keep [[regular_invoice]] and click [[create_draft]]', ar: 'أبقوا الاختيار على [[regular_invoice]] واضغطوا [[create_draft]]' },
      why: {
        en: 'A draft is not in the accounts yet. It is the last chance to correct something easily.',
        ar: 'المسودة لم تدخل الحسابات بعد، وهي آخر فرصة لتصحيح أي خطأ بسهولة.',
      },
      then: { en: 'A draft invoice opens with the same customer and the same lines.', ar: 'تفتح مسودة فاتورة بالعميل نفسه والبنود نفسها.' },
    },
    {
      who: 'accounts',
      do: { en: 'Check the invoice and click [[confirm]]', ar: 'راجعوا الفاتورة واضغطوا [[confirm]]' },
      why: {
        en: 'Confirming gives the invoice its number and records it in the accounts. After that, a mistake is corrected with a credit note.',
        ar: 'التأكيد يمنح الفاتورة رقمها ويسجلها في الحسابات. وأي خطأ بعده يصحح بإشعار دائن.',
      },
      then: { en: 'The status becomes [[posted]]. The invoice is ready to be sent and paid.', ar: 'تصبح الحالة [[posted]]، والفاتورة جاهزة للإرسال والتحصيل.' },
    },
  ],
  quiz: [
    {
      q: { en: 'The customer says yes on the phone. What do you do in Odoo?', ar: 'وافق العميل عبر الهاتف، فماذا تفعلون في أودو؟' },
      options: [
        { en: 'Create a sales order and type everything again', ar: 'إنشاء أمر بيع جديد وكتابة كل شيء من جديد' },
        { en: 'Open the quotation and click [[confirm]]', ar: 'فتح عرض السعر والضغط على [[confirm]]' },
        { en: 'Send the quotation a second time', ar: 'إرسال عرض السعر مرة ثانية' },
      ],
      answer: 1,
      why: {
        en: 'The quotation and the sales order are the same document at two moments. Nothing is typed twice, so nothing can differ.',
        ar: 'عرض السعر وأمر البيع مستند واحد في مرحلتين. لا يكتب شيء مرتين، فلا يختلف شيء.',
      },
    },
    {
      q: {
        en: 'You click [[create_invoice]], and Odoo insists on a down payment and complains about the amount. Why?',
        ar: 'ضغطتم [[create_invoice]] فلم يقبل أودو إلا دفعة مقدمة واعترض على المبلغ. ما السبب المعتاد؟',
      },
      options: [
        { en: 'The product is invoiced on what is delivered, and nothing is delivered yet', ar: 'المنتج يفوتر حسب ما تم تسليمه، ولم يسلم شيء بعد' },
        { en: 'The quotation has expired', ar: 'انتهت صلاحية عرض السعر' },
        { en: 'The customer has not paid the last invoice', ar: 'العميل لم يسدد الفاتورة السابقة' },
      ],
      answer: 0,
      why: {
        en: 'With [[invoice_delivered]] there is nothing to invoice until the warehouse validates the delivery. Deliver first, or change the policy on the product.',
        ar: 'مع خيار [[invoice_delivered]] لا يوجد ما يفوتر قبل أن يصدق المستودع التسليم. سلموا أولا، أو غيروا السياسة في بطاقة المنتج.',
      },
    },
    {
      q: { en: 'A confirmed order has one product too many. What works?', ar: 'في أمر بيع مؤكد منتج زائد. ما الحل الذي يقبله أودو؟' },
      options: [
        { en: 'Delete the line', ar: 'حذف البند' },
        { en: 'Delete the order', ar: 'حذف الأمر كله' },
        { en: 'Set the quantity of that line to 0', ar: 'جعل كمية ذلك البند 0' },
      ],
      answer: 2,
      why: {
        en: 'After confirmation Odoo refuses to delete a product line, because it must keep track of what was delivered and invoiced. Quantity 0 has the same effect and keeps the history.',
        ar: 'بعد التأكيد يرفض أودو حذف بند المنتج لأنه يتتبع ما سلم وما فوتر. والكمية 0 تؤدي الغرض نفسه وتبقي السجل كاملا.',
      },
    },
  ],
};
export default guide;
