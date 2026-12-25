/**
 * The three document cycles of the article insights/document-cycle: what each paper is, who signs it, what it proves
 * and what happens without it. Rendered by src/components/insights/DocumentCycle.astro.
 * `form` names a file in public/downloads (src/data/forms.json); Odoo labels are the official ones of version 19.
 */
import type { Locale } from '../i18n';

type Text = Record<Locale, string>;
export interface CycleDocument {
  id: string;
  name: Text;
  issuer: Text;
  approver: Text;
  goes: Text;
  /** What the paper has to show, in the order it shows it. */
  fields: Record<Locale, string[]>;
  proves: Text;
  without: Text;
  odoo: Text;
  form?: string;
}
export interface Cycle { id: 'purchase' | 'stock' | 'sales'; name: Text; line: Text; documents: CycleDocument[] }

export const cycles: Cycle[] = [
  {
    id: 'purchase',
    name: { en: 'Purchasing', ar: 'المشتريات' },
    line: { en: 'From "we need it" to "we paid for it".', ar: 'من «نحتاج إليه» إلى «دفعنا ثمنه».' },
    documents: [
      {
        id: 'purchase-request',
        name: { en: 'Purchase request', ar: 'طلب شراء داخلي' },
        issuer: { en: 'The department that needs the goods', ar: 'القسم الذي يحتاج إلى المواد' },
        approver: { en: 'Its manager, within the budget', ar: 'مدير القسم، ضمن الميزانية' },
        goes: { en: 'Purchasing', ar: 'قسم المشتريات' },
        fields: {
          en: ['Item and specification', 'Quantity', 'Date needed', 'Reason or project'],
          ar: ['الصنف ومواصفاته', 'الكمية', 'تاريخ الحاجة', 'السبب أو المشروع'],
        },
        proves: { en: 'Someone with authority asked for this item, in this quantity, for this reason.', ar: 'أن صاحب صلاحية طلب هذا الصنف، بهذه الكمية، ولهذا السبب.' },
        without: { en: 'Buying starts with a phone call. When the goods arrive, nobody remembers asking for them.', ar: 'يبدأ الشراء بمكالمة هاتفية، وعند وصول البضاعة لا يتذكر أحد أنه طلبها.' },
        odoo: {
          en: 'In Enterprise, the Approvals app turns an approved request into an RFQ. In Community, the free OCA module purchase_request adds the document.',
          ar: 'في Enterprise يحول تطبيق الموافقات (Approvals) الطلب المعتمد إلى طلب عرض سعر. وفي Community تضيف الوحدة المجانية purchase_request من OCA هذا المستند.',
        },
        form: 'purchase-request',
      },
      {
        id: 'rfq',
        name: { en: 'Request for quotation', ar: 'طلب عرض سعر' },
        issuer: { en: 'Purchasing', ar: 'قسم المشتريات' },
        approver: { en: 'The purchasing manager', ar: 'مدير المشتريات' },
        goes: { en: 'The suppliers invited to quote', ar: 'الموردون المدعوون إلى التسعير' },
        fields: {
          en: ['Items and quantities', 'Place and date of delivery', 'Last day for offers', 'Payment terms you want'],
          ar: ['الأصناف والكميات', 'مكان التسليم وتاريخه', 'آخر يوم لاستلام العروض', 'شروط الدفع المطلوبة'],
        },
        proves: { en: 'Prices were compared, and the chosen supplier was not the only one asked.', ar: 'أن الأسعار قورنت، وأن المورد المختار لم يكن الوحيد الذي سئل.' },
        without: { en: 'You pay the first price you hear, and cannot show an auditor why this supplier won.', ar: 'تدفعون أول سعر تسمعونه، ولا تستطيعون أن تشرحوا للمراجع لماذا فاز هذا المورد.' },
        odoo: {
          en: 'Purchase > Orders > Requests for Quotation. With Purchase Alternatives switched on, the offers for one need are compared line by line.',
          ar: 'الشراء > الطلبات > طلبات عروض الأسعار (Requests for Quotation). وعند تفعيل بدائل الشراء (Purchase Alternatives) تقارن عروض الحاجة الواحدة بندا بندا.',
        },
      },
      {
        id: 'purchase-order',
        name: { en: 'Purchase order', ar: 'أمر شراء' },
        issuer: { en: 'Purchasing', ar: 'قسم المشتريات' },
        approver: { en: 'The manager whose limit covers the amount', ar: 'المدير الذي تغطي صلاحيته المبلغ' },
        goes: { en: 'The supplier, with a copy to the warehouse and one to accounts', ar: 'المورد، ونسخة إلى المخزن، ونسخة إلى الحسابات' },
        fields: {
          en: ['Order number and date', 'Items, quantities and unit prices', 'VAT and total', 'Delivery date and payment terms'],
          ar: ['رقم الأمر وتاريخه', 'الأصناف والكميات وأسعار الوحدات', 'الضريبة والإجمالي', 'تاريخ التسليم وشروط الدفع'],
        },
        proves: { en: 'What was agreed with the supplier, and at what price.', ar: 'ما اتفقتم عليه مع المورد، وبأي سعر.' },
        without: { en: 'The supplier\'s invoice has nothing to be compared with, so whatever it says goes.', ar: 'لا تجد فاتورة المورد ما تقارن به، فيقبل كل ما كتب فيها.' },
        odoo: {
          en: 'Confirm Order on the RFQ. With Purchase Order Approval on, orders above an amount you set wait for a manager.',
          ar: 'زر تأكيد الطلب (Confirm Order) في طلب عرض السعر. وعند تفعيل الموافقة على أمر الشراء (Purchase Order Approval) ينتظر كل أمر يتجاوز المبلغ الذي تحددونه موافقة المدير.',
        },
        form: 'purchase-order',
      },
      {
        id: 'goods-receipt',
        name: { en: 'Goods receipt note', ar: 'إذن استلام بضاعة' },
        issuer: { en: 'The storekeeper, while the truck is being unloaded', ar: 'أمين المخزن، أثناء تفريغ الشاحنة' },
        approver: { en: 'Quality or the requesting department, when goods need inspection', ar: 'الجودة أو القسم الطالب، إذا احتاجت البضاعة إلى فحص' },
        goes: { en: 'Purchasing and accounts', ar: 'المشتريات والحسابات' },
        fields: {
          en: ['Purchase order number', 'Quantity counted by hand', 'Quantity rejected, and why', 'Signatures of storekeeper and driver'],
          ar: ['رقم أمر الشراء', 'الكمية بعد عدها يدويا', 'الكمية المرفوضة وسبب الرفض', 'توقيع أمين المخزن والسائق'],
        },
        proves: { en: 'What really arrived, how much of it, and in what condition.', ar: 'ما وصل فعلا، وكميته، وحالته.' },
        without: { en: 'Accounts pay for what the supplier wrote, not for what reached the shelf.', ar: 'تدفع الحسابات مقابل ما كتبه المورد، لا مقابل ما وصل إلى الرف.' },
        odoo: {
          en: 'Inventory > Operations > Receipts: enter the quantity you counted, then Validate. Odoo offers a backorder for the rest.',
          ar: 'المخزون > العمليات > الإيصالات (Receipts): أدخلوا الكمية التي عددتموها ثم اضغطوا تصديق (Validate)، فيعرض أودو إنشاء طلب متأخر لبقية الكمية.',
        },
        form: 'goods-receipt',
      },
      {
        id: 'vendor-bill',
        name: { en: 'Supplier\'s tax invoice', ar: 'فاتورة المورد الضريبية' },
        issuer: { en: 'The supplier; accounts record it', ar: 'المورد، وتسجلها الحسابات' },
        approver: { en: 'Accounts, after matching it with the order and the receipt', ar: 'الحسابات، بعد مطابقتها مع أمر الشراء وإذن الاستلام' },
        goes: { en: 'The supplier\'s account in the ledger', ar: 'حساب المورد في الدفاتر' },
        fields: {
          en: ['Supplier\'s name and VAT number', 'Invoice number and date', 'Your purchase order number', 'Quantities, prices and VAT'],
          ar: ['اسم المورد ورقمه الضريبي', 'رقم الفاتورة وتاريخها', 'رقم أمر الشراء لديكم', 'الكميات والأسعار والضريبة'],
        },
        proves: { en: 'The amount the supplier claims, and the VAT you may deduct.', ar: 'المبلغ الذي يطالب به المورد، والضريبة التي يحق لكم خصمها.' },
        without: { en: 'The debt is not in the books, and nothing supports the VAT you deduct.', ar: 'لا يظهر الدين في الدفاتر، ولا يوجد ما يسند الضريبة التي تخصمونها.' },
        odoo: {
          en: 'Upload Bill on the purchase order links the two. With 3-way matching on, the bill says whether it should be paid.',
          ar: 'زر رفع الفاتورة (Upload Bill) في أمر الشراء يربط بينهما. وعند تفعيل المطابقة الثلاثية (3-way matching) تخبركم الفاتورة نفسها هل هي واجبة السداد.',
        },
      },
      {
        id: 'payment-voucher',
        name: { en: 'Payment voucher', ar: 'سند صرف' },
        issuer: { en: 'Accounts', ar: 'الحسابات' },
        approver: { en: 'The authorised signatory, never the person who wrote it', ar: 'المفوض بالتوقيع، وليس من حرر السند' },
        goes: { en: 'The bank or the cashier, then the file of the invoice', ar: 'البنك أو أمين الصندوق، ثم ملف الفاتورة' },
        fields: {
          en: ['Payee', 'Amount in figures and in words', 'Number of the invoice being paid', 'Cheque or transfer number'],
          ar: ['اسم المستفيد', 'المبلغ رقما وكتابة', 'رقم الفاتورة المسددة', 'رقم الشيك أو الحوالة'],
        },
        proves: { en: 'Who was paid, for which invoice, and who allowed it.', ar: 'لمن دفع المبلغ، وعن أي فاتورة، ومن سمح بذلك.' },
        without: { en: 'The same invoice can be paid twice, and your balance never agrees with the supplier\'s statement.', ar: 'يمكن أن تدفع الفاتورة مرتين، ولا يتطابق رصيدكم مع كشف حساب المورد.' },
        odoo: {
          en: 'Pay on the bill. The payment stays linked to it, so a paid bill shows as paid.',
          ar: 'زر الدفع (Pay) في الفاتورة. تبقى الدفعة مرتبطة بها، فتظهر الفاتورة المسددة على أنها مدفوعة.',
        },
      },
    ],
  },
  {
    id: 'stock',
    name: { en: 'Warehouse', ar: 'المخازن' },
    line: { en: 'Nothing moves without a paper that says who, what and why.', ar: 'لا يتحرك صنف دون ورقة تقول من وماذا ولماذا.' },
    documents: [
      {
        id: 'material-request',
        name: { en: 'Material request', ar: 'طلب صرف مواد' },
        issuer: { en: 'The workshop, site or department that will use the material', ar: 'الورشة أو الموقع أو القسم الذي سيستخدم المواد' },
        approver: { en: 'Its manager', ar: 'مديره المباشر' },
        goes: { en: 'The storekeeper', ar: 'أمين المخزن' },
        fields: {
          en: ['Item, unit and quantity', 'Order, project or cost centre', 'Date needed', 'Approval signature'],
          ar: ['الصنف والوحدة والكمية', 'أمر العمل أو المشروع أو مركز التكلفة', 'تاريخ الحاجة', 'توقيع الاعتماد'],
        },
        proves: { en: 'Why the material leaves, and who will carry its cost.', ar: 'سبب خروج المواد، والجهة التي تتحمل تكلفتها.' },
        without: { en: 'The store serves whoever comes first, and the cost lands on no one.', ar: 'يصرف المخزن لمن يصل أولا، ولا تحمل التكلفة على أحد.' },
        odoo: {
          en: 'Sales and manufacturing orders raise it by themselves. For departments, the free OCA module stock_request adds a request document.',
          ar: 'تنشئه أوامر البيع وأوامر التصنيع تلقائيا. أما الأقسام فتضيف لها الوحدة المجانية stock_request من OCA مستند طلب مستقلا.',
        },
      },
      {
        id: 'stock-issue',
        name: { en: 'Stock issue note', ar: 'إذن صرف مواد' },
        issuer: { en: 'The storekeeper, against an approved request', ar: 'أمين المخزن، بناء على طلب معتمد' },
        approver: { en: 'The person who receives the material signs for it', ar: 'يوقعه الشخص الذي يستلم المواد' },
        goes: { en: 'Accounts, to charge the cost', ar: 'الحسابات، لتحميل التكلفة' },
        fields: {
          en: ['Number of the material request', 'Item, unit and quantity issued', 'Cost centre', 'Name and signature of the receiver'],
          ar: ['رقم طلب الصرف', 'الصنف والوحدة والكمية المصروفة', 'مركز التكلفة', 'اسم المستلم وتوقيعه'],
        },
        proves: { en: 'Who took what, when, and for which job.', ar: 'من أخذ ماذا، ومتى، ولأي عمل.' },
        without: { en: 'The count shows a shortage and there is no one to ask about it.', ar: 'يظهر الجرد نقصا، ولا تجدون من تسألونه عنه.' },
        odoo: {
          en: 'Inventory > Operations > Deliveries for customers. For internal use, a transfer to a consumption location does the same job.',
          ar: 'المخزون > العمليات > التوصيلات (Deliveries) للعملاء. أما الاستخدام الداخلي فيكفيه تحويل إلى موقع مخصص للاستهلاك.',
        },
        form: 'stock-issue',
      },
      {
        id: 'stock-transfer',
        name: { en: 'Stock transfer note', ar: 'إذن تحويل بين المخازن' },
        issuer: { en: 'The storekeeper who sends the goods', ar: 'أمين المخزن المرسل' },
        approver: { en: 'The warehouse manager', ar: 'مدير المخازن' },
        goes: { en: 'The storekeeper who receives, and signs for what arrived', ar: 'أمين المخزن المستلم، ويوقع على ما وصله' },
        fields: {
          en: ['From warehouse, to warehouse', 'Item and quantity sent', 'Quantity received', 'Both signatures, with dates'],
          ar: ['من مخزن، إلى مخزن', 'الصنف والكمية المرسلة', 'الكمية المستلمة', 'التوقيعان مع التاريخ'],
        },
        proves: { en: 'Where the goods are while they are on the road.', ar: 'أين البضاعة وهي في الطريق.' },
        without: { en: 'Each warehouse says the other one has the goods.', ar: 'يقول كل مخزن إن البضاعة عند الآخر.' },
        odoo: {
          en: 'Inventory > Operations > Internal Transfers, once Storage Locations is on in the settings.',
          ar: 'المخزون > العمليات > تحويلات داخلية (Internal Transfers)، بعد تفعيل مواقع التخزين (Storage Locations) من الإعدادات.',
        },
        form: 'stock-transfer',
      },
      {
        id: 'return-note',
        name: { en: 'Return to store', ar: 'إذن إرجاع إلى المخزن' },
        issuer: { en: 'Whoever brings the material back', ar: 'من يعيد المواد' },
        approver: { en: 'The storekeeper, after checking its condition', ar: 'أمين المخزن، بعد فحص حالتها' },
        goes: { en: 'Accounts, to take the cost off the job', ar: 'الحسابات، لتخفيض تكلفة العمل' },
        fields: {
          en: ['Number of the original issue note', 'Item and quantity returned', 'Condition: usable, repair, scrap', 'Signature of the storekeeper'],
          ar: ['رقم إذن الصرف الأصلي', 'الصنف والكمية المرتجعة', 'الحالة: صالح، يحتاج إلى إصلاح، تالف', 'توقيع أمين المخزن'],
        },
        proves: { en: 'The job did not consume everything it drew.', ar: 'أن العمل لم يستهلك كل ما صرف له.' },
        without: { en: 'Good stock sits in a corner, in nobody\'s records, and you buy it again.', ar: 'تبقى مواد صالحة في زاوية ما خارج السجلات، فتشترونها مرة أخرى.' },
        odoo: {
          en: 'Open the original transfer and press Return. The new transfer keeps the link.',
          ar: 'افتحوا التحويل الأصلي واضغطوا إرجاع (Return)، ويبقى التحويل الجديد مرتبطا به.',
        },
      },
      {
        id: 'count-sheet',
        name: { en: 'Stock count sheet', ar: 'محضر جرد' },
        issuer: { en: 'A counting team from outside the store', ar: 'لجنة جرد من خارج المخزن' },
        approver: { en: 'Finance and the storekeeper sign it together', ar: 'توقعه المالية مع أمين المخزن' },
        goes: { en: 'Accounts', ar: 'الحسابات' },
        fields: {
          en: ['Location', 'Item and unit', 'Quantity counted, without the book quantity', 'Date and time of the count'],
          ar: ['الموقع', 'الصنف والوحدة', 'الكمية المعدودة دون كتابة الكمية الدفترية', 'تاريخ الجرد وساعته'],
        },
        proves: { en: 'What was physically there at a known moment.', ar: 'ما كان موجودا فعلا في لحظة معروفة.' },
        without: { en: 'The balance sheet carries stock that nobody has seen.', ar: 'تحمل الميزانية مخزونا لم يره أحد.' },
        odoo: {
          en: 'Inventory > Operations > Physical Inventory, then Print > Count Sheet. The expected quantity stays hidden unless you ask for it.',
          ar: 'المخزون > العمليات > الجرد المادي (Physical Inventory)، ثم طباعة ورقة التعداد (Count Sheet). وتبقى الكمية المتوقعة مخفية ما لم تطلبوا إظهارها.',
        },
        form: 'stock-count',
      },
      {
        id: 'adjustment',
        name: { en: 'Stock adjustment', ar: 'محضر تسوية الفروق' },
        issuer: { en: 'Accounts, from the signed count sheet', ar: 'الحسابات، من محضر الجرد الموقع' },
        approver: { en: 'Management, above a value you set', ar: 'الإدارة، إذا تجاوز الفرق قيمة تحددونها' },
        goes: { en: 'The ledger, with the count sheet attached', ar: 'الدفاتر، ومعه محضر الجرد' },
        fields: {
          en: ['Book quantity and counted quantity', 'The difference and its value', 'The cause you found', 'The decision'],
          ar: ['الكمية الدفترية والكمية المعدودة', 'الفرق وقيمته', 'السبب الذي توصلتم إليه', 'القرار'],
        },
        proves: { en: 'A difference was looked into before it was written off.', ar: 'أن الفرق فحص قبل شطبه.' },
        without: { en: 'Differences are corrected by the person who may have caused them.', ar: 'يصحح الفروق من قد يكون سببها.' },
        odoo: {
          en: 'Apply on Physical Inventory, with a reason. The movement and its entry stay in Moves History.',
          ar: 'زر تطبيق (Apply) في شاشة الجرد المادي مع كتابة السبب. وتبقى الحركة في سجل الحركات (Moves History).',
        },
      },
    ],
  },
  {
    id: 'sales',
    name: { en: 'Sales', ar: 'المبيعات' },
    line: { en: 'From the first price to the money in the bank.', ar: 'من أول سعر إلى وصول المبلغ إلى البنك.' },
    documents: [
      {
        id: 'quotation',
        name: { en: 'Quotation', ar: 'عرض سعر' },
        issuer: { en: 'Sales', ar: 'المبيعات' },
        approver: { en: 'The sales manager, when the discount passes a limit', ar: 'مدير المبيعات، إذا تجاوز الخصم حدا معينا' },
        goes: { en: 'The customer', ar: 'العميل' },
        fields: {
          en: ['Items, quantities and prices', 'VAT and total', 'Last day the offer is valid', 'Delivery time and payment terms'],
          ar: ['الأصناف والكميات والأسعار', 'الضريبة والإجمالي', 'آخر يوم لصلاحية العرض', 'مدة التسليم وشروط الدفع'],
        },
        proves: { en: 'What you offered, and until when.', ar: 'ما عرضتموه، وحتى متى.' },
        without: { en: 'The customer remembers a lower price than the one you said.', ar: 'يتذكر العميل سعرا أقل من السعر الذي قلتموه.' },
        odoo: {
          en: 'Sales > Orders > Quotations. The customer can open it, sign it and accept it online.',
          ar: 'المبيعات > الطلبات > عروض الأسعار (Quotations). ويستطيع العميل فتح العرض وتوقيعه وقبوله إلكترونيا.',
        },
      },
      {
        id: 'sales-order',
        name: { en: 'Sales order', ar: 'أمر بيع' },
        issuer: { en: 'Sales, once the customer accepts', ar: 'المبيعات، بعد موافقة العميل' },
        approver: { en: 'Accounts, when the customer is over the credit limit', ar: 'الحسابات، إذا تجاوز العميل حده الائتماني' },
        goes: { en: 'The warehouse and accounts', ar: 'المخزن والحسابات' },
        fields: {
          en: ['The customer\'s order number', 'Quantities confirmed', 'Promised delivery date', 'Payment terms agreed'],
          ar: ['رقم طلب العميل', 'الكميات المؤكدة', 'تاريخ التسليم الموعود', 'شروط الدفع المتفق عليها'],
        },
        proves: { en: 'The customer said yes, and to what exactly.', ar: 'أن العميل وافق، وعلى ماذا وافق بالضبط.' },
        without: { en: 'Goods leave on a phone call, and the customer refuses the invoice.', ar: 'تخرج البضاعة بمكالمة هاتفية، ثم يرفض العميل الفاتورة.' },
        odoo: {
          en: 'Confirm on the quotation. Odoo creates the delivery with it.',
          ar: 'زر تأكيد (Confirm) في عرض السعر، وينشئ أودو معه أمر التوصيل.',
        },
      },
      {
        id: 'delivery-note',
        name: { en: 'Delivery note', ar: 'إذن تسليم بضاعة' },
        issuer: { en: 'The warehouse', ar: 'المخزن' },
        approver: { en: 'The customer signs on receipt', ar: 'يوقعه العميل عند الاستلام' },
        goes: { en: 'One copy to the customer, the signed copy to accounts', ar: 'نسخة للعميل، والنسخة الموقعة إلى الحسابات' },
        fields: {
          en: ['Sales order number', 'Items and quantity delivered', 'Date and time', 'Name and signature of the receiver'],
          ar: ['رقم أمر البيع', 'الأصناف والكمية المسلمة', 'التاريخ والساعة', 'اسم المستلم وتوقيعه'],
        },
        proves: { en: 'The goods reached the customer. It is the paper you need when a payment is disputed.', ar: 'أن البضاعة وصلت إلى العميل. وهي الورقة التي تحتاجون إليها عند الخلاف على السداد.' },
        without: { en: 'The customer says the goods never came, and you have nothing signed.', ar: 'يقول العميل إن البضاعة لم تصل، وليس لديكم شيء موقع.' },
        odoo: {
          en: 'Validate the delivery, then Print > Delivery Slip. A setting asks the customer to sign on the screen.',
          ar: 'صدقوا (Validate) أمر التوصيل ثم اطبعوا إيصال التوصيل (Delivery Slip). ويمكن طلب توقيع العميل على الشاشة من الإعدادات.',
        },
        form: 'delivery-note',
      },
      {
        id: 'tax-invoice',
        name: { en: 'Tax invoice', ar: 'فاتورة ضريبية' },
        issuer: { en: 'Accounts', ar: 'الحسابات' },
        approver: { en: 'The chief accountant', ar: 'رئيس الحسابات' },
        goes: { en: 'The customer, and ZATCA\'s platform for businesses in Phase 2', ar: 'العميل، ومنصة هيئة الزكاة للمنشآت المشمولة بالمرحلة الثانية' },
        fields: {
          en: ['VAT numbers of both parties', 'Invoice number and issue date', 'Quantities delivered and prices', 'VAT, total and QR code'],
          ar: ['الرقم الضريبي للطرفين', 'رقم الفاتورة وتاريخ إصدارها', 'الكميات المسلمة والأسعار', 'الضريبة والإجمالي ورمز QR'],
        },
        proves: { en: 'The customer\'s debt, and the VAT you owe on the sale.', ar: 'دين العميل، والضريبة المستحقة على البيع.' },
        without: { en: 'The sale is missing from the books, and the VAT on it is still due.', ar: 'تغيب عملية البيع عن الدفاتر، وتبقى ضريبتها مستحقة.' },
        odoo: {
          en: 'Create Invoice on the order. With the policy set to delivered quantities, only what left the warehouse is billed.',
          ar: 'زر إنشاء فاتورة (Create Invoice) في أمر البيع. وعند اختيار الفوترة حسب الكميات المسلمة لا يفوتر إلا ما خرج من المخزن.',
        },
      },
      {
        id: 'receipt-voucher',
        name: { en: 'Receipt voucher', ar: 'سند قبض' },
        issuer: { en: 'The cashier or accounts', ar: 'أمين الصندوق أو الحسابات' },
        approver: { en: 'The chief accountant', ar: 'رئيس الحسابات' },
        goes: { en: 'The customer, and the file of the invoice', ar: 'العميل، وملف الفاتورة' },
        fields: {
          en: ['Who paid', 'Amount in figures and in words', 'Number of the invoice it settles', 'Cash, card, cheque or transfer number'],
          ar: ['اسم الدافع', 'المبلغ رقما وكتابة', 'رقم الفاتورة التي يسددها', 'نقدا أو بطاقة أو رقم الشيك أو الحوالة'],
        },
        proves: { en: 'This money settled this invoice.', ar: 'أن هذا المبلغ سدد هذه الفاتورة.' },
        without: { en: 'The cash is in the drawer, and the customer still shows as owing it.', ar: 'المبلغ في الصندوق، والعميل ما زال مدينا به في الدفاتر.' },
        odoo: {
          en: 'Pay on the invoice, then match the payment with the line on the bank statement.',
          ar: 'زر الدفع (Pay) في الفاتورة، ثم مطابقة الدفعة مع سطرها في كشف البنك.',
        },
      },
      {
        id: 'credit-note',
        name: { en: 'Credit note', ar: 'إشعار دائن' },
        issuer: { en: 'Accounts, for goods returned or a price corrected', ar: 'الحسابات، عند إرجاع بضاعة أو تصحيح سعر' },
        approver: { en: 'The sales manager and the chief accountant', ar: 'مدير المبيعات ورئيس الحسابات' },
        goes: { en: 'The customer, and ZATCA\'s platform for businesses in Phase 2', ar: 'العميل، ومنصة هيئة الزكاة للمنشآت المشمولة بالمرحلة الثانية' },
        fields: {
          en: ['Number of the original invoice', 'Reason', 'Quantity and amount reduced', 'VAT reduced'],
          ar: ['رقم الفاتورة الأصلية', 'السبب', 'الكمية والمبلغ المخفضان', 'الضريبة المخفضة'],
        },
        proves: { en: 'Why an issued invoice was reduced. An issued tax invoice is corrected, never edited.', ar: 'سبب تخفيض فاتورة صدرت. فالفاتورة الضريبية بعد إصدارها تصحح بإشعار ولا تعدل.' },
        without: { en: 'Someone edits the old invoice, and the books stop agreeing with the VAT return.', ar: 'يعدل أحدهم الفاتورة القديمة، فلا تعود الدفاتر مطابقة للإقرار الضريبي.' },
        odoo: {
          en: 'Credit Note on the invoice. The reference to the original is kept.',
          ar: 'زر إشعار دائن (Credit Note) في الفاتورة، ويحفظ معه الرقم المرجعي للفاتورة الأصلية.',
        },
      },
    ],
  },
];

/** Starting points of the three-way match: ordered, order price, received, billed, billed price. */
export const matchCases = [
  { id: 'short', name: { en: 'Short delivery', ar: 'نقص في الاستلام' }, values: [100, 20, 80, 100, 20] },
  { id: 'price', name: { en: 'Price raised', ar: 'سعر أعلى من المتفق عليه' }, values: [100, 20, 100, 100, 22] },
  { id: 'over', name: { en: 'More than ordered', ar: 'كمية تزيد على الطلب' }, values: [100, 20, 120, 120, 20] },
  { id: 'ok', name: { en: 'Everything agrees', ar: 'كل شيء مطابق' }, values: [100, 20, 100, 100, 20] },
] as const;
