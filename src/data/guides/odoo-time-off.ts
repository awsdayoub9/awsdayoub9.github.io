import type { Guide } from './types';

const guide: Guide = {
  key: 'odoo-time-off',
  app: 'app_time_off',
  roles: ['employee', 'manager', 'hr'],
  story: {
    en: 'After a busy month Sara would like three days off. HR grants her a balance, she sends a request and her manager approves it.',
    ar: 'بعد شهر من العمل المتواصل تريد سارة إجازة ثلاثة أيام. تمنحها الموارد البشرية رصيدا، فترسل طلبها، ثم يوافق عليه مديرها.',
  },
  heads: {
    try: { en: 'Try it: from balance to approved leave', ar: 'جربوا بأنفسكم: من الرصيد إلى الموافقة' },
    steps: { en: 'How time off works in Odoo, step by step', ar: 'دورة الإجازة في أودو خطوة بخطوة' },
  },
  flow: [
    { label: { en: 'Balance', ar: 'الرصيد' } },
    { label: { en: 'Request', ar: 'الطلب' } },
    { label: { en: 'Approval', ar: 'الموافقة' } },
    { label: { en: 'Days left', ar: 'الأيام المتبقية' } },
  ],
  steps: [
    {
      who: 'hr',
      do: { en: 'Click [[new]] in the list of [[to_allocations]]', ar: 'اضغطوا [[new]] في قائمة [[to_allocations]]' },
      why: {
        en: 'Nobody has a balance until somebody grants one. In Odoo that grant is called an allocation.',
        ar: 'لا يملك أحد رصيدا حتى يمنح له، ويسمى هذا المنح في أودو تخصيصا.',
      },
      then: { en: 'An empty allocation opens.', ar: 'يفتح تخصيص جديد فارغ.' },
    },
    {
      who: 'hr',
      do: { en: 'Choose the [[to_employee]]', ar: 'اختاروا [[to_employee]]' },
      why: {
        en: 'To grant days to a whole department, go back to the list and use [[to_group_allocation]] instead.',
        ar: 'لمنح الأيام لقسم كامل دفعة واحدة ارجعوا إلى القائمة واستخدموا [[to_group_allocation]].',
      },
      then: { en: 'The allocation is for Sara.', ar: 'أصبح التخصيص لسارة.' },
    },
    {
      who: 'hr',
      do: { en: 'Enter 21 days under [[to_allocation]]', ar: 'اكتبوا 21 يوما في حقل [[to_allocation]]' },
      why: {
        en: 'The number comes from the contract. [[to_accrual]] adds the days month by month instead of all at once.',
        ar: 'العدد يحدده العقد. أما خيار [[to_accrual]] فيضيف الأيام شهرا بعد شهر بدلا من منحها دفعة واحدة.',
      },
      then: { en: 'The form shows 21 days of paid leave.', ar: 'يظهر في النموذج 21 يوما من الإجازة المدفوعة.' },
    },
    {
      who: 'hr',
      do: { en: 'Click the cloud to save', ar: 'اضغطوا أيقونة السحابة للحفظ' },
      why: {
        en: 'The buttons that validate or refuse appear only after the first save. Many people look for them too early.',
        ar: 'لا يظهر زرا التصديق والرفض إلا بعد الحفظ لأول مرة، وكثيرون يبحثون عنهما قبل ذلك.',
      },
      then: { en: 'The buttons appear, and the status is [[to_to_approve]].', ar: 'يظهر الزران والحالة [[to_to_approve]].' },
    },
    {
      who: 'hr',
      do: { en: 'Click [[to_validate]]', ar: 'اضغطوا [[to_validate]]' },
      why: {
        en: 'One person can prepare the balances and another one validate them. Until this click the employee has nothing.',
        ar: 'يمكن أن يجهز الأرصدة شخص ويصدقها آخر. وقبل هذه الضغطة لا يملك الموظف شيئا.',
      },
      then: { en: 'The balance is granted. This is the screen of Sara, and it says 21 days.', ar: 'منح الرصيد. وهذه شاشة سارة ويظهر فيها 21 يوما.' },
    },
    {
      who: 'employee',
      do: { en: 'Sara wants three days off: click [[new]]', ar: 'تريد سارة ثلاثة أيام: اضغطوا [[new]]' },
      why: {
        en: 'Ask here and not in a chat message. The request carries the dates and the type, and nobody has to copy them anywhere.',
        ar: 'اطلبوا الإجازة من هنا لا برسالة على الهاتف. فالطلب يحمل التواريخ والنوع، ولا يضطر أحد إلى نقلها.',
      },
      then: { en: 'A window opens for the request.', ar: 'تفتح نافذة الطلب.' },
    },
    {
      who: 'employee',
      do: { en: 'Choose the [[to_dates]]', ar: 'اختاروا [[to_dates]]' },
      why: {
        en: 'Odoo counts working days. Weekends and public holidays inside the period do not touch the balance.',
        ar: 'يحسب أودو أيام العمل فقط. فلا تمس الرصيد عطلة نهاية الأسبوع ولا الإجازات الرسمية الواقعة ضمن الفترة.',
      },
      then: { en: '11 to 13 January makes three days.', ar: 'من 11 إلى 13 يناير ثلاثة أيام.' },
    },
    {
      who: 'employee',
      do: { en: 'Click [[to_submit]]', ar: 'اضغطوا [[to_submit]]' },
      why: {
        en: 'As long as the manager has not approved, the employee can still change the dates.',
        ar: 'ما دام المدير لم يوافق بعد يستطيع الموظف تعديل التواريخ.',
      },
      then: { en: 'Omar, her manager, finds the request in his list.', ar: 'يجد مديرها عمر الطلب في قائمته.' },
    },
    {
      who: 'manager',
      do: { en: 'Check the balance, then click [[to_approve]]', ar: 'راجعوا الرصيد ثم اضغطوا [[to_approve]]' },
      why: {
        en: 'Look at the [[to_overview]] first. It shows who else is away on the same days.',
        ar: 'انظروا أولا إلى [[to_overview]]، ففيها من يغيب أيضا في الأيام نفسها.',
      },
      then: { en: 'The request is [[to_approved]], and Sara has 18 days left.', ar: 'أصبحت حالة الطلب [[to_approved]] وبقي لسارة 18 يوما.' },
    },
  ],
  quiz: [
    {
      q: { en: 'An employee asks for paid leave and Odoo says that there is no balance. What is missing?', ar: 'طلب موظف إجازة مدفوعة فأجاب أودو بأنه لا رصيد له. ما الذي ينقص؟' },
      options: [
        { en: 'The approval of the manager', ar: 'موافقة المدير' },
        { en: 'A validated allocation', ar: 'تخصيص مصدق' },
        { en: 'An employment contract', ar: 'عقد عمل' },
      ],
      answer: 1,
      why: {
        en: 'Check that the allocation was validated, and that its [[to_validity]] covers the dates of the request.',
        ar: 'تأكدوا أن التخصيص قد صدق، وأن [[to_validity]] تشمل تواريخ الطلب.',
      },
    },
    {
      q: { en: 'Someone asks for five working days, and one of them is a public holiday. How many days are deducted?', ar: 'طلب موظف خمسة أيام عمل ومن بينها إجازة رسمية. كم يوما يخصم؟' },
      options: [
        { en: 'Four, if the holiday is entered under [[to_public]]', ar: 'أربعة، إن كانت العطلة مسجلة في [[to_public]]' },
        { en: 'Always five', ar: 'خمسة دائما' },
        { en: 'None, the holiday cancels the request', ar: 'لا شيء، فالعطلة تلغي الطلب' },
      ],
      answer: 0,
      why: {
        en: 'Odoo knows only the holidays that you give it. Enter the list of the year in January, and correct the Eid dates once they are announced.',
        ar: 'لا يعرف أودو إلا العطل التي تسجلونها. أدخلوا قائمة السنة في يناير، وصححوا تواريخ العيد بعد إعلانها.',
      },
    },
    {
      q: { en: 'The balance of Sara went down as soon as she sent the request, before Omar approved it. Is that an error?', ar: 'نقص رصيد سارة فور إرسال الطلب وقبل موافقة عمر. هل هذا خطأ؟' },
      options: [
        { en: 'Yes, it should change on approval', ar: 'نعم، فالمفروض أن يتغير عند الموافقة' },
        { en: 'Yes, the allocation has expired', ar: 'نعم، فقد انتهت صلاحية التخصيص' },
        { en: 'No, requested days are set aside at once', ar: 'لا، فالأيام المطلوبة تحجز فورا' },
      ],
      answer: 2,
      why: {
        en: 'Otherwise she could ask for the same days twice. If Omar refuses, the days come back.',
        ar: 'لولا ذلك لأمكنها طلب الأيام نفسها مرتين. وإن رفض عمر الطلب عادت الأيام إلى رصيدها.',
      },
    },
  ],
};
export default guide;
