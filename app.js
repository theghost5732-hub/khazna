import * as C from './core.js';

const KEY = 'khazna.v1';
const $ = (id) => document.getElementById(id);

/* ---------------- strings ---------------- */

const STR = {
  ar: {
    'app.title': 'خزنة — مدير مالك',
    'wordmark': 'خزنة',
    'nav.home': 'الرئيسية',
    'nav.log': 'السجل',
    'nav.periods': 'الأرقام',
    'nav.budget': 'الميزانية',
    'hero.remaining': 'فاضل لك النهاردة',
    'hero.spent': 'صرفت النهاردة',
    'hero.over': 'زيادة عن ميزانية النهاردة',
    'hero.setBudget': 'حدّد الميزانية',
    'hero.budgetPill': 'ميزانية',
    'safe.label': 'آمن للصرف النهاردة',
    'safe.days': 'فاضل {n} يوم في الشهر',
    'streak.days': '{n} يوم متتالي',
    'mini.out': 'صرف',
    'mini.in': 'دخل',
    'mini.net': 'صافي',
    'cur': 'ج.م',
    'type.out': 'مصروف',
    'type.transfer': 'تحويل',
    'sheet.cat': 'الفئة',
    'cat.none': 'بدون فئة',
    'top.cat': 'أكبر الفئات',
    'accounts.title': 'الحسابات',
    'accounts.transfer': 'تحويل بين الحسابات',
    'accounts.add': 'إضافة',
    'accounts.newPh': 'اسم الحساب الجديد',
    'accounts.total': 'الإجمالي',
    'accounts.balance': 'الرصيد',
    'xfer.title': 'تحويل بين الحسابات',
    'xfer.from': 'من',
    'xfer.to': 'إلى',
    'xfer.same': 'اختار حسابين مختلفين',
    'xfer.needTwo': 'محتاج حسابين عشان تحوّل بينهم',
    'toast.acctAdded': 'اتضاف حساب',
    'toast.xfer': 'اتسجل التحويل',
    'type.in': 'دخل',
    'type.save': 'سجّل',
    'composer.ph': '٢٠ طعمية',
    'composer.hint': 'اكتب المبلغ والاسم مع بعض، زي: <b>٢٠ طعمية</b>',
    'composer.need': 'محتاج المبلغ الأول، زي <b>٢٠ طعمية</b>',
    'section.today': 'النهاردة',
    'section.log': 'السجل',
    'section.periods': 'الأرقام',
    'section.budget': 'الميزانية',
    'count.unit': 'حركة',
    'empty.today': 'لسه مفيش حاجة مسجّلة النهاردة.',
    'empty.todaySub': 'أول مبلغ تكتبه فوق هيبدأ يحسب لك يومك.',
    'empty.search': 'مفيش نتايج.',
    'empty.searchSub': 'جرّب كلمة تانية.',
    'log.search': 'دوّر على اسم أو مبلغ',
    'period.day': 'النهاردة',
    'period.week': 'الأسبوع',
    'period.month': 'الشهر',
    'stat.out': 'صرف',
    'stat.in': 'دخل',
    'stat.net': 'صافي',
    'stat.left': 'فاضل من الميزانية',
    'stat.budget': 'ميزانية الفترة',
    'stat.notSet': 'لسه محددة',
    'stat.none': 'مش محددة',
    'stat.over': 'زيادة عن السقف',
    'chart.day': 'آخر ٧ أيام',
    'chart.week': 'آخر ٦ أسابيع',
    'chart.month': 'آخر ٦ شهور',
    'chart.note': 'صرف',
    'top.title': 'أكبر البنود',
    'top.unit': 'بنود',
    'budget.lede': 'حدّد سقف الصرف لكل فترة. لو سيبتها صفر، الفترة دي مش هتتحسبلها ميزانية.',
    'budget.note': 'الأسبوع عندك بيبدأ السبت.',
    'budget.pace': 'إيقاع الشهر',
    'pace.spent': 'صرفت الشهر ده',
    'pace.avg': 'المعدل اليومي',
    'pace.projected': 'متوقع لآخر الشهر',
    'pace.day': 'اليوم',
    'settings.look': 'الشكل',
    'settings.lang': 'اللغة',
    'settings.digits': 'الأرقام',
    'data.title': 'بياناتك',
    'data.note': 'كل حاجة متخزنة على تليفونك. مفيش حساب، مفيش سيرفر، مفيش نت.',
    'data.export': 'صدّر نسخة',
    'data.import': 'استورد نسخة',
    'data.reset': 'امسح كل البيانات',
    'data.resetArmed': 'متأكد؟ كل البيانات هتتمسح',
    'install.title': 'على الشاشة الرئيسية',
    'install.text': 'من سفاري: زرار المشاركة ← «إضافة إلى الشاشة الرئيسية». بعدها هتفتح زي أي أبلكيشن، من غير نت.',
    'footer': 'خزنة · نسخة ١٫٠ · بياناتك على جهازك بس',
    'sheet.title': 'تعديل الحركة',
    'sheet.amount': 'المبلغ',
    'sheet.label': 'الاسم',
    'sheet.date': 'التاريخ',
    'sheet.save': 'حفظ',
    'sheet.delete': 'حذف',
    'sheet.deleteArmed': 'متأكد؟ اضغط تاني',
    'day.today': 'النهاردة',
    'day.yesterday': 'امبارح',
    'toast.undo': 'تراجع',
    'toast.saved': 'اتسجلت',
    'toast.deleted': 'اتمسحت',
    'toast.edited': 'اتحفظ التعديل',
    'toast.exported': 'نزلت نسخة من بياناتك',
    'toast.imported': 'اتستوردت',
    'toast.badFile': 'الملف ده مش نسخة خزنة',
    'toast.importWhy': 'الاستيراد وقف: {why}. بياناتك الحالية زي ما هي.',
    'why.not-json': 'الملف مش JSON صالح',
    'why.not-object': 'الملف مش نسخة خزنة',
    'why.no-entries': 'مفيش حركات في الملف',
    'why.bad-accounts': 'بيانات الحسابات في الملف مش مظبوطة',
    'why.newer-version': 'الملف من نسخة أحدث من التطبيق',
    'why.not-khazna': 'الملف مش نسخة خزنة',
    'why.all-entries-invalid': 'كل الحركات في الملف غير صالحة',
    'toast.importedDropped': 'اتجاهلت {n} حركة غير صالحة',
    'storage.label': 'التخزين على الجهاز',
    'storage.persisted': 'محمي من المسح التلقائي',
    'storage.best-effort': 'مش مضمون — صدّر نسخة احتياطية',
    'storage.unknown': 'مش معروف',
    'toast.erased': 'اتمسحت كل البيانات',
    'toast.saveFail': 'مش قادر أحفظ على الجهاز',
    'sheet.split': 'تقسيم على أكتر من فئة',
    'sheet.splitOn': 'قسّم',
    'sheet.splitOff': 'إلغاء التقسيم',
    'sheet.addPart': 'أضف جزء',
    'sheet.remainder': 'الباقي {x}',
    'sheet.splitBlocked': 'الأجزاء لازم تساوي المبلغ بالظبط',
    'sheet.tags': 'وسوم',
    'sheet.newTag': 'وسم جديد',
    'sheet.addTag': 'ضيف',
    'sheet.tagLimit': 'مش أكتر من {n} وسوم للحركة',
    'tag.all': 'الكل',
    'row.split': 'مقسّمة',
    'toast.tagAdded': 'اتضاف الوسم',
    'due.title': 'جاي عليك',
    'due.note': 'خلال {n} يوم',
    'due.today': 'النهاردة',
    'due.tomorrow': 'بكرة',
    'due.inDays': 'بعد {n} يوم',
    'due.late': 'متأخر {n} يوم',
    'due.post': 'سجّل',
    'due.skip': 'تخطّى',
    'due.posted': 'اتسجلت',
    'due.skipped': 'اتخطّت',
    'rules.title': 'الالتزامات المتكررة',
    'rules.empty': 'ضيف إيجار أو نت أو اشتراك، وهتلاقيه فوق قبل معاده.',
    'rules.namePh': 'الاسم (إيجار، نت…)',
    'rules.amountPh': 'المبلغ',
    'rules.add': 'أضف',
    'rules.added': 'اتضاف الالتزام',
    'rules.deleted': 'اتمسح الالتزام',
    'rules.next': 'بعد كده {d}',
    'rules.note': '{x} في الشهر',
    'rules.needName': 'اكتب اسم الالتزام',
    'rules.needAmount': 'اكتب المبلغ',
    'every.day': 'كل يوم',
    'every.week': 'كل أسبوع',
    'every.month': 'كل شهر',
    'recon.title': 'تسوية الحساب',
    'recon.lede': 'علّم الحركات اللي ظهرت في كشف البنك، واكتب رصيد الكشف. لو الفرق صفر، الحساب متطابق.',
    'recon.statementPh': 'رصيد الكشف',
    'recon.save': 'أقفل التسوية',
    'recon.cleared': 'المتوقع في البنك',
    'recon.gap': 'الفرق {x}',
    'recon.match': 'متطابق',
    'recon.open': 'فاضل {n} حركة',
    'recon.empty': 'مفيش حركات مفتوحة على الحساب ده.',
    'recon.saved': 'اتقفلت التسوية',
    'recon.needStatement': 'اكتب رصيد الكشف الأول',
    'data.csv': 'صدّر CSV',
    'toast.csv': 'نزل ملف CSV',
    'goals.title': 'أهداف الادخار',
    'goals.empty': 'حدّد هدف زي لابتوب أو مصيف، وحوّل له كل شهر. الفلوس بتتحول من حسابك للهدف، مش بتتصرف.',
    'goals.add': 'أضف هدف',
    'goals.namePh': 'اسم الهدف',
    'goals.targetPh': 'المبلغ المطلوب',
    'goals.left': 'فاضل {x}',
    'goals.done': 'الهدف اكتمل',
    'goals.put': 'حوّل له',
    'goals.needName': 'اكتب اسم الهدف',
    'goals.needTarget': 'اكتب المبلغ المطلوب',
    'goals.added': 'اتضاف الهدف',
    'goals.deleted': 'اتمسح الهدف',
    'goals.hasMoney': 'فيه فلوس في الهدف، حوّلها الأول',
    'goals.note': 'الهدف حساب مستقل، والتحويل له مش مصروف.',
    'cb.title': 'ميزانية الفئات',
    'cb.lede': 'حدّد سقف شهري لكل فئة. اللي يفضل منها بيروح للشهر اللي بعده لو الترحيل شغال.',
    'cb.cat': 'الفئة',
    'cb.amount': 'السقف الشهري',
    'cb.add': 'أضف',
    'cb.roll': 'رحّل الفايض',
    'cb.carry': 'مرحّل {x}',
    'cb.left': 'فاضل {x}',
    'cb.over': 'زيادة {x}',
    'cb.spent': '{x} من {y}',
    'cb.added': 'اتضافت ميزانية الفئة',
    'cb.needAmount': 'اكتب السقف الشهري',
    'cb.empty': 'لسه مفيش ميزانية فئات. ابدأ بفئة واحدة.',
    'cb.allUsed': 'كل الفئات ليها ميزانية',
    'imp.title': 'استيراد كشف حساب',
    'imp.lede': 'نزّل كشف الحساب CSV من البنك واختار الملف هنا. الملف بيتقرا على تليفونك، مش بيترفع لأي حتة.',
    'imp.pick': 'اختار ملف CSV',
    'imp.date': 'التاريخ',
    'imp.amount': 'المبلغ',
    'imp.debit': 'مدين (مصروف)',
    'imp.credit': 'دائن (دخل)',
    'imp.label': 'البيان',
    'imp.none': 'مش موجود',
    'imp.account': 'الحساب',
    'imp.invert': 'اعكس الإشارة (الموجب يبقى مصروف)',
    'imp.header': 'أول سطر عناوين',
    'imp.summary': '{n} حركة جاهزة · {d} مكررة · {s} متجاهلة',
    'imp.go': 'استورد {n}',
    'imp.done': 'استوردت {n} حركة',
    'imp.empty': 'مفيش حركات صالحة في الملف',
    'imp.badFile': 'مش قادر أقرا الملف',
    'imp.needDate': 'اختار عمود التاريخ',
    'imp.needAmount': 'اختار عمود المبلغ',
    'imp.fileNote': 'الملف: {name}',
    'lock.title': 'قفل PIN',
    'lock.lede': 'قفل بيفتح برقم سري من ٤ لـ ٦ أرقام. القفل على الشاشة بس، ومتحفظ على الجهاز ده لوحده.',
    'lock.on': 'القفل شغال',
    'lock.off': 'القفل مقفول',
    'lock.enable': 'شغّل القفل',
    'lock.change': 'غيّر الرقم',
    'lock.disable': 'الغِ القفل',
    'lock.pinPh': 'الرقم السري',
    'lock.pin2Ph': 'تأكيد الرقم',
    'lock.save': 'حفظ',
    'lock.weak': 'الرقم لازم ٤ لـ ٦ أرقام، ومش أرقام متكررة',
    'lock.mismatch': 'الرقمين مش زي بعض',
    'lock.saved': 'اتشغّل القفل',
    'lock.removed': 'اتلغى القفل',
    'lock.enter': 'اكتب الرقم السري',
    'lock.wrong': 'الرقم غلط',
    'lock.wait': 'استنى {n} ثانية',
    'lock.forgot': 'نسيت الرقم؟',
    'lock.confirmOff': 'اكتب الرقم عشان تلغي القفل',
    'lock.recoverNote': 'الرقم مش متخزن عند حد. لو نسيته: استرجع نسخة احتياطية صدّرتها قبل كده، أو امسح البيانات وابدأ من جديد.',
    'lock.restore': 'استرجع نسخة',
    'lock.erase': 'امسح البيانات',
    'lock.eraseArmed': 'متأكد؟ البيانات هتتمسح',
    'lock.backupFirst': 'خد نسخة احتياطية من تبويب الميزانية الأول.',
    'lock.autoNote': 'بيقفل لوحده بعد ٥ دقايق في الخلفية.',
    'unit.entry': 'حركة',
  },
  en: {
    'app.title': 'Khazna — Your money, privately',
    'wordmark': 'KHAZNA',
    'nav.home': 'Home',
    'nav.log': 'History',
    'nav.periods': 'Numbers',
    'nav.budget': 'Budget',
    'hero.remaining': 'Left today',
    'hero.spent': 'Spent today',
    'hero.over': 'Over today’s budget',
    'hero.setBudget': 'Set a budget',
    'hero.budgetPill': 'Budget',
    'safe.label': 'Safe to spend today',
    'safe.days': '{n} days left this month',
    'streak.days': '{n} day streak',
    'mini.out': 'Out',
    'mini.in': 'In',
    'mini.net': 'Net',
    'cur': 'EGP',
    'type.out': 'Expense',
    'type.transfer': 'Transfer',
    'sheet.cat': 'Category',
    'cat.none': 'Uncategorised',
    'top.cat': 'Top categories',
    'accounts.title': 'Accounts',
    'accounts.transfer': 'Move between accounts',
    'accounts.add': 'Add',
    'accounts.newPh': 'New account name',
    'accounts.total': 'Total',
    'accounts.balance': 'Balance',
    'xfer.title': 'Move between accounts',
    'xfer.from': 'From',
    'xfer.to': 'To',
    'xfer.same': 'Pick two different accounts',
    'xfer.needTwo': 'You need two accounts to move money between',
    'toast.acctAdded': 'Account added',
    'toast.xfer': 'Transfer saved',
    'type.in': 'Income',
    'type.save': 'Add',
    'composer.ph': '20 falafel',
    'composer.hint': 'Type the amount and the name together, like <b>20 falafel</b>',
    'composer.need': 'I need the amount first, like <b>20 falafel</b>',
    'section.today': 'Today',
    'section.log': 'History',
    'section.periods': 'Numbers',
    'section.budget': 'Budget',
    'count.unit': 'entries',
    'empty.today': 'Nothing logged today yet.',
    'empty.todaySub': 'The first amount you add starts counting your day.',
    'empty.search': 'No matches.',
    'empty.searchSub': 'Try another word.',
    'log.search': 'Search a name or an amount',
    'period.day': 'Today',
    'period.week': 'Week',
    'period.month': 'Month',
    'stat.out': 'Spent',
    'stat.in': 'Income',
    'stat.net': 'Net',
    'stat.left': 'Budget left',
    'stat.budget': 'Period budget',
    'stat.notSet': 'not set',
    'stat.none': 'Not set',
    'stat.over': 'over the ceiling',
    'chart.day': 'Last 7 days',
    'chart.week': 'Last 6 weeks',
    'chart.month': 'Last 6 months',
    'chart.note': 'spend',
    'top.title': 'Biggest items',
    'top.unit': 'items',
    'budget.lede': 'Set a ceiling for each period. Leave it at zero and that period is not tracked.',
    'budget.note': 'Your week starts on Saturday.',
    'budget.pace': 'Month pace',
    'pace.spent': 'Spent this month',
    'pace.avg': 'Daily average',
    'pace.projected': 'Projected for the month',
    'pace.day': 'Day',
    'settings.look': 'Appearance',
    'settings.lang': 'Language',
    'settings.digits': 'Numerals',
    'data.title': 'Your data',
    'data.note': 'Everything is stored on your phone. No account, no server, no network.',
    'data.export': 'Export a copy',
    'data.import': 'Import a copy',
    'data.reset': 'Erase all data',
    'data.resetArmed': 'Sure? everything will be erased',
    'install.title': 'On the home screen',
    'install.text': 'In Safari: the share button, then “Add to Home Screen”. It then opens like an app, with no network.',
    'footer': 'Khazna · v1.0 · your data stays on your phone',
    'sheet.title': 'Edit entry',
    'sheet.amount': 'Amount',
    'sheet.label': 'Name',
    'sheet.date': 'Date',
    'sheet.save': 'Save',
    'sheet.delete': 'Delete',
    'sheet.deleteArmed': 'Sure? tap again',
    'day.today': 'Today',
    'day.yesterday': 'Yesterday',
    'toast.undo': 'Undo',
    'toast.saved': 'Saved',
    'toast.deleted': 'Deleted',
    'toast.edited': 'Change saved',
    'toast.exported': 'A copy of your data was downloaded',
    'toast.imported': 'Imported',
    'toast.badFile': 'That file is not a Khazna backup',
    'toast.importWhy': 'Import stopped: {why}. Your current data is untouched.',
    'why.not-json': 'the file is not valid JSON',
    'why.not-object': 'the file is not a Khazna backup',
    'why.no-entries': 'the file has no entries',
    'why.bad-accounts': 'the accounts in the file are malformed',
    'why.newer-version': 'the file comes from a newer version of the app',
    'why.not-khazna': 'the file is not a Khazna backup',
    'why.all-entries-invalid': 'every entry in the file is invalid',
    'toast.importedDropped': 'skipped {n} invalid entries',
    'storage.label': 'On-device storage',
    'storage.persisted': 'protected from automatic cleanup',
    'storage.best-effort': 'not guaranteed — keep an export',
    'storage.unknown': 'unknown',
    'toast.erased': 'All data erased',
    'toast.saveFail': 'Could not save on this device',
    'sheet.split': 'Split across categories',
    'sheet.splitOn': 'Split',
    'sheet.splitOff': 'Remove split',
    'sheet.addPart': 'Add part',
    'sheet.remainder': '{x} left to place',
    'sheet.splitBlocked': 'Parts must add up to the total exactly',
    'sheet.tags': 'Tags',
    'sheet.newTag': 'New tag',
    'sheet.addTag': 'Add',
    'sheet.tagLimit': 'Up to {n} tags per entry',
    'tag.all': 'All',
    'row.split': 'split',
    'toast.tagAdded': 'Tag added',
    'due.title': 'Coming up',
    'due.note': 'next {n} days',
    'due.today': 'today',
    'due.tomorrow': 'tomorrow',
    'due.inDays': 'in {n} days',
    'due.late': '{n} days late',
    'due.post': 'Log it',
    'due.skip': 'Skip',
    'due.posted': 'Logged',
    'due.skipped': 'Skipped',
    'rules.title': 'Recurring',
    'rules.empty': 'Add rent, internet or a subscription and it shows up above before it is due.',
    'rules.namePh': 'Name (rent, internet…)',
    'rules.amountPh': 'Amount',
    'rules.add': 'Add',
    'rules.added': 'Recurring added',
    'rules.deleted': 'Recurring removed',
    'rules.next': 'next {d}',
    'rules.note': '{x} a month',
    'rules.needName': 'Give it a name',
    'rules.needAmount': 'Enter the amount',
    'every.day': 'every day',
    'every.week': 'every week',
    'every.month': 'every month',
    'recon.title': 'Reconcile',
    'recon.lede': 'Tick what the bank statement shows, then enter the statement balance. Zero difference means it matches.',
    'recon.statementPh': 'Statement balance',
    'recon.save': 'Close reconciliation',
    'recon.cleared': 'Bank should show',
    'recon.gap': '{x} difference',
    'recon.match': 'matches',
    'recon.open': '{n} still open',
    'recon.empty': 'Nothing open on this account.',
    'recon.saved': 'Reconciliation closed',
    'recon.needStatement': 'Enter the statement balance first',
    'data.csv': 'Export CSV',
    'toast.csv': 'CSV downloaded',
    'goals.title': 'Savings goals',
    'goals.empty': 'Set a goal like a laptop or a trip and move money to it. Money moves from an account into the goal, it is not spent.',
    'goals.add': 'Add a goal',
    'goals.namePh': 'Goal name',
    'goals.targetPh': 'Target amount',
    'goals.left': '{x} to go',
    'goals.done': 'Goal reached',
    'goals.put': 'Move money in',
    'goals.needName': 'Give the goal a name',
    'goals.needTarget': 'Enter the target amount',
    'goals.added': 'Goal added',
    'goals.deleted': 'Goal removed',
    'goals.hasMoney': 'This goal still holds money, move it out first',
    'goals.note': 'A goal is its own account, so moving money into it is never an expense.',
    'cb.title': 'Category budgets',
    'cb.lede': 'Set a monthly ceiling per category. What is left carries into next month when rollover is on.',
    'cb.cat': 'Category',
    'cb.amount': 'Monthly ceiling',
    'cb.add': 'Add',
    'cb.roll': 'Roll over',
    'cb.carry': 'carried {x}',
    'cb.left': '{x} left',
    'cb.over': '{x} over',
    'cb.spent': '{x} of {y}',
    'cb.added': 'Category budget added',
    'cb.needAmount': 'Enter the monthly ceiling',
    'cb.empty': 'No category budgets yet. Start with one category.',
    'cb.allUsed': 'Every category has a budget',
    'imp.title': 'Import a statement',
    'imp.lede': 'Download the CSV statement from your bank and pick the file here. It is read on your phone, nothing is uploaded.',
    'imp.pick': 'Choose a CSV file',
    'imp.date': 'Date',
    'imp.amount': 'Amount',
    'imp.debit': 'Debit (out)',
    'imp.credit': 'Credit (in)',
    'imp.label': 'Description',
    'imp.none': 'Not present',
    'imp.account': 'Account',
    'imp.invert': 'Flip the sign (positive means money out)',
    'imp.header': 'First row is a header',
    'imp.summary': '{n} ready · {d} duplicates · {s} skipped',
    'imp.go': 'Import {n}',
    'imp.done': 'Imported {n} entries',
    'imp.empty': 'No usable rows in that file',
    'imp.badFile': 'Could not read that file',
    'imp.needDate': 'Pick the date column',
    'imp.needAmount': 'Pick the amount column',
    'imp.fileNote': 'File: {name}',
    'lock.title': 'PIN lock',
    'lock.lede': 'A 4 to 6 digit PIN. It locks the screen only, and it is stored on this device alone.',
    'lock.on': 'Lock is on',
    'lock.off': 'Lock is off',
    'lock.enable': 'Turn the lock on',
    'lock.change': 'Change the PIN',
    'lock.disable': 'Turn the lock off',
    'lock.pinPh': 'PIN',
    'lock.pin2Ph': 'Confirm the PIN',
    'lock.save': 'Save',
    'lock.weak': 'Use 4 to 6 digits, not the same digit repeated',
    'lock.mismatch': 'The two PINs differ',
    'lock.saved': 'Lock is on',
    'lock.removed': 'Lock is off',
    'lock.enter': 'Enter your PIN',
    'lock.wrong': 'Wrong PIN',
    'lock.wait': 'Wait {n}s',
    'lock.forgot': 'Forgot the PIN?',
    'lock.confirmOff': 'Enter the PIN to turn the lock off',
    'lock.recoverNote': 'Nobody stores that PIN. If you forget it: restore a backup you exported earlier, or erase the data and start again.',
    'lock.restore': 'Restore a backup',
    'lock.erase': 'Erase the data',
    'lock.eraseArmed': 'Sure? the data will be erased',
    'lock.backupFirst': 'Export a backup from the Budget tab first.',
    'lock.autoNote': 'It locks again after 5 minutes in the background.',
    'unit.entry': 'entries',
  },
};

let state = loadState();
let lang = state.prefs.lang === 'en' ? 'en' : 'ar';
let view = 'home';
let period = 'day';
let entryType = 'out';
let editingId = null;
let editingType = 'out';
let editingParts = null;
let editingTags = [];
let tagFilter = '';
let toastTimer = 0;

const t = (key) => (STR[lang][key] != null ? STR[lang][key] : STR.ar[key] || key);

/* ---------------- storage ---------------- */

function loadState() {
  try {
    const raw = localStorage.getItem(KEY);
    return C.sanitizeState(raw ? JSON.parse(raw) : null);
  } catch (err) {
    return C.defaultState();
  }
}

function persist() {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch (err) {
    toast(t('toast.saveFail'));
  }
}

/* ---------------- helpers ---------------- */

const digits = () => (lang === 'en' ? 'latin' : (state.prefs && state.prefs.digits) || 'ar');
const fmt = (n) => C.formatMoney(n, digits());
const fmtM = (minor) => C.formatMinor(minor, digits());
const cur = () => t('cur');
const money = (minor) => `${fmtM(minor)} ${cur()}`;
const sep = () => (lang === 'en' ? ' · ' : '، ');
const pctText = (n) => (lang === 'en' ? `${fmt(Math.round(n))}%` : `${C.formatMoney(Math.round(n), digits())}٪`);

function esc(str) {
  return String(str == null ? '' : str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function setSeg(el, index) {
  if (!el) return;
  el.dataset.index = String(index);
  el.querySelectorAll('.seg-btn').forEach((b, i) => {
    b.classList.toggle('is-on', i === index);
    b.setAttribute('aria-selected', i === index ? 'true' : 'false');
  });
}

function animateValue(el, to) {
  const from = Number(el.dataset.v || 0);
  el.dataset.v = String(to);
  if (from === to) {
    el.textContent = fmtM(to);
    return;
  }
  const start = performance.now();
  const dur = 520;
  const tick = (now) => {
    const p = Math.min(1, (now - start) / dur);
    const e = 1 - Math.pow(1 - p, 3);
    el.textContent = fmtM(Math.round(from + (to - from) * e));
    if (p < 1) requestAnimationFrame(tick);
    else el.textContent = fmtM(to);
  };
  requestAnimationFrame(tick);
}

function toast(text, actionLabel, actionFn) {
  const el = $('toast');
  $('toastText').textContent = text;
  const btn = $('toastAction');
  if (actionLabel && actionFn) {
    btn.hidden = false;
    btn.textContent = actionLabel;
    btn.onclick = () => {
      actionFn();
      hideToast();
    };
  } else {
    btn.hidden = true;
    btn.onclick = null;
  }
  el.classList.add('is-on');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(hideToast, 4600);
}

function hideToast() {
  $('toast').classList.remove('is-on');
}

function dayTitle(key) {
  const todayKey = C.dayKey(Date.now());
  const yKey = C.dayKey(Date.now() - 86400000);
  if (key === todayKey) return t('day.today');
  if (key === yKey) return t('day.yesterday');
  const [y, m, d] = key.split('-').map(Number);
  const date = new Date(y, m - 1, d);
  if (lang === 'en') return `${C.WEEKDAYS_EN[date.getDay()]} ${d} ${C.MONTHS_EN[m - 1]}`;
  return `${C.WEEKDAYS[date.getDay()]} ${C.formatMoney(d, 'ar')} ${C.MONTHS[m - 1]}`;
}

function applyLang() {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'en' ? 'ltr' : 'rtl';
  document.title = t('app.title');
  const wm = $('wordmark');
  wm.textContent = t('wordmark');
  wm.classList.toggle('is-en', lang === 'en');
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    el.textContent = t(el.dataset.i18n);
  });
  document.querySelectorAll('[data-i18n-ph]').forEach((el) => {
    el.placeholder = t(el.dataset.i18nPh);
  });
  $('smartInput').placeholder = t('composer.ph');
  $('digitsRow').hidden = lang === 'en';
  setSeg($('langSeg'), lang === 'en' ? 1 : 0);
  setSeg($('digitsSeg'), (state.prefs.digits || 'ar') === 'latin' ? 1 : 0);
  renderLockPad();
}

/* ---------------- render ---------------- */

function renderAll() {
  renderHeader();
  renderHero();
  renderAccounts();
  renderCategories();
  renderToday();
  renderChips();
  renderDue();
  renderRules();
  renderRecon();
  renderTagFilter();
  renderLog();
  renderPeriods();
  renderBudget();
  renderGoals();
  renderCatBudgets();
  renderLockCard();
  renderInstall();
}

function renderHeader() {
  const loc = lang === 'en' ? 'en-GB' : digits() === 'latin' ? 'ar-EG-u-nu-latn' : 'ar-EG';
  try {
    $('todayLabel').textContent = new Intl.DateTimeFormat(loc, { weekday: 'long', day: 'numeric', month: 'long' }).format(new Date());
  } catch (err) {
    $('todayLabel').textContent = '';
  }
}

function renderHero() {
  const now = new Date();
  const today = C.summarize(state.entries, C.rangeFor('day', now));
  const budget = state.budgets.day || 0;
  const st = C.budgetState(today.out, budget);
  const eyebrow = document.querySelector('.eyebrow');
  const ringWrap = document.querySelector('.ring-wrap');
  const budgetBtn = $('heroBudgetBtn');

  if (budget) {
    eyebrow.textContent = st.over ? t('hero.over') : t('hero.remaining');
    budgetBtn.textContent = lang === 'en' ? `of ${money(budget)}` : `من ${money(budget)}`;
    animateValue($('heroRemaining'), st.over ? st.over : Math.max(0, st.remaining));
    const pct = st.pct;
    $('ringArc').style.strokeDashoffset = String(314.159 * (1 - pct / 100));
    $('ringPct').textContent = pctText(pct);
    $('heroRemaining').classList.toggle('is-over', !!st.over);
  } else {
    eyebrow.textContent = t('hero.spent');
    budgetBtn.textContent = t('hero.setBudget');
    $('ringArc').style.strokeDashoffset = '314.159';
    $('ringPct').textContent = pctText(0);
    animateValue($('heroRemaining'), today.out);
    $('heroRemaining').classList.remove('is-over');
  }
  const ringSvg = document.querySelector('.ring');
  if (ringSvg) {
    if (budget) ringSvg.removeAttribute('hidden');
    else ringSvg.setAttribute('hidden', '');
  }
  const cta = $('ringCta');
  if (cta) {
    if (budget) cta.setAttribute('hidden', '');
    else cta.removeAttribute('hidden');
  }
  const outMini = document.querySelector('.mini-out');
  if (outMini) outMini.hidden = !budget;
  const monthBudget = state.budgets.month || 0;
  const monthSpent = C.summarize(state.entries, C.rangeFor('month', now)).out;
  const safe = C.safeToSpend(monthBudget, monthSpent, now);
  const safeEl = $('safeLine');
  if (safeEl) {
    if (safe) {
      safeEl.hidden = false;
      safeEl.innerHTML = `<span class="safe-dot" aria-hidden="true"></span><span>${esc(t('safe.label'))} <b>${esc(money(safe.perDay))}</b></span><span class="safe-rest">${esc(t('safe.days').replace('{n}', fmt(safe.left)))}</span>`;
    } else {
      safeEl.hidden = true;
    }
  }
  const streak = C.loggingStreak(state.entries, now);
  const badge = $('streakBadge');
  if (badge) {
    if (streak >= 2) {
      badge.hidden = false;
      badge.textContent = t('streak.days').replace('{n}', fmt(streak));
    } else {
      badge.hidden = true;
    }
  }
  const foot = document.querySelector('.hero-foot');
  if (foot) foot.style.display = today.count ? '' : 'none';
  animateValue($('heroOut'), today.out);
  animateValue($('heroIn'), today.income);
  animateValue($('heroNet'), today.net);
  $('heroNet').style.color = today.net < 0 ? '#E4B79C' : today.net > 0 ? 'var(--sage)' : '';
}

function rowHTML(e, index) {
  const time = C.formatTime(e.ts, digits(), lang);
  if (e.type === 'transfer') {
    return `<li class="row row-xfer" data-id="${esc(e.id)}" style="animation-delay:${Math.min(index, 8) * 26}ms">
    <span class="row-mark xfer" aria-hidden="true"></span>
    <span class="row-main">
      <span class="row-label">${esc(acctName(e.from))} ← ${esc(acctName(e.to))}</span>
      <span class="row-meta">${time}${sep()}${esc(t('type.transfer'))}</span>
    </span>
    <span class="row-amt xfer">${fmtM(e.amount)}<small>${esc(cur())}</small></span>
  </li>`;
  }
  const label = e.label || (e.type === 'in' ? t('type.in') : t('type.out'));
  const sign = e.type === 'in' ? '+' : '−';
  const meta = [time];
  if (C.isSplit(e)) meta.push(t('row.split'));
  const tagNames = (e.tags || []).map((id) => C.tagNameOf(state.tags, id)).filter(Boolean);
  const metaHTML = esc(meta.join(sep()))
    + (tagNames.length ? ` <span class="row-tags">${tagNames.map((n) => `<i>#${esc(n)}</i>`).join(' ')}</span>` : '');
  return `<li class="row" data-id="${esc(e.id)}" style="animation-delay:${Math.min(index, 8) * 26}ms">
    <span class="row-mark ${e.type === 'in' ? 'in' : ''}" aria-hidden="true"></span>
    <span class="row-main">
      <span class="row-label">${esc(label)}</span>
      <span class="row-meta">${metaHTML}</span>
    </span>
    <span class="row-amt ${e.type === 'in' ? 'in' : ''}"><i class="row-sign" aria-hidden="true">${sign}</i>${fmtM(e.amount)}<small>${esc(cur())}</small></span>
  </li>`;
}

/* ---------------- reconciliation + csv ---------------- */

function reconAccount() {
  const sel = $('reconAcct');
  const id = (sel && sel.value) || activeAccount();
  return state.accounts.find((a) => a.id === id) || state.accounts[0];
}

function renderRecon() {
  const sel = $('reconAcct');
  if (!sel) return;
  const keep = sel.value || activeAccount();
  sel.innerHTML = state.accounts.map((a) => `<option value="${esc(a.id)}">${esc(a.name)}</option>`).join('');
  sel.value = state.accounts.some((a) => a.id === keep) ? keep : state.accounts[0].id;
  const acct = reconAccount();
  const open = C.unclearedEntries(acct.id, state.entries);
  $('reconNote').textContent = open.length ? t('recon.open').replace('{n}', fmt(open.length)) : '';
  $('reconList').innerHTML = open.slice(0, 12).map((e) => {
    const name = e.type === 'transfer'
      ? `${acctName(e.from)} ← ${acctName(e.to)}`
      : (e.label || t(e.type === 'in' ? 'type.in' : 'type.out'));
    const sign = e.type === 'in' ? '+' : '−';
    return `<li class="recon-row" data-id="${esc(e.id)}">
      <button class="recon-check" type="button" data-id="${esc(e.id)}" aria-label="clear"></button>
      <span class="recon-main"><span class="recon-name">${esc(name)}</span><span class="recon-meta">${esc(C.formatTime(e.ts, digits(), lang))}</span></span>
      <span class="recon-amt${e.type === 'in' ? ' in' : ''}">${sign}${fmtM(e.amount)}</span>
    </li>`;
  }).join('') || `<li class="recon-empty">${esc(t('recon.empty'))}</li>`;
  renderReconGap();
}

function renderReconGap() {
  const acct = reconAccount();
  const parsed = C.parseSignedAmount($('reconStatement').value);
  const cleared = C.clearedBalance(acct, state.entries);
  const gapEl = $('reconGap');
  gapEl.hidden = false;
  const head = `${t('recon.cleared')}: ${money(cleared)}`;
  if (parsed == null) {
    gapEl.textContent = head;
    gapEl.classList.remove('is-bad', 'is-good');
    return;
  }
  const gap = C.toMinor(parsed) - cleared;
  gapEl.textContent = `${head}${sep()}${gap === 0 ? t('recon.match') : t('recon.gap').replace('{x}', money(Math.abs(gap)))}`;
  gapEl.classList.toggle('is-bad', gap !== 0);
  gapEl.classList.toggle('is-good', gap === 0);
}

function clearEntry(id) {
  const entry = state.entries.find((e) => e.id === id);
  if (!entry) return;
  entry.cleared = true;
  persist();
  renderRecon();
  renderAccounts();
}

function saveRecon() {
  const acct = reconAccount();
  const parsed = C.parseSignedAmount($('reconStatement').value);
  if (parsed == null) {
    toast(t('recon.needStatement'));
    return;
  }
  const rec = C.sanitizeReconciliation({
    id: C.makeId(),
    account: acct.id,
    statement: C.toMinor(parsed),
    cleared: C.clearedBalance(acct, state.entries),
    ts: Date.now(),
  });
  if (!rec) return;
  state.reconciliations.push(rec);
  persist();
  renderAll();
  $('reconStatement').value = '';
  toast(`${t('recon.saved')}: ${acct.name}`);
}

function exportCsv() {
  const csv = C.buildCsv(state);
  const blob = new Blob(['\ufeff' + csv], { type: 'text/csv;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `khazna-${C.dayKey(Date.now())}.csv`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
  toast(t('toast.csv'));
}

/* ---------------- recurring ---------------- */

function dateShort(ts) {
  const d = new Date(ts);
  const months = lang === 'en' ? C.MONTHS_EN : C.MONTHS;
  return `${fmt(d.getDate())} ${months[d.getMonth()]}`;
}

function dueLabel(rule, now) {
  const days = C.daysUntil(rule.nextDue, now);
  if (days < 0) return t('due.late').replace('{n}', fmt(Math.abs(days)));
  if (days === 0) return t('due.today');
  if (days === 1) return t('due.tomorrow');
  return t('due.inDays').replace('{n}', fmt(days));
}

function renderDue() {
  const card = $('dueCard');
  if (!card) return;
  const now = Date.now();
  const list = C.dueWithin(state.recurring, now, C.DUE_SOON_DAYS);
  if (!list.length) {
    card.hidden = true;
    $('dueList').innerHTML = '';
    return;
  }
  card.hidden = false;
  $('dueNote').textContent = t('due.note').replace('{n}', fmt(C.DUE_SOON_DAYS));
  $('dueList').innerHTML = list.map((r) => `<li class="due-row${r.overdue ? ' is-late' : ''}" data-id="${esc(r.id)}">
      <span class="due-main">
        <span class="due-name">${esc(r.name)}</span>
        <span class="due-when">${esc(dueLabel(r, now))}</span>
      </span>
      <span class="due-amt${r.type === 'in' ? ' in' : ''}">${r.type === 'in' ? '+' : '−'}${fmtM(r.amount)}<small>${esc(cur())}</small></span>
      <span class="due-acts">
        <button class="mini-btn is-gold" type="button" data-act="post" data-id="${esc(r.id)}">${esc(t('due.post'))}</button>
        <button class="mini-btn" type="button" data-act="skip" data-id="${esc(r.id)}">${esc(t('due.skip'))}</button>
      </span>
    </li>`).join('');
}

function postRule(id) {
  const rule = state.recurring.find((r) => r.id === id);
  if (!rule) return;
  const prevDue = rule.nextDue;
  const entry = {
    id: C.makeId(),
    type: rule.type,
    amount: rule.amount,
    label: rule.name,
    ts: Date.now(),
    account: rule.account,
  };
  if (rule.type === 'out' && rule.cat) entry.cat = rule.cat;
  state.entries.unshift(entry);
  state.entries.sort((a, b) => b.ts - a.ts);
  rule.nextDue = C.advanceDue(rule, Date.now());
  persist();
  renderAll();
  toast(`${t('due.posted')}: ${entry.label} ${money(entry.amount)}`, t('toast.undo'), () => {
    state.entries = state.entries.filter((e) => e.id !== entry.id);
    rule.nextDue = prevDue;
    persist();
    renderAll();
  });
}

function skipRule(id) {
  const rule = state.recurring.find((r) => r.id === id);
  if (!rule) return;
  const prevDue = rule.nextDue;
  rule.nextDue = C.advanceDue(rule, Date.now());
  persist();
  renderAll();
  toast(`${t('due.skipped')}: ${rule.name}`, t('toast.undo'), () => {
    rule.nextDue = prevDue;
    persist();
    renderAll();
  });
}

function renderRules() {
  const list = $('ruleList');
  if (!list) return;
  const has = state.recurring.length > 0;
  $('ruleEmpty').hidden = has;
  $('rulesNote').textContent = has ? t('rules.note').replace('{x}', money(C.monthlyLoad(state.recurring))) : '';
  list.innerHTML = state.recurring.map((r) => `<li class="rule-row" data-id="${esc(r.id)}">
      <span class="rule-main">
        <span class="rule-name">${esc(r.name)}</span>
        <span class="rule-meta">${esc(t(`every.${r.every}`))}${sep()}${esc(t('rules.next').replace('{d}', dateShort(r.nextDue)))}</span>
      </span>
      <span class="rule-amt${r.type === 'in' ? ' in' : ''}">${r.type === 'in' ? '+' : '−'}${fmtM(r.amount)}</span>
      <button class="rule-del" type="button" data-act="del" data-id="${esc(r.id)}" aria-label="delete">×</button>
    </li>`).join('');
  const catSel = $('ruleCat');
  if (catSel) {
    const keep = catSel.value;
    catSel.innerHTML = `<option value="">${esc(t('cat.none'))}</option>` +
      state.categories.map((c) => `<option value="${esc(c.id)}">${esc(c.name)}</option>`).join('');
    if (keep) catSel.value = keep;
  }
}

function addRule(ev) {
  ev.preventDefault();
  const name = C.cleanLabel($('ruleName').value);
  const parsed = C.parseAmount($('ruleAmount').value);
  const amount = parsed == null ? null : C.toMinor(parsed);
  if (!name) {
    toast(t('rules.needName'));
    $('ruleName').focus();
    return;
  }
  if (!amount) {
    toast(t('rules.needAmount'));
    $('ruleAmount').focus();
    return;
  }
  const dateVal = $('ruleDate').value;
  let nextDue = Date.now();
  if (dateVal) {
    const [y, m, d] = dateVal.split('-').map(Number);
    nextDue = new Date(y, m - 1, d, 9, 0, 0).getTime();
  }
  const rule = C.sanitizeRule({
    id: C.makeId(),
    name,
    amount,
    type: 'out',
    every: $('ruleEvery').value,
    account: activeAccount(),
    nextDue,
    cat: $('ruleCat').value || '',
  });
  if (!rule) return;
  state.recurring.push(rule);
  persist();
  renderAll();
  $('ruleName').value = '';
  $('ruleAmount').value = '';
  toast(`${t('rules.added')}: ${rule.name}`);
}

function deleteRule(id) {
  const rule = state.recurring.find((r) => r.id === id);
  if (!rule) return;
  const index = state.recurring.indexOf(rule);
  state.recurring.splice(index, 1);
  persist();
  renderAll();
  toast(`${t('rules.deleted')}: ${rule.name}`, t('toast.undo'), () => {
    state.recurring.splice(index, 0, rule);
    persist();
    renderAll();
  });
}

function renderToday() {
  const range = C.rangeFor('day', new Date());
  const list = state.entries.filter((e) => C.inRange(e.ts, range)).sort((a, b) => b.ts - a.ts);
  $('todayRows').innerHTML = list.map(rowHTML).join('');
  $('todayCount').textContent = list.length ? `${fmt(list.length)} ${t('count.unit')}` : '';
  $('todayEmpty').hidden = list.length > 0;
}

const STARTERS = {
  ar: ['٢٥ قهوة', '٤٠ مواصلات', '١٥٠ سوبر ماركت'],
  en: ['25 coffee', '40 transport', '150 groceries'],
};

function renderCategories() {
  const row = $('catRow');
  if (!row) return;
  const active = (state.prefs && state.prefs.cat) || '';
  row.innerHTML =
    `<button class="cat ${active ? '' : 'is-on'}" type="button" role="tab" aria-selected="${!active}" data-cat="">${esc(t('cat.none'))}</button>` +
    state.categories
      .map((c) => `<button class="cat ${c.id === active ? 'is-on' : ''}" type="button" role="tab" aria-selected="${c.id === active}" data-cat="${esc(c.id)}">${esc(c.name)}</button>`)
      .join('');
}

function renderChips() {
  const labels = C.recentLabels(state.entries, 8);
  if (labels.length) {
    $('chips').innerHTML = labels.map((l) => `<button class="chip" type="button" data-label="${esc(l)}">${esc(l)}</button>`).join('');
    return;
  }
  const starters = STARTERS[lang] || STARTERS.ar;
  $('chips').innerHTML = starters
    .map((x) => `<button class="chip is-starter" type="button" data-fill="${esc(x)}">${esc(x)}</button>`)
    .join('');
}

function renderTagFilter() {
  const bar = $('tagFilter');
  if (!bar) return;
  if (!state.tags.length) {
    bar.hidden = true;
    bar.innerHTML = '';
    if (tagFilter) tagFilter = '';
    return;
  }
  if (tagFilter && !state.tags.some((tg) => tg.id === tagFilter)) tagFilter = '';
  bar.hidden = false;
  bar.innerHTML = `<button class="tag-chip${tagFilter ? '' : ' is-on'}" type="button" data-tag="">${esc(t('tag.all'))}</button>` +
    state.tags.map((tg) => `<button class="tag-chip${tagFilter === tg.id ? ' is-on' : ''}" type="button" data-tag="${esc(tg.id)}">${esc(tg.name)}</button>`).join('');
}

function renderLog() {
  const q = $('logSearch').value.trim();
  const qLatin = C.normalizeDigits(q).replace(/[^\d.]/g, '');
  const filtered = state.entries.filter((e) => {
    if (tagFilter && !(e.tags || []).includes(tagFilter)) return false;
    if (!q) return true;
    if ((e.label || '').toLowerCase().includes(q.toLowerCase())) return true;
    if (qLatin && String(e.amount).includes(qLatin)) return true;
    const tagHit = (e.tags || []).some((id) => C.tagNameOf(state.tags, id).toLowerCase().includes(q.toLowerCase()));
    return tagHit;
  });
  const groups = C.groupByDay(filtered);
  $('logGroups').innerHTML = groups
    .map((g, gi) => {
      const parts = [];
      if (g.out) parts.push(`${t('mini.out')} ${money(g.out)}`);
      if (g.income) parts.push(`${t('mini.in')} ${money(g.income)}`);
      return `<div class="day-group" style="animation-delay:${Math.min(gi, 6) * 30}ms">
        <div class="day-head">
          <span class="day-date">${esc(dayTitle(g.key))}</span>
          <span class="day-sum">${esc(parts.join(sep()))}</span>
        </div>
        <ul class="rows">${g.items.map(rowHTML).join('')}</ul>
      </div>`;
    })
    .join('');
  $('logTotal').textContent = filtered.length ? `${fmt(filtered.length)} ${t('count.unit')}` : '';
  $('logEmpty').hidden = filtered.length > 0;
}

function renderPeriods() {
  const now = new Date();
  const range = C.rangeFor(period, now);
  const s = C.summarize(state.entries, range);
  const budget = state.budgets[period] || 0;
  const st = C.budgetState(s.out, budget);

  animateValue($('statOut'), s.out);
  animateValue($('statIn'), s.income);
  animateValue($('statNet'), s.net);
  $('statNet').style.color = s.net < 0 ? '#E4B79C' : s.net > 0 ? 'var(--sage)' : '';
  $('statBudgetK').textContent = budget ? t('stat.left') : t('stat.budget');
  if (budget) {
    $('statBudget').textContent = st.over ? fmtM(st.over) : fmtM(Math.max(0, st.remaining));
    $('statBudget').style.color = st.over ? '#E4B79C' : '';
    $('statBudget').classList.remove('is-muted');
    $('statBudgetSub').textContent = st.over
      ? t('stat.over')
      : lang === 'en'
        ? `${pctText(st.pct)} of ${money(budget)}`
        : `من ${money(budget)}${sep()}${pctText(st.pct)}`;
  } else {
    $('statBudget').textContent = t('stat.none');
    $('statBudget').style.color = '';
    $('statBudget').classList.add('is-muted');
    $('statBudgetSub').textContent = '';
  }

  const bs = C.buckets(state.entries, period, now, C.WEEK_START, lang);
  const max = Math.max(...bs.map((b) => b.out), 1);
  $('chartTitle').textContent = t(period === 'day' ? 'chart.day' : period === 'week' ? 'chart.week' : 'chart.month');
  $('chart').innerHTML = bs
    .map((b, i) => {
      const h = b.out > 0 ? Math.max(4, Math.round((b.out / max) * 100)) : 1.5;
      const isNow = i === bs.length - 1;
      return `<div class="bar ${isNow ? 'now' : ''} ${b.out > 0 ? '' : 'is-zero'}" title="${esc(money(b.out))}">
        <span class="bar-track"><i class="bar-fill" data-h="${h}"></i></span>
        <span class="bar-label">${esc(b.label)}</span>
      </div>`;
    })
    .join('');
  requestAnimationFrame(() => {
    document.querySelectorAll('#chart .bar-fill').forEach((el) => {
      el.style.height = `${el.dataset.h}%`;
    });
  });

  $('insight').outerHTML = insightHTML(s, st, budget);

  const tops = C.topCategories(state.entries, state.categories, range, 4);
  $('breakdownCard').hidden = tops.length === 0;
  $('breakdownNote').textContent = tops.length ? `${fmt(tops.length)} ${t('top.unit')}` : '';
  const bdTitle = document.querySelector('#breakdownCard .card-head h3');
  if (bdTitle) bdTitle.textContent = t('top.cat');
  $('breakdown').innerHTML = tops
    .map(
      (tp) => `<div class="bar-row">
        <div class="bar-row-top">
          <span class="bar-name">${esc(tp.name || t('cat.none'))}</span>
          <span class="bar-val">${money(tp.amount)}</span>
        </div>
        <span class="bar-line"><i data-w="${Math.max(4, Math.round(tp.share * 100))}"></i></span>
      </div>`,
    )
    .join('');
  requestAnimationFrame(() => {
    document.querySelectorAll('#breakdown .bar-line i').forEach((el) => {
      el.style.width = `${el.dataset.w}%`;
    });
  });
}

function insightHTML(s, st, budget) {
  const now = new Date();
  const parts = [];
  const en = lang === 'en';

  if (period === 'day') {
    if (!s.count && !budget) {
      return `<div class="insight is-empty" id="insight">${
        en
          ? 'Nothing logged today yet. Add one amount and I will tell you what is left.'
          : 'لسه مفيش حاجة النهاردة. أول مبلغ تكتبه وأنا أقولك فاضل لك كام.'
      }</div>`;
    }
    if (budget) {
      parts.push(
        st.over
          ? en
            ? `You are over today's budget by <b>${money(st.over)}</b>.`
            : `عدّيت ميزانية النهاردة بـ <b>${money(st.over)}</b>.`
          : en
            ? `You have used <b>${pctText(st.pct)}</b> of today's budget, <b>${money(Math.max(0, st.remaining))}</b> left.`
            : `صرفت <b>${pctText(st.pct)}</b> من ميزانية النهاردة، فاضل لك <b>${money(Math.max(0, st.remaining))}</b>.`,
      );
    } else {
      parts.push(
        en
          ? `Spent <b>${money(s.out)}</b> today. Set a daily budget and I will track what is left.`
          : `صرفت النهاردة <b>${money(s.out)}</b>. حدّد ميزانية يومية وأنا أقولك فاضل لك كام.`,
      );
    }
    const y = C.summarize(state.entries, C.previousRange('day', now));
    if (y.out > 0 && s.out > 0) {
      const diff = s.out - y.out;
      parts.push(
        Math.abs(diff) < 0.5
          ? en
            ? 'Exactly what you spent yesterday.'
            : 'نفس صرف امبارح بالظبط.'
          : diff > 0
            ? en
              ? `That is <b>${money(diff)}</b> more than yesterday.`
              : `ده أكتر من امبارح بـ <b>${money(diff)}</b>.`
            : en
              ? `That is <b>${money(-diff)}</b> less than yesterday.`
              : `ده أقل من امبارح بـ <b>${money(-diff)}</b>.`,
      );
    }
  } else if (period === 'week') {
    const prev = C.summarize(state.entries, C.previousRange('week', now));
    if (!s.count && !budget) {
      return `<div class="insight is-empty" id="insight">${en ? 'Nothing logged this week yet.' : 'مفيش حركات الأسبوع ده لسه.'}</div>`;
    }
    if (budget) {
      parts.push(
        st.over
          ? en
            ? `You are over the week's budget by <b>${money(st.over)}</b>.`
            : `عدّيت ميزانية الأسبوع بـ <b>${money(st.over)}</b>.`
          : en
            ? `<b>${money(Math.max(0, st.remaining))}</b> left of the week's <b>${money(budget)}</b>.`
            : `فاضل من ميزانية الأسبوع <b>${money(Math.max(0, st.remaining))}</b> من <b>${money(budget)}</b>.`,
      );
    }
    if (prev.out > 0 && s.out > 0) {
      const diff = s.out - prev.out;
      parts.push(
        Math.abs(diff) < 0.5
          ? en
            ? 'Same as last week.'
            : 'صرفك زي الأسبوع اللي فات بالظبط.'
          : diff > 0
            ? en
              ? `<b>${money(diff)}</b> more than last week.`
              : `أكتر من الأسبوع اللي فات بـ <b>${money(diff)}</b>.`
            : en
              ? `<b>${money(-diff)}</b> less than last week.`
              : `أقل من الأسبوع اللي فات بـ <b>${money(-diff)}</b>.`,
      );
    }
  } else {
    const proj = C.monthProjection(state.entries, now);
    if (!s.count && !budget) {
      return `<div class="insight is-empty" id="insight">${en ? 'Nothing logged this month yet.' : 'مفيش حركات الشهر ده لسه.'}</div>`;
    }
    if (budget) {
      parts.push(
        st.over
          ? en
            ? `You are over the month's budget by <b>${money(st.over)}</b>.`
            : `عدّيت ميزانية الشهر بـ <b>${money(st.over)}</b>.`
          : en
            ? `<b>${money(Math.max(0, st.remaining))}</b> left of the month's <b>${money(budget)}</b>.`
            : `فاضل من ميزانية الشهر <b>${money(Math.max(0, st.remaining))}</b> من <b>${money(budget)}</b>.`,
      );
    }
    if (proj.spent > 0 && (budget || proj.elapsed >= 3)) {
      parts.push(
        en
          ? `At <b>${money(proj.pace)}</b> a day you will finish the month around <b>${money(proj.projected)}</b>.`
          : `بمعدل <b>${money(proj.pace)}</b> في اليوم، هتخلص الشهر بصرف حوالي <b>${money(proj.projected)}</b>.`,
      );
    }
  }
  return `<div class="insight" id="insight">${parts.join(' ')}</div>`;
}

function renderBudget() {
  const setVal = (id, v) => {
    const el = $(id);
    if (document.activeElement === el) return;
    el.value = v ? fmtM(v) : '';
  };
  setVal('budgetDay', state.budgets.day);
  setVal('budgetWeek', state.budgets.week);
  setVal('budgetMonth', state.budgets.month);

  const storageNote = $('storageNote');
  if (storageNote) {
    const mode = state.prefs && state.prefs.storage;
    if (mode && mode !== 'unknown') {
      storageNote.hidden = false;
      storageNote.textContent = `${t('storage.label')}: ${t(`storage.${mode}`)}`;
      storageNote.classList.toggle('is-warn', mode === 'best-effort');
    } else {
      storageNote.hidden = true;
    }
  }

  const proj = C.monthProjection(state.entries, new Date());
  const rows = [
    [t('pace.spent'), money(proj.spent)],
    [t('pace.avg'), money(proj.pace)],
    [t('pace.projected'), money(proj.projected)],
    [t('pace.day'), `${fmt(proj.elapsed)} / ${fmt(proj.daysInMonth)}`],
  ];
  $('pace').innerHTML =
    rows.map(([k, v]) => `<div class="pace-row"><span class="pace-k">${esc(k)}</span><span class="pace-v">${esc(v)}</span></div>`).join('') +
    `<span class="pace-bar"><i data-w="${Math.min(100, Math.round((proj.elapsed / proj.daysInMonth) * 100))}"></i></span>`;
  requestAnimationFrame(() => {
    const bar = document.querySelector('#pace .pace-bar i');
    if (bar) bar.style.width = `${bar.dataset.w}%`;
  });
}

function renderInstall() {
  const standalone = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
  $('installCard').hidden = standalone;
}

/* ---------------- composer ---------------- */

function updateParseHint() {
  const input = $('smartInput');
  const hint = $('parseHint');
  const raw = input.value;
  if (!raw.trim()) {
    hint.classList.remove('is-bad');
    hint.innerHTML = t('composer.hint');
    return;
  }
  const { amount, label } = C.parseEntry(raw);
  if (!amount) {
    hint.classList.add('is-bad');
    hint.innerHTML = t('composer.need');
    return;
  }
  hint.classList.remove('is-bad');
  const name = label || (entryType === 'in' ? t('type.in') : t('type.out'));
  hint.innerHTML = `<b>${esc(money(C.toMinor(amount)))}</b> · ${esc(name)}`;
}

function submitEntry() {
  const input = $('smartInput');
  const parsed = C.parseEntry(input.value);
  const amount = parsed.amount == null ? null : C.toMinor(parsed.amount);
  const label = parsed.label;
  if (!amount) {
    $('parseHint').classList.add('is-bad');
    $('parseHint').innerHTML = t('composer.need');
    input.focus();
    return;
  }
  const entry = {
    id: C.makeId(),
    type: entryType,
    amount,
    label: label || (entryType === 'in' ? t('type.in') : t('type.out')),
    ts: Date.now(),
    account: activeAccount(),
  };
  if (entryType === 'out' && state.prefs.cat) entry.cat = state.prefs.cat;
  state.entries.unshift(entry);
  state.entries.sort((a, b) => b.ts - a.ts);
  persist();
  input.value = '';
  entryType = 'out';
  setSeg($('typeSeg'), 0);
  updateParseHint();
  renderAll();
  toast(`${t('toast.saved')}: ${entry.label} ${money(entry.amount)}`, t('toast.undo'), () => {
    state.entries = state.entries.filter((e) => e.id !== entry.id);
    persist();
    renderAll();
  });
}

/* ---------------- sheet ---------------- */

/* ---------------- splits + tags (sheet) ---------------- */

function catOptions(selected) {
  return `<option value="">${esc(t('cat.none'))}</option>` +
    state.categories.map((c) => `<option value="${esc(c.id)}"${c.id === selected ? ' selected' : ''}>${esc(c.name)}</option>`).join('');
}

function sheetAmountMinor() {
  const parsed = C.parseAmount($('editAmount').value);
  return parsed == null ? 0 : C.toMinor(parsed);
}

function splitSum() {
  return C.partsTotal((editingParts || []).map((p) => ({ amount: p.amount || 0 })));
}

function renderSplitUI() {
  const on = Array.isArray(editingParts);
  $('catField').hidden = on;
  $('splitList').hidden = !on;
  $('addPartBtn').hidden = !on;
  $('splitToggle').textContent = on ? t('sheet.splitOff') : t('sheet.splitOn');
  if (!on) {
    $('splitNote').hidden = true;
    return;
  }
  $('splitList').innerHTML = editingParts.map((p, i) => `<div class="split-row">
      <select class="sel split-cat" data-i="${i}">${catOptions(p.cat || '')}</select>
      <input class="split-amt" data-i="${i}" type="text" inputmode="decimal" autocomplete="off" value="${p.amount ? C.formatMinor(p.amount, 'latin').replace(/,/g, '') : ''}">
      <button class="split-del" data-i="${i}" type="button" aria-label="remove">×</button>
    </div>`).join('');
  renderSplitNote();
}

function renderSplitNote() {
  if (!Array.isArray(editingParts)) return;
  const note = $('splitNote');
  const total = sheetAmountMinor();
  const rest = total - splitSum();
  note.hidden = false;
  note.classList.toggle('is-bad', rest !== 0);
  note.textContent = t('sheet.remainder').replace('{x}', money(Math.abs(rest)));
}

function toggleSplit() {
  if (Array.isArray(editingParts)) {
    editingParts = null;
  } else {
    const total = sheetAmountMinor();
    editingParts = [
      { cat: ($('editCat') && $('editCat').value) || '', amount: total || null },
      { cat: '', amount: null },
    ];
  }
  renderSplitUI();
}

function addPart() {
  if (!Array.isArray(editingParts)) return;
  if (editingParts.length >= C.MAX_PARTS) return;
  const total = sheetAmountMinor();
  const rest = total - splitSum();
  editingParts.push({ cat: '', amount: rest > 0 ? rest : null });
  renderSplitUI();
}

function renderTagPick() {
  const pick = $('tagPick');
  if (!pick) return;
  if (!state.tags.length) {
    pick.innerHTML = '';
    return;
  }
  pick.innerHTML = state.tags
    .map((tg) => `<button class="tag-chip${editingTags.includes(tg.id) ? ' is-on' : ''}" type="button" data-tag="${esc(tg.id)}">${esc(tg.name)}</button>`)
    .join('');
}

function toggleTag(id) {
  if (editingTags.includes(id)) {
    editingTags = editingTags.filter((x) => x !== id);
  } else {
    if (editingTags.length >= C.MAX_TAGS_PER_ENTRY) {
      toast(t('sheet.tagLimit').replace('{n}', fmt(C.MAX_TAGS_PER_ENTRY)));
      return;
    }
    editingTags = editingTags.concat(id);
  }
  renderTagPick();
}

function addTagFromInput() {
  const input = $('newTagName');
  const name = C.cleanTagName(input.value);
  if (!name) return;
  const existing = state.tags.find((tg) => tg.name.toLowerCase() === name.toLowerCase());
  if (existing) {
    if (!editingTags.includes(existing.id)) toggleTag(existing.id);
    input.value = '';
    return;
  }
  if (state.tags.length >= C.MAX_TAGS) return;
  const tag = { id: C.makeId(), name };
  state.tags.push(tag);
  persist();
  if (editingTags.length < C.MAX_TAGS_PER_ENTRY) editingTags = editingTags.concat(tag.id);
  input.value = '';
  renderTagPick();
  toast(t('toast.tagAdded'));
}

function openSheet(id) {
  const entry = state.entries.find((e) => e.id === id);
  if (!entry) return;
  editingId = id;
  editingType = entry.type;
  $('editAmount').value = C.formatMinor(entry.amount, 'latin').replace(/,/g, '');
  $('editAmount').oninput = () => { if (Array.isArray(editingParts)) renderSplitNote(); };
  $('editLabel').value = entry.label || '';
  const catSel = $('editCat');
  if (catSel) {
    catSel.innerHTML =
      `<option value="">${esc(t('cat.none'))}</option>` +
      state.categories.map((c) => `<option value="${esc(c.id)}">${esc(c.name)}</option>`).join('');
    catSel.value = entry.cat || '';
  }
  $('editDate').value = C.dayKey(entry.ts);
  editingParts = C.isSplit(entry) ? entry.parts.map((p) => ({ cat: p.cat || '', amount: p.amount })) : null;
  editingTags = Array.isArray(entry.tags) ? entry.tags.slice() : [];
  $('newTagName').value = '';
  renderSplitUI();
  renderTagPick();
  setSeg($('editTypeSeg'), entry.type === 'in' ? 1 : 0);
  $('editDelete').classList.remove('is-armed');
  $('editDelete').textContent = t('sheet.delete');
  const wrap = $('sheetWrap');
  wrap.hidden = false;
  requestAnimationFrame(() => wrap.classList.add('is-open'));
}

function closeSheet() {
  const wrap = $('sheetWrap');
  wrap.classList.remove('is-open');
  setTimeout(() => {
    wrap.hidden = true;
    editingId = null;
  }, 320);
}

function saveSheet() {
  const entry = state.entries.find((e) => e.id === editingId);
  if (!entry) return closeSheet();
  const parsedAmount = C.parseAmount($('editAmount').value);
  const amount = parsedAmount == null ? null : C.toMinor(parsedAmount);
  if (!amount) {
    $('editAmount').focus();
    return;
  }
  const old = { ...entry };
  let nextParts = null;
  if (Array.isArray(editingParts) && editingType === 'out') {
    const parts = editingParts.map((p) => ({ cat: p.cat || '', amount: Math.round(Number(p.amount) || 0) }));
    const valid = parts.length >= 2
      && parts.length <= C.MAX_PARTS
      && parts.every((p) => p.amount > 0)
      && C.partsTotal(parts) === amount;
    if (!valid) {
      const note = $('splitNote');
      note.hidden = false;
      note.classList.add('is-bad');
      note.textContent = t('sheet.splitBlocked');
      return;
    }
    nextParts = parts;
  }
  entry.amount = amount;
  entry.type = editingType;
  entry.label = C.cleanLabel($('editLabel').value) || (editingType === 'in' ? t('type.in') : t('type.out'));
  if (editingType === 'out' && nextParts) {
    entry.parts = nextParts;
    delete entry.cat;
  } else {
    delete entry.parts;
    if (editingType === 'out') {
      const cat = $('editCat') ? $('editCat').value : '';
      if (cat) entry.cat = cat;
      else delete entry.cat;
    } else {
      delete entry.cat;
    }
  }
  if (editingTags.length) entry.tags = editingTags.slice();
  else delete entry.tags;
  const dateVal = $('editDate').value;
  if (dateVal) {
    const [y, m, d] = dateVal.split('-').map(Number);
    const prev = new Date(entry.ts);
    entry.ts = new Date(y, m - 1, d, prev.getHours(), prev.getMinutes(), prev.getSeconds()).getTime();
  }
  state.entries.sort((a, b) => b.ts - a.ts);
  persist();
  closeSheet();
  renderAll();
  toast(t('toast.edited'), t('toast.undo'), () => {
    Object.assign(entry, old);
    state.entries.sort((a, b) => b.ts - a.ts);
    persist();
    renderAll();
  });
}

function deleteEntry() {
  const entry = state.entries.find((e) => e.id === editingId);
  if (!entry) return;
  const btn = $('editDelete');
  if (!btn.classList.contains('is-armed')) {
    btn.classList.add('is-armed');
    btn.textContent = t('sheet.deleteArmed');
    setTimeout(() => {
      if (btn.classList.contains('is-armed')) {
        btn.classList.remove('is-armed');
        btn.textContent = t('sheet.delete');
      }
    }, 4000);
    return;
  }
  const snapshot = state.entries.slice();
  state.entries = state.entries.filter((e) => e.id !== entry.id);
  persist();
  closeSheet();
  renderAll();
  toast(`${t('toast.deleted')}: ${entry.label} ${money(entry.amount)}`, t('toast.undo'), () => {
    state.entries = snapshot;
    persist();
    renderAll();
  });
}

/* ---------------- budget ---------------- */

function bindBudgetInput(id, key) {
  const el = $(id);
  el.addEventListener('input', () => {
    const v = C.parseMinor(el.value);
    state.budgets[key] = v || 0;
    persist();
  });
  el.addEventListener('blur', () => {
    const v = C.parseMinor(el.value);
    state.budgets[key] = v || 0;
    persist();
    el.value = v ? fmtM(v) : '';
    renderHero();
    renderPeriods();
    renderBudget();
  });
}

/* ---------------- import / export ---------------- */

function exportData() {
  const payload = JSON.stringify(C.buildBackup(state), null, 2);
  const blob = new Blob([payload], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `khazna-${C.dayKey(Date.now())}.json`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
  toast(t('toast.exported'));
}

function importData(file) {
  const reader = new FileReader();
  reader.onload = () => {
    const result = C.readBackup(String(reader.result));
    if (!result.ok) {
      const why = t(`why.${result.reason}`) || t('toast.badFile');
      toast(t('toast.importWhy').replace('{why}', why));
      return;
    }
    const snapshot = JSON.parse(JSON.stringify(state));
    state = result.state;
    persist();
    renderAll();
    const extra = result.dropped > 0 ? ` · ${t('toast.importedDropped').replace('{n}', fmt(result.dropped))}` : '';
    toast(`${t('toast.imported')} ${fmt(result.state.entries.length)} ${t('count.unit')}${extra}`, t('toast.undo'), () => {
      state = snapshot;
      persist();
      renderAll();
    });
  };
  reader.onerror = () => toast(t('toast.badFile'));
  reader.readAsText(file);
}

/* Which context are we in? WebKit favours an installed app over a browser tab. */
function persistenceContext() {
  try {
    const standalone = (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches)
      || navigator.standalone === true;
    return standalone ? 'standalone' : 'browser';
  } catch (err) {
    return 'browser';
  }
}

/* Ask the browser to keep our storage out of automatic eviction. Best effort only. */
async function requestPersistence() {
  const ctx = persistenceContext();
  try {
    if (!navigator.storage || !navigator.storage.persist) {
      state.prefs.storage = 'unknown';
      state.prefs.storageCtx = ctx;
      persist();
      renderBudget();
      return;
    }
    let granted = false;
    if (navigator.storage.persisted) granted = await navigator.storage.persisted();
    if (!granted) granted = await navigator.storage.persist();
    state.prefs.storage = granted ? 'persisted' : 'best-effort';
    state.prefs.storageCtx = ctx;
    persist();
    renderBudget();
  } catch (err) {
    state.prefs.storage = 'unknown';
    state.prefs.storageCtx = ctx;
    persist();
    renderBudget();
  }
}

/* Ask once in a browser tab, and again once if the app later runs installed.
   A denied answer in a tab is not the last word: the installed app is the case
   WebKit is willing to grant, so it gets its own attempt. */
function maybeAskPersistence() {
  const ctx = persistenceContext();
  const asked = state.prefs && state.prefs.storageCtx;
  if (asked === ctx) return;
  if (ctx === 'browser' && asked === 'standalone') return;
  requestPersistence();
}

/* ---------------- wiring ---------------- */

function setView(next) {
  view = next;
  document.querySelectorAll('.view').forEach((v) => {
    const on = v.dataset.view === next;
    v.classList.toggle('is-on', on);
    v.hidden = !on;
  });
  document.querySelectorAll('.tab').forEach((tb) => {
    const on = tb.dataset.tab === next;
    tb.classList.toggle('is-on', on);
    if (on) tb.setAttribute('aria-current', 'page');
    else tb.removeAttribute('aria-current');
  });
  window.scrollTo(0, 0);
  if (next === 'log') renderLog();
  if (next === 'periods') renderPeriods();
  if (next === 'budget') renderBudget();
}

function buildRingTicks() {
  const g = $('ringTicks');
  if (!g || g.childElementCount) return;
  let html = '';
  for (let i = 0; i < 24; i += 1) {
    const a = (i / 24) * Math.PI * 2 - Math.PI / 2;
    const r1 = 41;
    const r2 = i % 6 === 0 ? 47 : 44.5;
    const x1 = (60 + Math.cos(a) * r1).toFixed(2);
    const y1 = (60 + Math.sin(a) * r1).toFixed(2);
    const x2 = (60 + Math.cos(a) * r2).toFixed(2);
    const y2 = (60 + Math.sin(a) * r2).toFixed(2);
    html += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"></line>`;
  }
  g.innerHTML = html;
}

/* ---------------- accounts & transfers ---------------- */

const activeAccount = () => (state.prefs && state.prefs.account) || state.accounts[0].id;
const acctName = (id) => (state.accounts.find((a) => a.id === id) || {}).name || id;

function renderAccounts() {
  const all = C.accountBalances(state.accounts, state.entries);
  const goalIds = new Set(C.goalAccounts(state.accounts).map((a) => a.id));
  const balances = all.filter((a) => !goalIds.has(a.id));
  const active = activeAccount();
  const strip = $('acctStrip');
  strip.innerHTML =
    balances
      .map(
        (a) => `<button class="acct-chip ${a.id === active ? 'is-on' : ''}" type="button" role="tab" aria-selected="${a.id === active}" data-acct="${esc(a.id)}">
        <span class="acct-name">${esc(a.name)}</span>
        <span class="acct-bal">${esc(fmtM(a.balance))}</span>
      </button>`,
      )
      .join('') +
    `<button class="acct-chip is-add" type="button" id="acctAddBtn" aria-label="${esc(t('accounts.add'))}"><span class="acct-plus" aria-hidden="true">+</span></button>`;

  const list = $('acctList');
  if (list) {
    list.innerHTML = balances
      .map(
        (a) => `<div class="acct-row ${a.id === active ? 'is-on' : ''}">
          <span class="acct-row-k">${esc(a.name)}</span>
          <span class="acct-row-v ${a.balance < 0 ? 'is-neg' : ''}">${esc(fmtM(a.balance))}<small>${esc(cur())}</small></span>
        </div>`,
      )
      .join('');
  }
  const total = C.totalBalance(state.accounts, state.entries);
  const totalEl = $('accountsTotal');
  if (totalEl) totalEl.textContent = `${t('accounts.total')} ${fmtM(total)} ${cur()}`;
}

function renderAcctSheet() {
  const balances = C.accountBalances(state.accounts, state.entries);
  $('acctSheetList').innerHTML = balances
    .map(
      (a) => `<div class="acct-row ${a.id === activeAccount() ? 'is-on' : ''}">
        <span class="acct-row-k">${esc(a.name)}${state.accounts.find((x) => x.id === a.id && x.kind === 'goal') ? ` <small class="acct-tag">${esc(t('goals.title'))}</small>` : ''}</span>
        <span class="acct-row-v ${a.balance < 0 ? 'is-neg' : ''}">${esc(fmtM(a.balance))}<small>${esc(cur())}</small></span>
      </div>`,
    )
    .join('');
}

function openAcctSheet() {
  renderAcctSheet();
  $('newAcctName').value = '';
  const wrap = $('acctSheet');
  wrap.hidden = false;
  requestAnimationFrame(() => wrap.classList.add('is-open'));
}

function closeAcctSheet() {
  const wrap = $('acctSheet');
  wrap.classList.remove('is-open');
  setTimeout(() => {
    wrap.hidden = true;
  }, 320);
}

function addAccount(name) {
  const clean = String(name || '').trim().slice(0, 24);
  if (!clean) return;
  if (state.accounts.some((a) => a.name === clean)) {
    $('newAcctName').select();
    return;
  }
  const id = `a${Date.now().toString(36)}${Math.random().toString(36).slice(2, 5)}`;
  state.accounts.push({ id, name: clean, opening: 0 });
  state.prefs.account = id;
  persist();
  $('newAcctName').value = '';
  renderAll();
  renderAcctSheet();
  toast(`${t('toast.acctAdded')}: ${clean}`);
}

let xferId = null;

function fillXferSelects(from, to) {
  const opts = state.accounts.map((a) => `<option value="${esc(a.id)}">${esc(a.name)}</option>`).join('');
  $('xferFrom').innerHTML = opts;
  $('xferTo').innerHTML = opts;
  const fromId = from || state.accounts[0].id;
  const other = state.accounts.find((a) => a.id !== fromId);
  $('xferFrom').value = fromId;
  $('xferTo').value = to || (other ? other.id : fromId);
}

function openXfer(id, presetTo) {
  const entry = id ? state.entries.find((e) => e.id === id) : null;
  if (!entry && state.accounts.length < 2) {
    toast(t('xfer.needTwo'));
    openAcctSheet();
    return;
  }
  xferId = entry ? entry.id : null;
  $('xferTitle').textContent = entry ? t('xfer.title') : t('xfer.title');
  if (entry) {
    fillXferSelects(entry.from, entry.to);
    $('xferAmount').value = C.formatMinor(entry.amount, 'latin').replace(/,/g, '');
    $('xferDelete').hidden = false;
  } else {
    fillXferSelects(activeAccount(), presetTo || null);
    $('xferAmount').value = '';
    $('xferDelete').hidden = true;
  }
  const wrap = $('xferWrap');
  wrap.hidden = false;
  requestAnimationFrame(() => {
    wrap.classList.add('is-open');
    $('xferAmount').focus();
  });
}

function closeXfer() {
  const wrap = $('xferWrap');
  wrap.classList.remove('is-open');
  setTimeout(() => {
    wrap.hidden = true;
    xferId = null;
  }, 320);
}

function saveXfer() {
  const from = $('xferFrom').value;
  const to = $('xferTo').value;
  if (from === to) {
    toast(t('xfer.same'));
    return;
  }
  const parsed = C.parseAmount($('xferAmount').value);
  const amount = parsed == null ? null : C.toMinor(parsed);
  if (!amount) {
    $('xferAmount').focus();
    return;
  }
  let savedId = xferId;
  const before = state.entries.map((e) => ({ ...e }));
  if (savedId) {
    const entry = state.entries.find((e) => e.id === savedId);
    if (entry) {
      entry.amount = amount;
      entry.from = from;
      entry.to = to;
    }
  } else {
    const created = {
      id: C.makeId(),
      type: 'transfer',
      amount,
      from,
      to,
      label: t('type.transfer'),
      ts: Date.now(),
    };
    savedId = created.id;
    state.entries.unshift(created);
    state.entries.sort((a, b) => b.ts - a.ts);
  }
  persist();
  closeXfer();
  renderAll();
  toast(`${t('toast.xfer')}: ${acctName(from)} ← ${acctName(to)}`, t('toast.undo'), () => {
    state.entries = before;
    persist();
    renderAll();
  });
}

function deleteXfer() {
  if (!xferId) return;
  const id = xferId;
  const snapshot = state.entries.slice();
  state.entries = state.entries.filter((e) => e.id !== id);
  persist();
  closeXfer();
  renderAll();
  toast(t('toast.deleted'), t('toast.undo'), () => {
    state.entries = snapshot;
    persist();
    renderAll();
  });
}

/* ---------------- savings goals ---------------- */
function renderGoals() {
  const goals = C.goalProgress(state.accounts, state.entries);
  const list = $('goalList');
  if (!list) return;
  list.innerHTML = goals
    .map(
      (g) => `<li class="goal-row" data-goal="${esc(g.id)}">
        <div class="goal-top">
          <span class="goal-name">${esc(g.name)}</span>
          <span class="goal-vals">${esc(fmtM(g.saved))} / ${esc(fmtM(g.target))}</span>
        </div>
        <span class="goal-bar ${g.done ? 'is-done' : ''}"><i style="width:${g.pct}%"></i></span>
        <div class="goal-foot">
          <span class="goal-note">${g.done ? esc(t('goals.done')) : esc(t('goals.left').replace('{x}', money(g.remaining)))}</span>
          <span class="goal-acts">
            <button class="mini-link" type="button" data-act="put">${esc(t('goals.put'))}</button>
            <button class="mini-link is-danger" type="button" data-act="del">${esc(t('sheet.delete'))}</button>
          </span>
        </div>
      </li>`,
    )
    .join('');
  $('goalEmpty').hidden = goals.length > 0;
  const note = $('goalsNote');
  if (note) note.textContent = goals.length ? fmt(goals.length) : '';
}

function addGoal(ev) {
  ev.preventDefault();
  const name = String($('goalName').value || '').trim().slice(0, 24);
  const target = C.parseMinor($('goalTarget').value);
  if (!name) {
    toast(t('goals.needName'));
    $('goalName').focus();
    return;
  }
  if (!target) {
    toast(t('goals.needTarget'));
    $('goalTarget').focus();
    return;
  }
  if (C.goalAccounts(state.accounts).length >= C.MAX_GOALS) {
    toast(t('goals.limit'));
    return;
  }
  const id = `g${Date.now().toString(36)}${Math.random().toString(36).slice(2, 5)}`;
  state.accounts.push({ id, name, opening: 0, kind: 'goal', target });
  persist();
  $('goalName').value = '';
  $('goalTarget').value = '';
  renderAll();
  toast(`${t('goals.added')}: ${name}`);
}

function deleteGoal(id) {
  const account = state.accounts.find((a) => a.id === id);
  if (!account) return;
  const balance = C.accountBalances(state.accounts, state.entries).find((a) => a.id === id);
  if (balance && balance.balance !== 0) {
    toast(t('goals.hasMoney'));
    return;
  }
  const snapshot = state.accounts.slice();
  state.accounts = state.accounts.filter((a) => a.id !== id);
  persist();
  renderAll();
  toast(t('goals.deleted'), t('toast.undo'), () => {
    state.accounts = snapshot;
    persist();
    renderAll();
  });
}

/* ---------------- category budgets ---------------- */
function renderCatBudgets() {
  const list = $('cbList');
  if (!list) return;
  const states = C.catBudgetStates(state.catBudgets, state.entries, state.categories, new Date());
  list.innerHTML = states
    .map(
      (s) => `<li class="cb-row" data-cb="${esc(s.cat)}">
        <div class="cb-top">
          <span class="cb-name">${esc(s.name)}</span>
          <span class="cb-vals ${s.over ? 'is-over' : ''}">${esc(t('cb.spent').replace('{x}', fmtM(s.spent)).replace('{y}', fmtM(s.available)))}</span>
        </div>
        <span class="cb-bar ${s.over ? 'is-over' : ''}"><i style="width:${s.pct}%"></i></span>
        <div class="cb-foot">
          <span class="cb-note">${s.over ? esc(t('cb.over').replace('{x}', money(s.over))) : esc(t('cb.left').replace('{x}', money(s.remaining)))}${s.carry ? ` · ${esc(t('cb.carry').replace('{x}', money(s.carry)))}` : ''}</span>
          <span class="cb-acts">
            <label class="cb-roll"><input type="checkbox" data-act="roll" ${s.roll ? 'checked' : ''}> <span>${esc(t('cb.roll'))}</span></label>
            <button class="mini-link is-danger" type="button" data-act="del">${esc(t('sheet.delete'))}</button>
          </span>
        </div>
      </li>`,
    )
    .join('');
  $('cbEmpty').hidden = states.length > 0;
  const used = new Set(state.catBudgets.map((b) => b.cat));
  const free = state.categories.filter((c) => !used.has(c.id));
  const sel = $('cbCat');
  if (sel) {
    sel.innerHTML = free.length
      ? free.map((c) => `<option value="${esc(c.id)}">${esc(c.name)}</option>`).join('')
      : `<option value="">${esc(t('cb.allUsed'))}</option>`;
  }
  const note = $('cbNote');
  if (note) note.textContent = states.length ? fmt(states.length) : '';
}

function addCatBudget(ev) {
  ev.preventDefault();
  const cat = $('cbCat').value;
  const amount = C.parseMinor($('cbAmount').value);
  if (!cat) return;
  if (!amount) {
    toast(t('cb.needAmount'));
    $('cbAmount').focus();
    return;
  }
  const existing = state.catBudgets.find((b) => b.cat === cat);
  const roll = $('cbRoll').checked;
  if (existing) {
    existing.amount = amount;
    existing.roll = roll;
  } else {
    state.catBudgets.push({ cat, amount, start: C.monthKey(Date.now()), roll });
  }
  persist();
  $('cbAmount').value = '';
  renderAll();
  toast(t('cb.added'));
}

function setCatBudgetRoll(cat, roll) {
  const budget = state.catBudgets.find((b) => b.cat === cat);
  if (!budget) return;
  budget.roll = !!roll;
  persist();
  renderCatBudgets();
}

function removeCatBudget(cat) {
  const snapshot = state.catBudgets.slice();
  state.catBudgets = state.catBudgets.filter((b) => b.cat !== cat);
  persist();
  renderAll();
  toast(t('toast.deleted'), t('toast.undo'), () => {
    state.catBudgets = snapshot;
    persist();
    renderAll();
  });
}

/* ---------------- statement import ---------------- */
let impRows = null;
let impFileName = '';

function resetImport() {
  impRows = null;
  impFileName = '';
  if ($('impMap')) $('impMap').hidden = true;
  if ($('impPreview')) $('impPreview').innerHTML = '';
  if ($('impSummary')) $('impSummary').textContent = '';
  if ($('impNote')) $('impNote').textContent = '';
  if ($('impFile')) $('impFile').value = '';
}

function readImportFile(file) {
  const reader = new FileReader();
  reader.onload = () => {
    const rows = C.parseCsv(String(reader.result || ''));
    if (rows.length < 2) {
      toast(t('imp.empty'));
      return;
    }
    impRows = rows;
    impFileName = file.name;
    const map = C.guessColumnMap(rows[0]);
    const cols = rows[0].map((h, i) => `<option value="${i}">${esc(h || `#${i + 1}`)}</option>`).join('');
    const none = `<option value="-1">${esc(t('imp.none'))}</option>`;
    const fill = (id, value) => {
      const el = $(id);
      el.innerHTML = none + cols;
      el.value = String(value);
    };
    fill('impDate', map.date);
    fill('impAmount', map.amount);
    fill('impDebit', map.debit);
    fill('impCredit', map.credit);
    fill('impLabel', map.label);
    $('impAccount').innerHTML = C.spendableAccounts(state.accounts)
      .map((a) => `<option value="${esc(a.id)}">${esc(a.name)}</option>`)
      .join('');
    $('impAccount').value = activeAccount();
    $('impInvert').checked = false;
    $('impHeaderRow').checked = true;
    $('impMap').hidden = false;
    $('impNote').textContent = t('imp.fileNote').replace('{name}', impFileName);
    renderImportPreview();
  };
  reader.onerror = () => toast(t('imp.badFile'));
  reader.readAsText(file);
}

function importConfig() {
  return {
    rows: impRows || [],
    map: {
      date: Number($('impDate').value),
      amount: Number($('impAmount').value),
      debit: Number($('impDebit').value),
      credit: Number($('impCredit').value),
      label: Number($('impLabel').value),
    },
    hasHeader: $('impHeaderRow').checked,
    invert: $('impInvert').checked,
    account: $('impAccount').value || activeAccount(),
    defaultCat: '',
  };
}

function renderImportPreview() {
  if (!impRows) return;
  const cfg = importConfig();
  const summary = $('impSummary');
  const preview = $('impPreview');
  const go = $('impGo');
  if (cfg.map.date < 0) {
    summary.textContent = t('imp.needDate');
    preview.innerHTML = '';
    go.disabled = true;
    return;
  }
  if (cfg.map.amount < 0 && cfg.map.debit < 0 && cfg.map.credit < 0) {
    summary.textContent = t('imp.needAmount');
    preview.innerHTML = '';
    go.disabled = true;
    return;
  }
  const built = C.buildStatementItems(cfg);
  const { fresh, dup } = C.importDuplicates(built.items, state.entries);
  summary.textContent = t('imp.summary')
    .replace('{n}', fmt(fresh.length))
    .replace('{d}', fmt(dup))
    .replace('{s}', fmt(built.skipped));
  go.disabled = fresh.length === 0;
  go.textContent = t('imp.go').replace('{n}', fmt(fresh.length));
  preview.innerHTML = fresh
    .slice(0, 6)
    .map(
      (it) => `<li class="imp-row">
        <span class="imp-date">${esc(C.dayKey(it.ts))}</span>
        <span class="imp-label">${esc(it.label || '—')}</span>
        <span class="imp-amt ${it.type === 'in' ? 'is-in' : 'is-out'}">${esc(fmtM(it.amount))}</span>
      </li>`,
    )
    .join('');
}

function doImport() {
  if (!impRows) return;
  const cfg = importConfig();
  const built = C.buildStatementItems(cfg);
  const { fresh } = C.importDuplicates(built.items, state.entries);
  if (!fresh.length) {
    toast(t('imp.empty'));
    return;
  }
  const before = state.entries.map((e) => ({ ...e }));
  const created = fresh.map((it) => {
    const entry = { id: C.makeId(), type: it.type, amount: it.amount, label: it.label, ts: it.ts, account: it.account };
    if (it.cat) entry.cat = it.cat;
    return entry;
  });
  state.entries = state.entries.concat(created).sort((a, b) => b.ts - a.ts);
  persist();
  const count = created.length;
  resetImport();
  renderAll();
  toast(t('imp.done').replace('{n}', fmt(count)), t('toast.undo'), () => {
    state.entries = before;
    persist();
    renderAll();
  });
}

/* ---------------- PIN lock ---------------- */
const LOCK_KEY = 'khazna.lock';
const LOCK_BACKGROUND_MS = 5 * 60000;

let lockRecord = null;
let lockBuffer = '';
let lockFails = 0;
let lockUntil = 0;
let lockMode = 'unlock';
let hiddenAt = 0;

function readLock() {
  try {
    const raw = localStorage.getItem(LOCK_KEY);
    if (!raw) return null;
    const rec = JSON.parse(raw);
    if (!rec || !rec.salt || !rec.hash) return null;
    if (!rec.len) rec.len = 4;
    return rec;
  } catch (err) {
    return null;
  }
}

function writeLock(rec) {
  try {
    if (rec) localStorage.setItem(LOCK_KEY, JSON.stringify(rec));
    else localStorage.removeItem(LOCK_KEY);
  } catch (err) {
    /* storage blocked: the lock simply stays off for this session */
  }
}

function renderLockCard() {
  const on = !!lockRecord;
  if ($('lockState')) $('lockState').textContent = on ? t('lock.on') : t('lock.off');
  if ($('lockEnable')) $('lockEnable').hidden = on;
  if ($('lockChange')) $('lockChange').hidden = !on;
  if ($('lockDisable')) $('lockDisable').hidden = !on;
  if ($('lockSetup')) $('lockSetup').hidden = true;
  if ($('lockNote')) $('lockNote').textContent = on ? t('lock.autoNote') : '';
}

function openLockSetup() {
  $('lockSetup').hidden = false;
  $('lockPin').value = '';
  $('lockPin2').value = '';
  $('lockPin').focus();
}

async function saveLockPin() {
  const pin = C.validPin($('lockPin').value);
  const again = C.normalizePin($('lockPin2').value);
  if (!pin) {
    toast(t('lock.weak'));
    return;
  }
  if (pin !== again) {
    toast(t('lock.mismatch'));
    return;
  }
  lockRecord = await C.hashPin(pin, null);
  lockRecord.len = pin.length;
  writeLock(lockRecord);
  $('lockPin').value = '';
  $('lockPin2').value = '';
  renderLockCard();
  toast(t('lock.saved'));
}

function renderLockPad() {
  const pad = $('lockPad');
  if (!pad) return;
  const arabic = digits() !== 'latin';
  const show = (n) => (arabic ? String(n).replace(/\d/g, (d) => '٠١٢٣٤٥٦٧٨٩'[Number(d)]) : String(n));
  pad.querySelectorAll('button[data-key]').forEach((btn) => {
    const key = btn.dataset.key;
    if (/^\d$/.test(key)) btn.textContent = show(key);
  });
}

function renderLockDots() {
  const need = (lockRecord && lockRecord.len) || 4;
  $('lockDots').innerHTML = Array.from({ length: need }, (_, i) => `<span class="lock-dot ${i < lockBuffer.length ? 'is-on' : ''}"></span>`).join('');
}

function showLock(message) {
  lockBuffer = '';
  renderLockDots();
  const err = $('lockErr');
  err.textContent = message || '';
  err.classList.toggle('is-hint', !!message && message !== t('lock.wrong'));
  $('lockRecover').hidden = true;
  const screen = $('lockScreen');
  screen.hidden = false;
  document.body.classList.add('is-locked');
  requestAnimationFrame(() => screen.classList.add('is-on'));
}

function hideLock() {
  const screen = $('lockScreen');
  screen.classList.remove('is-on');
  screen.hidden = true;
  document.body.classList.remove('is-locked');
  lockBuffer = '';
  lockMode = 'unlock';
}

async function submitPin() {
  if (!lockRecord) {
    hideLock();
    return;
  }
  const now = Date.now();
  if (now < lockUntil) {
    $('lockErr').textContent = t('lock.wait').replace('{n}', Math.ceil((lockUntil - now) / 1000));
    lockBuffer = '';
    renderLockDots();
    return;
  }
  const ok = await C.verifyPin(lockBuffer, lockRecord);
  if (!ok) {
    lockFails += 1;
    lockBuffer = '';
    renderLockDots();
    $('lockErr').textContent = t('lock.wrong');
    const screen = $('lockScreen');
    screen.classList.add('is-shake');
    setTimeout(() => screen.classList.remove('is-shake'), 420);
    if (lockFails >= 5) {
      const wait = Math.min(300, 30 * Math.pow(2, Math.floor((lockFails - 5) / 2)));
      lockUntil = Date.now() + wait * 1000;
      $('lockErr').textContent = t('lock.wait').replace('{n}', wait);
    }
    return;
  }
  lockFails = 0;
  lockUntil = 0;
  if (lockMode === 'disable') {
    lockRecord = null;
    writeLock(null);
    hideLock();
    renderLockCard();
    toast(t('lock.removed'));
    return;
  }
  hideLock();
}

function padPress(key) {
  if (Date.now() < lockUntil) {
    $('lockErr').textContent = t('lock.wait').replace('{n}', Math.ceil((lockUntil - Date.now()) / 1000));
    return;
  }
  if (key === 'del') {
    lockBuffer = lockBuffer.slice(0, -1);
    renderLockDots();
    return;
  }
  const need = (lockRecord && lockRecord.len) || 4;
  if (lockBuffer.length >= need) return;
  lockBuffer += String(key);
  renderLockDots();
  if (lockBuffer.length === need) submitPin();
}

function armLockErase() {
  const btn = $('lockErase');
  if (!btn.classList.contains('is-armed')) {
    btn.classList.add('is-armed');
    btn.textContent = t('lock.eraseArmed');
    setTimeout(() => {
      if (btn.classList.contains('is-armed')) {
        btn.classList.remove('is-armed');
        btn.textContent = t('lock.erase');
      }
    }, 5000);
    return;
  }
  state = C.defaultState();
  state.prefs.lang = lang;
  lockRecord = null;
  writeLock(null);
  persist();
  btn.classList.remove('is-armed');
  btn.textContent = t('lock.erase');
  hideLock();
  renderAll();
  renderLockCard();
  toast(t('toast.erased'));
}

function restoreFromLock(file) {
  const reader = new FileReader();
  reader.onload = () => {
    const result = C.readBackup(String(reader.result));
    if (!result.ok) {
      const why = t(`why.${result.reason}`) || t('toast.badFile');
      $('lockErr').textContent = t('toast.importWhy').replace('{why}', why);
      return;
    }
    state = result.state;
    lockRecord = null;
    writeLock(null);
    persist();
    hideLock();
    renderAll();
    renderLockCard();
    toast(t('toast.imported'));
  };
  reader.onerror = () => {
    $('lockErr').textContent = t('toast.badFile');
  };
  reader.readAsText(file);
}

function init() {
  applyLang();
  buildRingTicks();
  renderAll();
  setSeg($('typeSeg'), 0);
  setSeg($('periodSeg'), 0);
  updateParseHint();

  document.querySelectorAll('.tab').forEach((tb) => {
    tb.addEventListener('click', () => setView(tb.dataset.tab));
  });

  const cta = $('ringCta');
  if (cta) {
    cta.addEventListener('click', () => {
      setView('budget');
      setTimeout(() => $('budgetDay').focus(), 260);
    });
  }

  $('acctStrip').addEventListener('click', (ev) => {
    const add = ev.target.closest('#acctAddBtn');
    if (add) {
      openAcctSheet();
      setTimeout(() => $('newAcctName').focus(), 280);
      return;
    }
    const chip = ev.target.closest('.acct-chip');
    if (!chip || !chip.dataset.acct) return;
    state.prefs.account = chip.dataset.acct;
    persist();
    renderAccounts();
    updateParseHint();
  });

  $('acctSheetClose').addEventListener('click', closeAcctSheet);
  $('acctSheet').addEventListener('click', (ev) => {
    if (ev.target.dataset.aclose) closeAcctSheet();
  });
  $('addAcctForm').addEventListener('submit', (ev) => {
    ev.preventDefault();
    addAccount($('newAcctName').value);
  });
  $('acctSheetTransfer').addEventListener('click', () => {
    closeAcctSheet();
    setTimeout(() => openXfer(null), 200);
  });
  $('transferBtn').addEventListener('click', () => openXfer(null));

  $('xferClose').addEventListener('click', closeXfer);
  $('xferWrap').addEventListener('click', (ev) => {
    if (ev.target.dataset.xclose) closeXfer();
  });
  $('xferSave').addEventListener('click', saveXfer);
  $('xferDelete').addEventListener('click', deleteXfer);

  $('heroBudgetBtn').addEventListener('click', () => {
    setView('budget');
    setTimeout(() => $('budgetDay').focus(), 260);
  });

  $('typeSeg').addEventListener('click', (ev) => {
    const btn = ev.target.closest('.seg-btn');
    if (!btn) return;
    entryType = btn.dataset.type;
    setSeg($('typeSeg'), entryType === 'in' ? 1 : 0);
    updateParseHint();
  });

  $('entryForm').addEventListener('submit', (ev) => {
    ev.preventDefault();
    submitEntry();
  });
  $('smartInput').addEventListener('input', updateParseHint);
  $('catRow').addEventListener('click', (ev) => {
    const btn = ev.target.closest('.cat');
    if (!btn) return;
    state.prefs.cat = btn.dataset.cat || '';
    persist();
    renderCategories();
  });

  $('chips').addEventListener('click', (ev) => {
    const chip = ev.target.closest('.chip');
    if (!chip) return;
    const input = $('smartInput');
    if (chip.dataset.fill) {
      input.value = chip.dataset.fill;
      input.focus();
      input.setSelectionRange(input.value.length, input.value.length);
      updateParseHint();
      return;
    }
    const { amount } = C.parseEntry(input.value);
    const label = chip.dataset.label;
    input.value = amount ? `${C.formatMinor(C.toMinor(amount), 'latin')} ${label}` : label;
    input.focus();
    input.setSelectionRange(input.value.length, input.value.length);
    updateParseHint();
  });

  const rowClick = (ev) => {
    const row = ev.target.closest('.row');
    if (!row || !row.dataset.id) return;
    const entry = state.entries.find((e) => e.id === row.dataset.id);
    if (entry && entry.type === 'transfer') openXfer(entry.id);
    else openSheet(row.dataset.id);
  };
  $('todayRows').addEventListener('click', rowClick);
  $('logGroups').addEventListener('click', rowClick);

  $('logSearch').addEventListener('input', renderLog);

  $('periodSeg').addEventListener('click', (ev) => {
    const btn = ev.target.closest('.seg-btn');
    if (!btn) return;
    period = btn.dataset.period;
    setSeg($('periodSeg'), ['day', 'week', 'month'].indexOf(period));
    renderPeriods();
  });

  $('sheetClose').addEventListener('click', closeSheet);
  $('sheetWrap').addEventListener('click', (ev) => {
    if (ev.target.dataset.close) closeSheet();
  });
  $('editTypeSeg').addEventListener('click', (ev) => {
    const btn = ev.target.closest('.seg-btn');
    if (!btn) return;
    editingType = btn.dataset.type;
    setSeg($('editTypeSeg'), editingType === 'in' ? 1 : 0);
  });
  $('editSave').addEventListener('click', saveSheet);
  $('editDelete').addEventListener('click', deleteEntry);
  $('splitToggle').addEventListener('click', toggleSplit);
  $('addPartBtn').addEventListener('click', addPart);
  $('splitList').addEventListener('input', (ev) => {
    const el = ev.target.closest('.split-amt');
    if (!el) return;
    const i = Number(el.dataset.i);
    if (!editingParts || !editingParts[i]) return;
    const parsed = C.parseAmount(el.value);
    editingParts[i].amount = parsed == null ? null : C.toMinor(parsed);
    renderSplitNote();
  });
  $('splitList').addEventListener('change', (ev) => {
    const el = ev.target.closest('.split-cat');
    if (!el) return;
    const i = Number(el.dataset.i);
    if (editingParts && editingParts[i]) editingParts[i].cat = el.value;
  });
  $('splitList').addEventListener('click', (ev) => {
    const del = ev.target.closest('.split-del');
    if (!del || !editingParts) return;
    if (editingParts.length <= 2) {
      toggleSplit();
      return;
    }
    editingParts.splice(Number(del.dataset.i), 1);
    renderSplitUI();
  });
  $('tagPick').addEventListener('click', (ev) => {
    const chip = ev.target.closest('.tag-chip');
    if (chip) toggleTag(chip.dataset.tag);
  });
  $('tagAddForm').addEventListener('submit', (ev) => {
    ev.preventDefault();
    addTagFromInput();
  });
  $('dueList').addEventListener('click', (ev) => {
    const btn = ev.target.closest('button[data-act]');
    if (!btn) return;
    if (btn.dataset.act === 'post') postRule(btn.dataset.id);
    else skipRule(btn.dataset.id);
  });
  $('ruleList').addEventListener('click', (ev) => {
    const btn = ev.target.closest('button[data-act="del"]');
    if (btn) deleteRule(btn.dataset.id);
  });
  $('ruleForm').addEventListener('submit', addRule);
  $('reconAcct').addEventListener('change', renderRecon);
  $('reconStatement').addEventListener('input', renderReconGap);
  $('reconList').addEventListener('click', (ev) => {
    const btn = ev.target.closest('.recon-check');
    if (btn) clearEntry(btn.dataset.id);
  });
  $('reconSave').addEventListener('click', saveRecon);
  $('exportCsvBtn').addEventListener('click', exportCsv);
  $('ruleDate').value = C.dayKey(Date.now());
  $('tagFilter').addEventListener('click', (ev) => {
    const chip = ev.target.closest('.tag-chip');
    if (!chip) return;
    tagFilter = chip.dataset.tag || '';
    renderTagFilter();
    renderLog();
  });

  bindBudgetInput('budgetDay', 'day');
  bindBudgetInput('budgetWeek', 'week');
  bindBudgetInput('budgetMonth', 'month');

  $('langSeg').addEventListener('click', (ev) => {
    const btn = ev.target.closest('.seg-btn');
    if (!btn || btn.dataset.lang === lang) return;
    lang = btn.dataset.lang;
    state.prefs.lang = lang;
    persist();
    applyLang();
    document.querySelectorAll('.hero-amount,.mini-v,.stat-v').forEach((el) => { el.dataset.v = '0'; });
    renderAll();
    updateParseHint();
  });

  $('digitsSeg').addEventListener('click', (ev) => {
    const btn = ev.target.closest('.seg-btn');
    if (!btn) return;
    state.prefs.digits = btn.dataset.digits;
    persist();
    setSeg($('digitsSeg'), state.prefs.digits === 'latin' ? 1 : 0);
    document.querySelectorAll('.hero-amount,.mini-v,.stat-v').forEach((el) => { el.dataset.v = '0'; });
    renderAll();
    updateParseHint();
  });

  $('exportBtn').addEventListener('click', exportData);
  $('importBtn').addEventListener('click', () => $('importFile').click());
  $('importFile').addEventListener('change', (ev) => {
    const file = ev.target.files && ev.target.files[0];
    if (file) importData(file);
    ev.target.value = '';
  });
  $('resetBtn').addEventListener('click', () => {
    const btn = $('resetBtn');
    if (!btn.classList.contains('is-armed')) {
      btn.classList.add('is-armed');
      btn.textContent = t('data.resetArmed');
      setTimeout(() => {
        if (btn.classList.contains('is-armed')) {
          btn.classList.remove('is-armed');
          btn.textContent = t('data.reset');
        }
      }, 5000);
      return;
    }
    const snapshot = JSON.parse(JSON.stringify(state));
    state = C.defaultState();
    state.prefs.lang = lang;
    persist();
    btn.classList.remove('is-armed');
    btn.textContent = t('data.reset');
    renderAll();
    toast(t('toast.erased'), t('toast.undo'), () => {
      state = snapshot;
      persist();
      renderAll();
    });
  });

  /* savings goals */
  $('goalForm').addEventListener('submit', addGoal);
  $('goalList').addEventListener('click', (ev) => {
    const btn = ev.target.closest('button[data-act]');
    const row = ev.target.closest('.goal-row');
    if (!btn || !row) return;
    if (btn.dataset.act === 'put') openXfer(null, row.dataset.goal);
    else deleteGoal(row.dataset.goal);
  });

  /* category budgets */
  $('cbForm').addEventListener('submit', addCatBudget);
  $('cbList').addEventListener('click', (ev) => {
    const row = ev.target.closest('.cb-row');
    const del = ev.target.closest('button[data-act="del"]');
    if (row && del) removeCatBudget(row.dataset.cb);
  });
  $('cbList').addEventListener('change', (ev) => {
    const box = ev.target.closest('input[data-act="roll"]');
    const row = ev.target.closest('.cb-row');
    if (box && row) setCatBudgetRoll(row.dataset.cb, box.checked);
  });

  /* statement import */
  $('impPick').addEventListener('click', () => $('impFile').click());
  $('impFile').addEventListener('change', (ev) => {
    const file = ev.target.files && ev.target.files[0];
    if (file) readImportFile(file);
  });
  ['impDate', 'impAmount', 'impDebit', 'impCredit', 'impLabel', 'impInvert', 'impHeaderRow', 'impAccount'].forEach((id) => {
    $(id).addEventListener('change', renderImportPreview);
  });
  $('impGo').addEventListener('click', doImport);

  /* PIN lock */
  lockRecord = readLock();
  renderLockCard();
  $('lockEnable').addEventListener('click', openLockSetup);
  $('lockChange').addEventListener('click', openLockSetup);
  $('lockSave').addEventListener('click', saveLockPin);
  $('lockDisable').addEventListener('click', () => {
    lockMode = 'disable';
    showLock(t('lock.confirmOff'));
  });
  $('lockPad').addEventListener('click', (ev) => {
    const btn = ev.target.closest('button[data-key]');
    if (btn) padPress(btn.dataset.key);
  });
  $('lockForgot').addEventListener('click', () => {
    $('lockRecover').hidden = false;
  });
  $('lockErase').addEventListener('click', armLockErase);
  $('lockRestoreBtn').addEventListener('click', () => $('lockRestoreFile').click());
  $('lockRestoreFile').addEventListener('change', (ev) => {
    const file = ev.target.files && ev.target.files[0];
    if (file) restoreFromLock(file);
    ev.target.value = '';
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      hiddenAt = Date.now();
      return;
    }
    if (lockRecord && hiddenAt && Date.now() - hiddenAt > LOCK_BACKGROUND_MS) showLock('');
    hiddenAt = 0;
  });
  if (lockRecord) showLock(t('lock.enter'));

  try {
    maybeAskPersistence();
  } catch (err) {
    /* storage unavailable; the app still runs in memory */
  }

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('sw.js').catch(() => {});
    });
  }
}

init();
