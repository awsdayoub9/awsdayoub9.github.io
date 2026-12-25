import type { Guide } from './types';

const guide: Guide = {
  key: 'odoo-purchase',
  app: 'app_purchase',
  roles: ['buyer', 'store', 'accounts'],
  story: {
    en: 'The school has ordered, and the shelf is empty. You ask a factory for ten chairs at 200 each, receive them and record its bill.',
    ar: 'طلب المدرسة مؤكد والرف فارغ. تطلبون من المصنع عشرة كراسي بسعر 200 للكرسي، ثم تستلمونها وتسجلون فاتورته.',
  },
  heads: {
    try: { en: 'Try it: from price request to vendor bill', ar: 'جربوا بأنفسكم: من طلب السعر إلى فاتورة المورد' },
    steps: { en: 'How to buy in Odoo, step by step', ar: 'دورة الشراء في أودو خطوة بخطوة' },
  },
  flow: [
    { label: { en: 'Sales order', ar: 'أمر البيع' }, guide: 'odoo-sales' },
    { label: { en: 'Request for quotation', ar: 'طلب عرض السعر' } },
    { label: { en: 'Purchase order', ar: 'أمر الشراء' } },
    { label: { en: 'Receipt', ar: 'الاستلام' }, guide: 'odoo-inventory' },
    { label: { en: 'Vendor bill', ar: 'فاتورة المورد' } },
    { label: { en: 'Payment', ar: 'السداد' }, guide: 'odoo-invoicing' },
  ],
  steps: [
    {
      who: 'buyer',
      do: { en: 'Click [[new]] to start a request for quotation', ar: 'اضغطوا [[new]] لفتح طلب عرض سعر' },
      why: {
        en: 'A request for quotation asks a vendor one thing: can you deliver this, and at what price? It is not an order yet.',
        ar: 'طلب عرض السعر سؤال للمورد: هل توفرون هذه البضاعة، وبأي سعر؟ وهو ليس أمر شراء بعد.',
      },
      then: { en: 'An empty request opens with the status [[rfq]].', ar: 'يفتح طلب فارغ بحالة [[rfq]].' },
    },
    {
      who: 'buyer',
      do: { en: 'Choose the [[vendor]]', ar: 'اختاروا [[vendor]]' },
      why: {
        en: 'If the product has a price saved for this vendor, Odoo fills it in for you. Save vendor prices on the product and you stop searching old emails for them.',
        ar: 'إن كان للمنتج سعر محفوظ من هذا المورد ملأه أودو تلقائيا. احفظوا أسعار الموردين في بطاقة المنتج ولن تبحثوا عنها في الرسائل القديمة.',
      },
      then: { en: 'The request is now addressed to the factory.', ar: 'أصبح الطلب موجها إلى المصنع.' },
    },
    {
      who: 'buyer',
      do: { en: 'Click [[add_product]] and ask for ten office chairs', ar: 'اضغطوا [[add_product]] واطلبوا عشرة كراسي مكتب' },
      why: {
        en: 'The price here is what you pay, not what you charge. Your own customer never sees it.',
        ar: 'السعر هنا هو ما تدفعونه أنتم، لا ما يدفعه عميلكم، ولا يراه العميل أبدا.',
      },
      then: { en: 'The total is 2,300.00: 2,000.00 for the chairs and 300.00 tax.', ar: 'الإجمالي 2,300.00، منها 2,000.00 للكراسي و300.00 ضريبة.' },
    },
    {
      who: 'buyer',
      do: { en: 'Click [[send_rfq]] to write to the vendor', ar: 'اضغطوا [[send_rfq]] لمراسلة المورد' },
      why: {
        en: 'You may skip this and order at once. A written request, though, gives you a written price to go back to.',
        ar: 'يمكنكم تخطي هذه الخطوة والشراء مباشرة، لكن الطلب المكتوب يعطيكم سعرا مكتوبا ترجعون إليه.',
      },
      then: { en: 'A message opens with the request attached as a PDF.', ar: 'تفتح رسالة جاهزة ومعها الطلب بصيغة PDF.' },
    },
    {
      who: 'buyer',
      do: { en: 'Click [[send]] in the window', ar: 'اضغطوا [[send]] داخل النافذة' },
      why: {
        en: 'Comparing vendors? Send the same request to two or three of them before you confirm one.',
        ar: 'هل تقارنون بين الموردين؟ أرسلوا الطلب نفسه إلى اثنين أو ثلاثة قبل أن تؤكدوا أحدهم.',
      },
      then: { en: 'The status moves to [[rfq_sent]].', ar: 'تنتقل الحالة إلى [[rfq_sent]].' },
    },
    {
      who: 'buyer',
      do: { en: 'The price is right: click [[confirm_order]]', ar: 'السعر مناسب: اضغطوا [[confirm_order]]' },
      why: {
        en: 'Now you have committed to buy. Above an amount that your company sets, a manager may have to approve first.',
        ar: 'أصبح الشراء التزاما. وقد تشترط شركتكم موافقة المدير إذا تجاوز المبلغ حدا تحدده.',
      },
      then: { en: 'The status becomes [[purchase_order]], and a receipt waits for the warehouse.', ar: 'تصبح الحالة [[purchase_order]]، وينتظر المستودع إيصال استلام.' },
    },
    {
      who: 'store',
      do: { en: 'The truck arrives: click [[receive]]', ar: 'وصلت الشاحنة: اضغطوا [[receive]]' },
      why: {
        en: 'Opening the receipt from the order leaves no doubt about what was ordered.',
        ar: 'فتح إيصال الاستلام من أمر الشراء نفسه لا يترك خلافا على ما طلب.',
      },
      then: { en: 'The receipt opens and shows the quantity expected beside the quantity received.', ar: 'يفتح إيصال الاستلام وفيه الكمية المتوقعة بجانب الكمية المستلمة.' },
    },
    {
      who: 'store',
      do: { en: 'Count the chairs, then click [[validate]]', ar: 'عدوا الكراسي ثم اضغطوا [[validate]]' },
      why: {
        en: 'Validate what you counted, not what the delivery note says. If something is missing, the Inventory guide shows what to do.',
        ar: 'صدقوا ما عددتموه لا ما كتب في إشعار التسليم. وإن نقص شيء فدليل المخزون يشرح ما العمل.',
      },
      then: { en: 'Ten chairs are in stock. Back on the order, the column [[received]] shows 10.', ar: 'دخلت الكراسي العشرة المخزون، وظهر الرقم 10 في عمود [[received]] في أمر الشراء.' },
    },
    {
      who: 'accounts',
      do: { en: 'The vendor sends an invoice: click [[upload_bill]]', ar: 'أرسل المورد فاتورته: اضغطوا [[upload_bill]]' },
      why: {
        en: 'Start from the order and the bill is checked against what you agreed and what arrived. Type it from the paper and it is checked against nothing.',
        ar: 'حين تبدؤون من أمر الشراء تقارن الفاتورة بما اتفقتم عليه وبما وصل. أما كتابتها من الورقة فلا تقارنها بشيء.',
      },
      then: { en: 'A draft bill opens with the lines of the order and the vendor\'s file attached.', ar: 'تفتح مسودة فاتورة فيها بنود أمر الشراء ومعها ملف المورد.' },
    },
    {
      who: 'accounts',
      do: { en: 'Copy the [[bill_date]] from the vendor\'s invoice', ar: 'انقلوا [[bill_date]] من فاتورة المورد' },
      why: {
        en: 'Odoo does not confirm a bill without its date, because the date decides the tax period and when you have to pay.',
        ar: 'لا يقبل أودو تأكيد الفاتورة دون تاريخها، لأنه يحدد الفترة الضريبية وموعد السداد.',
      },
      then: { en: 'The bill carries the date printed on the vendor\'s invoice.', ar: 'أصبحت الفاتورة تحمل التاريخ المطبوع على مستند المورد.' },
    },
    {
      who: 'accounts',
      do: { en: 'Compare the total with the paper, then click [[confirm]]', ar: 'قارنوا الإجمالي بالورقة ثم اضغطوا [[confirm]]' },
      why: {
        en: 'After this click you owe the vendor the money. If the two totals differ, stop and find out why.',
        ar: 'بعد هذه الضغطة يصبح المبلغ مستحقا عليكم للمورد. فإن اختلف الإجماليان فتوقفوا واعرفوا السبب.',
      },
      then: { en: 'The status becomes [[posted]]. The bill is ready to be paid.', ar: 'تصبح الحالة [[posted]]، والفاتورة جاهزة للسداد.' },
    },
  ],
  quiz: [
    {
      q: { en: 'What changes when you click [[confirm_order]]?', ar: 'ما الذي يتغير عند الضغط على [[confirm_order]]؟' },
      options: [
        { en: 'The goods are added to the stock', ar: 'تضاف البضاعة إلى المخزون' },
        { en: 'You are committed to buy, and a receipt is created', ar: 'يصبح الشراء التزاما وينشأ إيصال استلام' },
        { en: 'The vendor is paid', ar: 'يسدد المبلغ للمورد' },
      ],
      answer: 1,
      why: {
        en: 'Stock changes only when the receipt is validated, and money moves only when the bill is paid. Each of the three has its own moment.',
        ar: 'المخزون لا يتغير إلا بتصديق الاستلام، والمال لا يتحرك إلا بسداد الفاتورة. لكل من الثلاثة لحظته.',
      },
    },
    {
      q: { en: 'The bill says ten chairs, but the warehouse received eight. What do you record?', ar: 'في الفاتورة عشرة كراسي، والمستودع استلم ثمانية. ماذا تسجلون؟' },
      options: [
        { en: 'Ten, because the invoice says so', ar: 'عشرة، لأن الفاتورة تقول ذلك' },
        { en: 'Nothing until all ten have arrived', ar: 'لا شيء قبل وصول العشرة كلها' },
        { en: 'Eight now, and the rest when it arrives', ar: 'ثمانية الآن، والباقي عند وصوله' },
      ],
      answer: 2,
      why: {
        en: 'With the [[control_policy]] on [[on_received]], Odoo proposes only what arrived. The other two stay open on the order.',
        ar: 'إذا كانت [[control_policy]] على خيار [[on_received]] اقترح أودو ما وصل فقط، وبقي الكرسيان الآخران مفتوحين في أمر الشراء.',
      },
    },
    {
      q: { en: 'A colleague has already typed the vendor bill by hand, without the order. What now?', ar: 'كتب زميلكم فاتورة المورد يدويا دون ربطها بأمر الشراء. ما الحل؟' },
      options: [
        { en: 'While it is a draft, pick the order in [[auto_complete]]', ar: 'اختيار أمر الشراء في حقل [[auto_complete]] ما دامت مسودة' },
        { en: 'Upload it a second time from the order', ar: 'رفعها مرة ثانية من أمر الشراء' },
        { en: 'Leave it, the total is what matters', ar: 'تركها كما هي، فالمهم هو الإجمالي' },
      ],
      answer: 0,
      why: {
        en: 'That links the bill to the order. Without the link, the order still waits for a bill and somebody will sooner or later pay it twice.',
        ar: 'هذا يربط الفاتورة بالأمر. ودون الربط يبقى الأمر بانتظار فاتورة، وقد يسددها أحدهم مرتين.',
      },
    },
  ],
};
export default guide;
