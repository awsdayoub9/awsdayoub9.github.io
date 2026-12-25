import type { Guide } from './types';

const guide: Guide = {
  key: 'odoo-basics',
  app: 'app_contacts',
  roles: ['everyone'],
  story: {
    en: 'Your first day with Odoo. A school has a new phone number: find the school, correct the number and set a reminder to call back.',
    ar: 'يومكم الأول مع أودو. تغير رقم هاتف إحدى المدارس: ابحثوا عنها وصححوا الرقم وضعوا تذكيرا لمعاودة الاتصال بها.',
  },
  heads: {
    try: { en: 'Try it: find, correct and follow up', ar: 'جربوا بأنفسكم: البحث والتصحيح والمتابعة' },
    steps: { en: 'How to find your way in Odoo, step by step', ar: 'استخدام واجهة أودو خطوة بخطوة' },
  },
  flow: [
    { label: { en: 'The interface', ar: 'الواجهة' } },
    { label: { en: 'Opportunity', ar: 'الفرصة' }, guide: 'odoo-crm' },
    { label: { en: 'Sale', ar: 'البيع' }, guide: 'odoo-sales' },
    { label: { en: 'Purchase', ar: 'الشراء' }, guide: 'odoo-purchase' },
    { label: { en: 'Stock', ar: 'المخزون' }, guide: 'odoo-inventory' },
    { label: { en: 'Invoice', ar: 'الفاتورة' }, guide: 'odoo-invoicing' },
  ],
  steps: [
    {
      who: 'everyone',
      do: { en: 'Click the grid in the corner to see your apps', ar: 'اضغطوا مربع النقاط في الزاوية لعرض التطبيقات' },
      why: {
        en: 'Each department works in its own app, and your account decides which ones you see. If a colleague has an app that you do not, it is a matter of permissions and not a fault.',
        ar: 'لكل قسم تطبيقه، وحسابكم هو الذي يحدد ما يظهر لكم. فإن رأيتم عند زميل تطبيقا لا يظهر لديكم فالسبب هو الصلاحيات وليس عطلا.',
      },
      then: { en: 'The list of apps opens.', ar: 'تفتح قائمة التطبيقات.' },
    },
    {
      who: 'everyone',
      do: { en: 'Choose [[app_contacts]]', ar: 'اختاروا [[app_contacts]]' },
      why: {
        en: 'Every customer and vendor is kept here once, and the other apps read them from here. That is why one correct phone number helps everybody.',
        ar: 'كل عميل أو مورد محفوظ هنا مرة واحدة، ومن هنا تقرأ بياناته باقي التطبيقات. ولهذا ينفع الرقم الصحيح الجميع.',
      },
      then: { en: 'The contacts open as a list, one line for each.', ar: 'تفتح جهات الاتصال في قائمة، لكل جهة سطر.' },
    },
    {
      who: 'everyone',
      do: { en: 'Click the search box and type "Amal"', ar: 'اضغطوا مربع البحث واكتبوا "الأمل"' },
      why: {
        en: 'The same box sits above every list in Odoo. Learn it here and you can use it everywhere.',
        ar: 'المربع نفسه موجود فوق كل قائمة في أودو. تعلموه هنا وستستخدمونه في كل مكان.',
      },
      then: { en: 'Odoo asks where to look: in the name, the email or the phone number.', ar: 'يسأل أودو أين يبحث: في الاسم أم البريد أم رقم الهاتف.' },
    },
    {
      who: 'everyone',
      do: { en: 'Choose the first line, to search in the [[name]]', ar: 'اختاروا السطر الأول للبحث في [[name]]' },
      why: {
        en: 'Your choice stays in the box as a label. When a list looks empty, a forgotten label is usually the reason: click its × to see everything again.',
        ar: 'يبقى اختياركم في المربع على شكل وسم. وحين تبدو القائمة فارغة فالسبب غالبا وسم منسي: اضغطوا × عليه ليعود كل شيء.',
      },
      then: { en: 'Only the matching contacts are left.', ar: 'تبقى جهات الاتصال المطابقة فقط.' },
    },
    {
      who: 'everyone',
      do: { en: 'Click Al Amal School to open it', ar: 'اضغطوا مدرسة الأمل لفتح سجلها' },
      why: {
        en: 'A line in a list is only a summary. The full record is behind it, and the word above its name takes you back to the list.',
        ar: 'السطر في القائمة ملخص فقط والسجل الكامل خلفه، والكلمة التي فوق الاسم تعيدكم إلى القائمة.',
      },
      then: { en: 'The record opens with the contact details of the school.', ar: 'يفتح السجل وفيه بيانات المدرسة.' },
    },
    {
      who: 'everyone',
      do: { en: 'Click the [[phone]] number and type the new one', ar: 'اضغطوا [[phone]] واكتبوا الرقم الجديد' },
      why: {
        en: 'There is no Edit button to look for. Click what is wrong and correct it.',
        ar: 'لا تبحثوا عن زر للتعديل. اضغطوا ما تريدون تصحيحه واكتبوا مباشرة.',
      },
      then: { en: 'Two icons appear beside the name. The cloud saves and the × undoes.', ar: 'تظهر أيقونتان بجانب الاسم: السحابة للحفظ وعلامة × للتراجع.' },
    },
    {
      who: 'everyone',
      do: { en: 'Click the cloud to save', ar: 'اضغطوا أيقونة السحابة للحفظ' },
      why: {
        en: 'Odoo also saves when you leave the record. So if you changed something by mistake, click the × before you go anywhere else.',
        ar: 'يحفظ أودو أيضا عند مغادرة السجل. فإن غيرتم شيئا بالخطأ فاضغطوا × قبل الانتقال إلى أي مكان آخر.',
      },
      then: { en: 'The icons disappear and every colleague sees the new number. The history below keeps the old one.', ar: 'تختفي الأيقونتان ويرى كل زملائكم الرقم الجديد. ويبقى الرقم القديم محفوظا في تاريخ السجل أسفله.' },
    },
    {
      who: 'everyone',
      do: { en: 'Click [[activity]] to plan the call', ar: 'اضغطوا [[activity]] لجدولة المكالمة' },
      why: {
        en: 'A reminder on the record of the customer beats a note on your desk. The phone number and everything that was said before are right beside it.',
        ar: 'التذكير المحفوظ في سجل العميل أنفع من ورقة على المكتب، فبجانبه رقم الهاتف وكل ما قيل من قبل.',
      },
      then: { en: 'A window asks what you have to do and when.', ar: 'تظهر نافذة تسأل عن المطلوب وموعده.' },
    },
    {
      who: 'everyone',
      do: { en: 'Choose [[act_call]]', ar: 'اختاروا [[act_call]]' },
      why: {
        en: 'Put the name of a colleague in [[assigned_to]] and the reminder is theirs instead of yours.',
        ar: 'إن وضعتم اسم زميل في حقل [[assigned_to]] أصبح التذكير له لا لكم.',
      },
      then: { en: 'The summary now says that it is a call.', ar: 'أصبح الملخص يبين أن المطلوب مكالمة.' },
    },
    {
      who: 'everyone',
      do: { en: 'Click [[save]]', ar: 'اضغطوا [[save]]' },
      why: {
        en: 'On the day of the call, the reminder is waiting behind the clock at the top of the screen, whichever app you are in.',
        ar: 'في يوم المكالمة تجدون التذكير خلف أيقونة الساعة أعلى الشاشة، أيا كان التطبيق المفتوح.',
      },
      then: { en: 'The call is listed on the record under [[planned_activities]].', ar: 'تظهر المكالمة في السجل تحت [[planned_activities]].' },
    },
  ],
  quiz: [
    {
      q: { en: 'You open a list that is usually long, and it is nearly empty. What do you check first?', ar: 'فتحتم قائمة طويلة في العادة فوجدتموها شبه فارغة. ماذا تراجعون أولا؟' },
      options: [
        { en: 'Whether somebody deleted the records', ar: 'هل حذف أحد السجلات' },
        { en: 'Whether a label is still in the search box', ar: 'هل بقي وسم في مربع البحث' },
        { en: 'Whether the internet is down', ar: 'هل انقطع الإنترنت' },
      ],
      answer: 1,
      why: {
        en: 'Some lists open with a filter already set, and Odoo keeps yours until you remove it. Click the × on the label and the rest comes back.',
        ar: 'بعض القوائم تفتح وفيها فلتر جاهز، ويحتفظ أودو بفلتركم حتى تزيلوه. اضغطوا × على الوسم فيعود الباقي.',
      },
    },
    {
      q: { en: 'You want to write something about a customer that only your colleagues may read. Which button?', ar: 'تريدون كتابة شيء عن العميل لا يقرؤه إلا زملاؤكم. أي زر تختارون؟' },
      options: [{ en: '[[log_note]]', ar: '[[log_note]]' }, { en: '[[send_message]]', ar: '[[send_message]]' }, { en: '[[activity]]', ar: '[[activity]]' }],
      answer: 0,
      why: {
        en: '[[send_message]] goes by email to everyone who follows the record, and that can include the customer. [[log_note]] stays inside the company.',
        ar: 'زر [[send_message]] يرسل بريدا إلى كل من يتابع السجل، وقد يكون العميل بينهم. أما [[log_note]] فتبقى داخل الشركة.',
      },
    },
    {
      q: { en: 'You typed the new phone number into the wrong record and have not saved yet. What now?', ar: 'كتبتم الرقم الجديد في السجل الخاطئ ولم تحفظوا بعد. ما العمل؟' },
      options: [
        { en: 'Go back to the list', ar: 'العودة إلى القائمة' },
        { en: 'Open another app', ar: 'فتح تطبيق آخر' },
        { en: 'Click the × beside the cloud', ar: 'الضغط على × بجانب السحابة' },
      ],
      answer: 2,
      why: {
        en: 'The other two leave the record, and leaving it saves the mistake. The × puts the record back to its last saved state.',
        ar: 'الخياران الآخران يغادران السجل، والمغادرة تحفظ الخطأ. أما × فتعيد السجل إلى آخر حالة محفوظة.',
      },
    },
  ],
};
export default guide;
