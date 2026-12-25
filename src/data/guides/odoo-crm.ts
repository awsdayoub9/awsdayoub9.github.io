import type { Guide } from './types';

const guide: Guide = {
  key: 'odoo-crm',
  app: 'app_crm',
  roles: ['sales', 'manager'],
  story: {
    en: 'A school calls about ten office chairs. You write the request down, follow it through the pipeline and win the deal.',
    ar: 'اتصلت مدرسة تسأل عن عشرة كراسي مكتب. تسجلون الطلب وتتابعونه عبر المراحل حتى تفوزوا بالصفقة.',
  },
  heads: {
    try: { en: 'Try it: from first call to won deal', ar: 'جربوا بأنفسكم: من الاتصال الأول إلى الفوز بالصفقة' },
    steps: { en: 'How to use Odoo CRM, step by step', ar: 'استخدام CRM في أودو خطوة بخطوة' },
  },
  flow: [
    { label: { en: 'First call', ar: 'الاتصال الأول' } },
    { label: { en: 'Opportunity', ar: 'الفرصة' } },
    { label: { en: 'Quotation', ar: 'عرض السعر' }, guide: 'odoo-sales' },
    { label: { en: 'Delivery', ar: 'التسليم' }, guide: 'odoo-inventory' },
    { label: { en: 'Invoice', ar: 'الفاتورة' }, guide: 'odoo-invoicing' },
  ],
  steps: [
    {
      who: 'sales',
      do: { en: 'The phone rings: click [[new]]', ar: 'رن الهاتف: اضغطوا [[new]]' },
      why: {
        en: 'Write the request down while the customer is still talking. What stays in your head is forgotten by the evening.',
        ar: 'سجلوا الطلب والعميل ما زال على الهاتف. فما يبقى في الذاكرة ينسى قبل المساء.',
      },
      then: { en: 'A short form opens in the first column.', ar: 'يفتح نموذج قصير في العمود الأول.' },
    },
    {
      who: 'sales',
      do: { en: 'Choose the [[crm_company]]', ar: 'اختاروا [[crm_company]]' },
      why: {
        en: 'If the school has bought from you before, its details come along. If it is new, type the name and Odoo creates it.',
        ar: 'إن كانت المدرسة عميلا سابقا حضرت بياناتها، وإن كانت جديدة فاكتبوا اسمها وينشئ أودو سجلا لها.',
      },
      then: { en: 'Odoo suggests a name for the opportunity.', ar: 'يقترح أودو اسما للفرصة.' },
    },
    {
      who: 'sales',
      do: { en: 'Enter what the deal may be worth: 3,000', ar: 'اكتبوا القيمة المتوقعة للصفقة: 3,000' },
      why: {
        en: 'An estimate is enough. The total above each column is made of these figures, and a card without one counts as zero.',
        ar: 'يكفي رقم تقديري. فالمجموع الظاهر فوق كل عمود يتكون من هذه الأرقام، والبطاقة التي لا قيمة لها تحسب صفرا.',
      },
      then: { en: 'The form holds all that you need for now.', ar: 'في النموذج كل ما تحتاجونه الآن.' },
    },
    {
      who: 'sales',
      do: { en: 'Click [[add]]', ar: 'اضغطوا [[add]]' },
      why: {
        en: 'The rest of the details can wait until you have put the phone down.',
        ar: 'أما باقي التفاصيل فتكتب بعد انتهاء المكالمة.',
      },
      then: {
        en: 'The card appears under [[crm_new]] and the total above it grows by 3,000. The empty form stays open for the next call.',
        ar: 'تظهر البطاقة في عمود [[crm_new]] ويزيد المجموع فوقه بمقدار 3,000. ويبقى النموذج الفارغ مفتوحا للمكالمة التالية.',
      },
    },
    {
      who: 'sales',
      do: { en: 'The school has a budget and a date: drag the card to [[crm_qualified]], or click that column', ar: 'لدى المدرسة ميزانية وموعد: اسحبوا البطاقة إلى [[crm_qualified]] أو اضغطوا ذلك العمود' },
      why: {
        en: 'A stage says how far the customer has come, not how busy you have been. Move the card when something changed on their side.',
        ar: 'المرحلة تبين إلى أين وصل العميل، لا كم عملتم أنتم. فانقلوا البطاقة حين يتغير شيء من جهته.',
      },
      then: { en: 'The card moves, and its value moves with it.', ar: 'تنتقل البطاقة وتنتقل قيمتها معها.' },
    },
    {
      who: 'sales',
      do: { en: 'Open the card', ar: 'افتحوا البطاقة' },
      why: {
        en: 'Calls, emails and notes about the deal are kept inside it. If you are ill tomorrow, a colleague can carry on.',
        ar: 'المكالمات والرسائل والملاحظات عن الصفقة محفوظة داخلها. فلو غبتم غدا أكمل زميلكم من حيث توقفتم.',
      },
      then: { en: 'The opportunity opens with its stage at the top.', ar: 'تفتح الفرصة ومرحلتها ظاهرة في الأعلى.' },
    },
    {
      who: 'sales',
      do: { en: 'They want a price: click [[new_quotation]]', ar: 'يريدون السعر: اضغطوا [[new_quotation]]' },
      why: {
        en: 'Start here and the quotation stays tied to the deal. A month later you find the offer in one click.',
        ar: 'ابدؤوا من هنا ليبقى العرض مرتبطا بالصفقة، فتجدونه بعد شهر بضغطة واحدة.',
      },
      then: { en: 'A quotation opens with the school already filled in.', ar: 'يفتح عرض سعر واسم المدرسة مكتوب فيه.' },
    },
    {
      who: 'sales',
      do: { en: 'The Sales guide shows how to finish it. For now, click the name of the deal to go back', ar: 'إكمال العرض مشروح في دليل المبيعات. اضغطوا الآن اسم الصفقة للرجوع إليها' },
      why: {
        en: 'The line above a document shows the way you came, and every part of it is a link.',
        ar: 'السطر الذي فوق المستند يبين الطريق الذي جئتم منه، وكل جزء منه رابط.',
      },
      then: { en: 'The button [[quotations]] on the deal now shows 1.', ar: 'أصبح زر [[quotations]] في الصفقة يعرض الرقم 1.' },
    },
    {
      who: 'sales',
      do: { en: 'The school signs: click [[crm_won]]', ar: 'وقعت المدرسة: اضغطوا [[crm_won]]' },
      why: {
        en: 'Close the deals you lose as well. [[crm_lost]] asks for a reason, and after a few months the reasons show you what to change.',
        ar: 'أغلقوا الصفقات الخاسرة أيضا. يطلب زر [[crm_lost]] سببا، وبعد أشهر تبين لكم الأسباب ما يجب تغييره.',
      },
      then: { en: 'A green ribbon marks the deal as won.', ar: 'يظهر شريط أخضر يبين الفوز بالصفقة.' },
    },
  ],
  quiz: [
    {
      q: { en: 'You called a customer three times this week and nobody answered. Does the card move to the next stage?', ar: 'اتصلتم بالعميل ثلاث مرات هذا الأسبوع ولم يجب أحد. هل تنتقل البطاقة إلى المرحلة التالية؟' },
      options: [
        { en: 'Yes, you did your part', ar: 'نعم، فقد قمتم بما عليكم' },
        { en: 'No, nothing changed for the customer', ar: 'لا، فلم يتغير شيء لدى العميل' },
        { en: 'Yes, after the fourth call', ar: 'نعم، بعد المكالمة الرابعة' },
      ],
      answer: 1,
      why: {
        en: 'A stage describes the customer. Your calls belong in activities on the card, where they show what was done and what comes next.',
        ar: 'المرحلة تصف العميل. أما مكالماتكم فمكانها الأنشطة داخل البطاقة، حيث تبين ما تم وما يليه.',
      },
    },
    {
      q: { en: 'The customer bought from someone else. What do you do with the card?', ar: 'اشترى العميل من شركة أخرى. ماذا تفعلون بالبطاقة؟' },
      options: [
        { en: 'Delete it', ar: 'حذفها' },
        { en: 'Leave it, they may come back', ar: 'تركها، فقد يعود العميل' },
        { en: 'Click [[crm_lost]] and give the reason', ar: 'الضغط على [[crm_lost]] مع ذكر السبب' },
      ],
      answer: 2,
      why: {
        en: 'A deleted card teaches nobody anything, and an open one makes the total too high. A lost deal keeps its reason, and [[crm_restore]] brings it back if they change their mind.',
        ar: 'البطاقة المحذوفة لا تعلم أحدا شيئا، والمفتوحة ترفع المجموع دون وجه حق. أما الصفقة الخاسرة فتحفظ سببها، ويعيدها زر [[crm_restore]] إن غير العميل رأيه.',
      },
    },
    {
      q: { en: 'You sent the quotation. What happens to the stage of the deal?', ar: 'أرسلتم عرض السعر. ماذا يحدث لمرحلة الصفقة؟' },
      options: [
        { en: 'Nothing, you move the card yourself', ar: 'لا شيء، فأنتم من ينقل البطاقة' },
        { en: 'It moves to [[crm_proposition]] by itself', ar: 'تنتقل إلى [[crm_proposition]] تلقائيا' },
        { en: 'The deal is marked as won', ar: 'تسجل الصفقة على أنها رابحة' },
      ],
      answer: 0,
      why: {
        en: 'Odoo does not move cards on its own, not even when the order is confirmed. Make it a habit to update the stage right after you send something.',
        ar: 'لا ينقل أودو البطاقات من تلقاء نفسه، ولا حتى عند تأكيد الطلب. فاجعلوا تحديث المرحلة عادة بعد كل إرسال.',
      },
    },
  ],
};
export default guide;
