import type { Guide } from './types';

const guide: Guide = {
  key: 'odoo-inventory',
  app: 'app_inventory',
  roles: ['store', 'buyer'],
  story: {
    en: 'The truck brings eight chairs instead of ten. You receive what came, keep the missing two on the list, and a week later you count the shelf.',
    ar: 'وصلت الشاحنة بثمانية كراسي بدل عشرة. تستلمون ما وصل وتبقون الناقص على القائمة، وبعد أسبوع تجردون الرف.',
  },
  heads: {
    try: { en: 'Try it: receive the goods, then count them', ar: 'جربوا بأنفسكم: استلام البضاعة ثم جردها' },
    steps: { en: 'How to receive and count stock in Odoo, step by step', ar: 'خطوات الاستلام والجرد في أودو' },
  },
  flow: [
    { label: { en: 'Purchase order', ar: 'أمر الشراء' }, guide: 'odoo-purchase' },
    { label: { en: 'Receipt', ar: 'الاستلام' } },
    { label: { en: 'Stock and count', ar: 'المخزون والجرد' } },
    { label: { en: 'Delivery', ar: 'التسليم' } },
    { label: { en: 'Invoice', ar: 'الفاتورة' }, guide: 'odoo-invoicing' },
  ],
  steps: [
    {
      who: 'store',
      do: { en: 'Click [[to_receive]] on the first card', ar: 'اضغطوا [[to_receive]] في البطاقة الأولى' },
      why: {
        en: 'This overview is the storekeeper\'s list of work: what is coming in, what has to go out and what is late.',
        ar: 'هذه الصفحة هي قائمة عمل أمين المستودع: ما سيصل، وما يجب أن يخرج، وما تأخر.',
      },
      then: { en: 'The list of goods expected from vendors opens.', ar: 'تفتح قائمة البضاعة المنتظرة من الموردين.' },
    },
    {
      who: 'store',
      do: { en: 'Open the receipt from the factory', ar: 'افتحوا إيصال الاستلام الخاص بالمصنع' },
      why: {
        en: 'The field [[source_document]] holds the number of the purchase order. Compare it with the delivery note in the driver\'s hand.',
        ar: 'يحمل حقل [[source_document]] رقم أمر الشراء. طابقوه مع إشعار التسليم الذي مع السائق.',
      },
      then: { en: 'The receipt opens with the status [[st_ready]] and expects ten chairs.', ar: 'يفتح الإيصال بحالة [[st_ready]] والمتوقع فيه عشرة كراسي.' },
    },
    {
      who: 'store',
      do: { en: 'You counted eight, so change the [[quantity]] to 8', ar: 'عددتم ثمانية، فاجعلوا [[quantity]] تساوي 8' },
      why: {
        en: '[[demand]] is what was ordered, and it stays as it is. [[quantity]] is what is standing in front of you.',
        ar: 'العمود [[demand]] هو ما طلب ويبقى كما هو، أما [[quantity]] فهي ما ترونه أمامكم فعلا.',
      },
      then: { en: 'The line now says 10 expected and 8 received.', ar: 'يظهر في البند: المتوقع 10 والمستلم 8.' },
    },
    {
      who: 'store',
      do: { en: 'Click [[validate]]', ar: 'اضغطوا [[validate]]' },
      why: {
        en: 'Stock changes at this click and not before. Until then the chairs are in your building but not in your system.',
        ar: 'المخزون يتغير عند هذه الضغطة لا قبلها. قبلها تكون الكراسي في مبناكم لا في نظامكم.',
      },
      then: { en: 'Odoo notices that two are missing and asks what to do about them.', ar: 'يلاحظ أودو نقص كرسيين ويسأل ما العمل بهما.' },
    },
    {
      who: 'store',
      do: { en: 'The factory will send the rest: click [[create_backorder]]', ar: 'سيرسل المصنع الباقي: اضغطوا [[create_backorder]]' },
      why: {
        en: 'Choose [[no_backorder]] only when the missing goods are never going to come. Odoo then stops waiting for them.',
        ar: 'لا تختاروا [[no_backorder]] إلا إذا كان الناقص لن يصل أبدا، فعندها يتوقف أودو عن انتظاره.',
      },
      then: { en: 'Eight chairs are in stock, and a second receipt waits for the other two.', ar: 'دخل المخزون ثمانية كراسي، وبقي إيصال ثان ينتظر الكرسيين الآخرين.' },
    },
    {
      who: 'store',
      do: { en: 'A week later it is time to count: open the [[operations]] menu', ar: 'بعد أسبوع حان وقت الجرد: افتحوا قائمة [[operations]]' },
      why: {
        en: 'Things break, get borrowed or are put on the wrong shelf. Counting a few shelves every week is easier than one long count at the end of the year.',
        ar: 'البضاعة تتلف وتستعار وتوضع في غير مكانها. وجرد بضعة رفوف كل أسبوع أسهل من جرد طويل واحد آخر السنة.',
      },
      then: { en: 'The menu lists transfers and adjustments.', ar: 'تظهر القائمة وفيها التحويلات والتعديلات.' },
    },
    {
      who: 'store',
      do: { en: 'Choose [[physical_inventory]]', ar: 'اختاروا [[physical_inventory]]' },
      why: {
        en: 'This screen puts two numbers side by side: what Odoo believes and what you find.',
        ar: 'تضع هذه الشاشة رقمين جنبا إلى جنب: ما يعتقده أودو وما تجدونه أنتم.',
      },
      then: { en: 'A list opens with the quantity [[on_hand]] of every product.', ar: 'تفتح قائمة فيها [[on_hand]] لكل منتج.' },
    },
    {
      who: 'store',
      do: { en: 'You find seven chairs: type 7 under [[counted]]', ar: 'وجدتم سبعة كراسي: اكتبوا 7 في عمود [[counted]]' },
      why: {
        en: 'Count first and look at the number in the system afterwards. Otherwise you tend to find what you expect.',
        ar: 'عدوا أولا ثم انظروا إلى رقم النظام، وإلا وجدتم ما تتوقعونه.',
      },
      then: { en: 'The column [[difference]] shows that one chair is missing.', ar: 'يظهر في عمود [[difference]] أن كرسيا واحدا ناقص.' },
    },
    {
      who: 'store',
      do: { en: 'Click [[apply]]', ar: 'اضغطوا [[apply]]' },
      why: {
        en: 'Look for the missing chair before this click. Applying records a loss, and the value of your stock goes down with it.',
        ar: 'ابحثوا عن الكرسي الناقص قبل هذه الضغطة. فالتطبيق يسجل خسارة، وتنقص معها قيمة المخزون.',
      },
      then: { en: 'The stock is now 7, and the correction is kept in [[moves_history]].', ar: 'أصبح المخزون 7، وحفظ التصحيح في [[moves_history]].' },
    },
  ],
  quiz: [
    {
      q: { en: 'Eight of ten chairs arrived, and the factory no longer makes the model. What do you choose?', ar: 'وصل ثمانية كراسي من عشرة، وتوقف المصنع عن إنتاج هذا الطراز. ماذا تختارون؟' },
      options: [{ en: '[[create_backorder]]', ar: '[[create_backorder]]' }, { en: '[[no_backorder]]', ar: '[[no_backorder]]' }, { en: '[[discard]]', ar: '[[discard]]' }],
      answer: 1,
      why: {
        en: 'Nothing more is coming, so there is nothing to wait for. A backorder would sit in the overview as late for ever.',
        ar: 'لن يصل شيء آخر، فلا داعي للانتظار. ولو أنشأتم طلبا متأخرا لبقي ظاهرا في قائمة المتأخرات إلى الأبد.',
      },
    },
    {
      q: { en: 'Yesterday\'s delivery is done, and the customer brings one chair back. What do you do?', ar: 'اكتمل التسليم أمس، ثم أعاد العميل كرسيا واحدا. ماذا تفعلون؟' },
      options: [
        { en: 'Add one chair with a count', ar: 'إضافة كرسي عن طريق الجرد' },
        { en: 'Create a purchase order for one chair', ar: 'إنشاء أمر شراء لكرسي واحد' },
        { en: 'Open the delivery and click [[return]]', ar: 'فتح أمر التوصيل والضغط على [[return]]' },
      ],
      answer: 2,
      why: {
        en: 'A return is linked to the delivery and to the order, so the invoice can be corrected too. A count gives the right number and the wrong story.',
        ar: 'الإرجاع يرتبط بأمر التوصيل وأمر البيع، فيمكن تصحيح الفاتورة أيضا. أما الجرد فيعطي الرقم الصحيح والقصة الخاطئة.',
      },
    },
    {
      q: { en: 'The screen says 12 on hand, but you find only 10. What do you do first?', ar: 'تقول الشاشة إن في المخزون 12، ولم تجدوا إلا 10. بماذا تبدؤون؟' },
      options: [
        { en: 'Look for deliveries that are packed but not validated', ar: 'البحث عن طلبات جهزت ولم تصدق بعد' },
        { en: 'Type 10 and apply', ar: 'كتابة 10 ثم التطبيق' },
        { en: 'Order two more', ar: 'شراء قطعتين' },
      ],
      answer: 0,
      why: {
        en: 'Goods that have left the shelf still count as on hand until the delivery is validated. Correct the number now and it will be wrong again tomorrow.',
        ar: 'البضاعة التي غادرت الرف تبقى محسوبة في المخزون حتى يصدق التسليم. ولو صححتم الرقم الآن لعاد خاطئا غدا.',
      },
    },
  ],
};
export default guide;
