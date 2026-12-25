import type { Guide } from './types';

const guide: Guide = {
  key: 'odoo-pos',
  app: 'app_pos',
  roles: ['cashier', 'manager'],
  story: {
    en: 'A visitor to the showroom buys a desk lamp and pays cash. You open the till, sell the lamp and close the till with nothing missing.',
    ar: 'زائر في المعرض يشتري مصباح مكتب ويدفع نقدا. تفتحون الكاشير وتبيعون المصباح ثم تغلقون الكاشير دون أي فرق.',
  },
  heads: {
    try: { en: 'Try it: open the till, sell and close', ar: 'جربوا بأنفسكم: فتح الكاشير والبيع والإغلاق' },
    steps: { en: 'How to use the Odoo POS, step by step', ar: 'استخدام كاشير أودو خطوة بخطوة' },
  },
  flow: [
    { label: { en: 'Stock', ar: 'المخزون' }, guide: 'odoo-inventory' },
    { label: { en: 'Open the till', ar: 'فتح الكاشير' } },
    { label: { en: 'Sale', ar: 'البيع' } },
    { label: { en: 'Close the till', ar: 'إغلاق الكاشير' } },
    { label: { en: 'Accounts', ar: 'الحسابات' }, guide: 'odoo-invoicing' },
  ],
  steps: [
    {
      who: 'cashier',
      do: { en: 'Click [[open_register]] on the card of the showroom', ar: 'اضغطوا [[open_register]] في بطاقة المعرض' },
      why: {
        en: 'A till works in sessions. Everything sold between opening and closing belongs to one session, so a difference can be traced to one drawer and one shift.',
        ar: 'يعمل الكاشير بالجلسات. كل ما يباع بين الفتح والإغلاق يتبع جلسة واحدة، فيمكن ربط أي فرق بصندوق واحد ومناوبة واحدة.',
      },
      then: { en: 'Odoo asks how much cash is in the drawer.', ar: 'يسأل أودو كم في الصندوق من النقد.' },
    },
    {
      who: 'cashier',
      do: { en: 'Count the drawer and enter 200 as the [[opening_cash]]', ar: 'عدوا النقد في الصندوق واكتبوا 200 في [[opening_cash]]' },
      why: {
        en: 'Count it even if you closed it yourself last night. Tonight\'s sum starts with this number.',
        ar: 'عدوه حتى لو أغلقتم الصندوق بأنفسكم أمس، فحساب الليلة يبدأ من هذا الرقم.',
      },
      then: { en: 'The till starts the day with 200.00.', ar: 'يبدأ الصندوق يومه بمبلغ 200.00.' },
    },
    {
      who: 'cashier',
      do: { en: 'Click [[open_register]]', ar: 'اضغطوا [[open_register]]' },
      why: {
        en: 'From now until you close, every sale is recorded in your session.',
        ar: 'من الآن وحتى الإغلاق تسجل كل عملية بيع في جلستكم.',
      },
      then: { en: 'The selling screen opens, with the order on one side and the products on the other.', ar: 'تفتح شاشة البيع: الطلب في جهة والمنتجات في الجهة الأخرى.' },
    },
    {
      who: 'cashier',
      do: { en: 'Tap the desk lamp', ar: 'اضغطوا مصباح المكتب' },
      why: {
        en: 'Tap it again for a second one, or scan the barcode instead. The price that you see here includes the tax.',
        ar: 'اضغطوه مرة أخرى لإضافة قطعة ثانية، أو امسحوا الباركود بدلا من ذلك. والسعر الظاهر هنا يشمل الضريبة.',
      },
      then: { en: 'The lamp is in the order and the total is 230.00.', ar: 'أضيف المصباح إلى الطلب والإجمالي 230.00.' },
    },
    {
      who: 'cashier',
      do: { en: 'Click [[pos_payment]]', ar: 'اضغطوا [[pos_payment]]' },
      why: {
        en: 'If a company needs an invoice in its name, choose the [[pos_customer]] and tick [[pos_invoice]] on the next screen before you take the money.',
        ar: 'إن أراد العميل فاتورة باسم شركته فاختاروا [[pos_customer]] وفعلوا [[pos_invoice]] في الشاشة التالية قبل استلام المال.',
      },
      then: { en: 'The next screen shows the amount and the ways to pay.', ar: 'تعرض الشاشة التالية المبلغ وطرق الدفع.' },
    },
    {
      who: 'cashier',
      do: { en: 'The customer pays in cash: choose [[cash]]', ar: 'يدفع العميل نقدا: اختاروا [[cash]]' },
      why: {
        en: 'Customers may also pay part in cash and the rest by card. Type the cash amount first, then choose the card.',
        ar: 'قد يدفع العميل جزءا نقدا والباقي بالبطاقة. اكتبوا المبلغ النقدي أولا ثم اختاروا البطاقة.',
      },
      then: { en: 'Odoo assumes that you received exactly 230.00.', ar: 'يفترض أودو أنكم استلمتم 230.00 بالضبط.' },
    },
    {
      who: 'cashier',
      do: { en: 'They hand you 250: press +20', ar: 'أعطاكم العميل 250: اضغطوا +20' },
      why: {
        en: 'Enter what you were given and not what the lamp costs. Odoo then works out the change for you.',
        ar: 'اكتبوا ما استلمتموه لا ثمن المصباح، ويحسب أودو الباقي عنكم.',
      },
      then: { en: 'The screen shows 20.00 under [[pos_change]].', ar: 'تعرض الشاشة 20.00 بجانب كلمة [[pos_change]].' },
    },
    {
      who: 'cashier',
      do: { en: 'Give the change and click [[pos_validate]]', ar: 'أعيدوا الباقي إلى العميل واضغطوا [[pos_validate]]' },
      why: {
        en: 'The sale is final after this click. If the customer brings the lamp back, find the order under [[pos_orders]] and use [[pos_refund]].',
        ar: 'بعد هذه الضغطة تصبح العملية نهائية. وإن أعاد العميل المصباح فابحثوا عن طلبه في [[pos_orders]] واستخدموا [[pos_refund]].',
      },
      then: { en: 'The payment is recorded and the receipt is ready to print.', ar: 'سجلت عملية الدفع وأصبح الإيصال جاهزا للطباعة.' },
    },
    {
      who: 'cashier',
      do: { en: 'Click [[new_order]] for the next customer', ar: 'اضغطوا [[new_order]] للعميل التالي' },
      why: {
        en: 'Is a customer still looking for their wallet? The + at the top opens another order, and theirs waits.',
        ar: 'هل ما زال العميل يبحث عن محفظته؟ تفتح علامة + في الأعلى طلبا آخر ويبقى طلبه بالانتظار.',
      },
      then: { en: 'The order is empty and the till is ready.', ar: 'الطلب فارغ والكاشير جاهز.' },
    },
    {
      who: 'cashier',
      do: { en: 'The day is over: open the menu at the top', ar: 'انتهى اليوم: افتحوا القائمة في الأعلى' },
      why: {
        en: 'Money that leaves the drawer during the day, for a courier for example, is recorded from this menu too, with [[cash_in_out]].',
        ar: 'المال الذي يخرج من الصندوق خلال اليوم، كأجرة التوصيل مثلا، يسجل من هذه القائمة أيضا عبر [[cash_in_out]].',
      },
      then: { en: 'The menu of the till opens.', ar: 'تفتح قائمة الكاشير.' },
    },
    {
      who: 'cashier',
      do: { en: 'Choose [[close_register]]', ar: 'اختاروا [[close_register]]' },
      why: {
        en: 'Do it every day. After three days in one session, nobody can say on which day the money went missing.',
        ar: 'أغلقوا كل يوم. فبعد ثلاثة أيام في جلسة واحدة لا يعرف أحد في أي يوم نقص المال.',
      },
      then: { en: 'The closing window lists the opening cash and the payments of the day.', ar: 'تعرض نافذة الإغلاق النقد الافتتاحي ودفعات اليوم.' },
    },
    {
      who: 'cashier',
      do: { en: 'You counted 430: enter it under [[cash_count]]', ar: 'عددتم 430: اكتبوها في [[cash_count]]' },
      why: {
        en: 'Count the drawer before you look at the amount that Odoo expects, and enter what you found.',
        ar: 'عدوا النقد قبل النظر إلى المبلغ الذي يتوقعه أودو، واكتبوا ما وجدتموه.',
      },
      then: { en: '200 from the morning and 230 for the lamp: the [[pos_difference]] is 0.00.', ar: '200 من الصباح و230 ثمن المصباح: [[pos_difference]] 0.00.' },
    },
    {
      who: 'cashier',
      do: { en: 'Click [[close_register]]', ar: 'اضغطوا [[close_register]]' },
      why: {
        en: 'If there is a difference, write the reason in the [[closing_note]] now. Tomorrow nobody remembers it.',
        ar: 'إن وجد فرق فاكتبوا سببه الآن في [[closing_note]]، فغدا لا يتذكره أحد.',
      },
      then: { en: 'The session is closed and its sales go to the accounts.', ar: 'أغلقت الجلسة وانتقلت مبيعاتها إلى الحسابات.' },
    },
  ],
  quiz: [
    {
      q: { en: 'Odoo expects 430 in the drawer and you count 410. What do you enter?', ar: 'يتوقع أودو 430 في الصندوق ووجدتم 410. ماذا تكتبون؟' },
      options: [
        { en: '430, so that it matches', ar: '430 حتى يتطابق المبلغ' },
        { en: '410, with the reason in the note', ar: '410 مع كتابة السبب في الملاحظة' },
        { en: 'Nothing, and close tomorrow', ar: 'لا شيء، ويؤجل الإغلاق إلى الغد' },
      ],
      answer: 1,
      why: {
        en: 'The count says what is in the drawer, not what should be there. A small difference on record is easier to explain than a hidden one that grows.',
        ar: 'العد يبين ما في الصندوق لا ما يجب أن يكون فيه. والفرق الصغير المسجل أسهل تفسيرا من فرق مخفي يكبر.',
      },
    },
    {
      q: { en: 'A product does not show on the till. Where do you look first?', ar: 'لا يظهر أحد المنتجات على الكاشير. أين تبحثون أولا؟' },
      options: [
        { en: 'At the stock, it must be zero', ar: 'في المخزون، فلا بد أنه صفر' },
        { en: 'At the barcode scanner', ar: 'في قارئ الباركود' },
        { en: 'At the tick [[app_pos]] on the product', ar: 'في مربع [[app_pos]] في بطاقة المنتج' },
      ],
      answer: 2,
      why: {
        en: 'A product without stock still shows. One without this tick does not. After you change it, choose [[pos_reload]] in the menu of the till.',
        ar: 'المنتج الذي نفد مخزونه يبقى ظاهرا، أما المنتج الذي لم يحدد له هذا المربع فلا يظهر. وبعد تحديده اختاروا [[pos_reload]] من قائمة الكاشير.',
      },
    },
    {
      q: { en: 'You pay a courier 30 from the drawer. What do you do?', ar: 'دفعتم لعامل التوصيل 30 من الصندوق. ماذا تفعلون؟' },
      options: [
        { en: 'Record it with [[cash_in_out]]', ar: 'تسجيل المبلغ عبر [[cash_in_out]]' },
        { en: 'Tell the manager in the evening', ar: 'إخبار المدير مساء' },
        { en: 'Enter 30 more at closing', ar: 'زيادة 30 على العد عند الإغلاق' },
      ],
      answer: 0,
      why: {
        en: 'Odoo then expects 30 less in the drawer, and the count in the evening matches. The reason is kept with the amount.',
        ar: 'عندها يتوقع أودو في الصندوق مبلغا أقل بمقدار 30، فيتطابق العد مساء، ويبقى السبب محفوظا مع المبلغ.',
      },
    },
  ],
};
export default guide;
