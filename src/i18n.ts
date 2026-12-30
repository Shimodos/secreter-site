// Every text of the site. English defines the shape; the other languages must provide the same keys.
// Nothing here may promise more than the app does: see README.md of the app for what is true.

export type Lang = 'en' | 'uk' | 'ru';
export type Page = '' | 'privacy';

export const LANGS: Lang[] = ['en', 'uk', 'ru'];

/** Where the site is served from: empty at the root of a domain, `/secreter-site` on GitHub Pages. */
export const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Path of a page in a language: English lives at the root, the others under /uk and /ru. */
export function pathFor(lang: Lang, page: Page): string {
  const prefix = BASE + (lang === 'en' ? '' : `/${lang}`);
  return page ? `${prefix}/${page}/` : `${prefix}/`;
}

const en = {
  htmlLang: 'en',
  langName: 'English',
  dateLocale: 'en-US',

  meta: {
    title: 'Secreter — an encrypted scanner for your documents, front and back',
    description:
      'Scan ID cards, licences and passports with both sides kept together. Encrypted on your phone, opened by your fingerprint, never sent anywhere. For Android and iPhone.',
    privacyTitle: 'Privacy policy — Secreter',
    privacyDescription: 'Secreter collects nothing: what the app stores, where, and what leaves the phone.',
  },

  nav: { features: 'Inside', how: 'How it works', limits: 'Limits', faq: 'Questions', privacy: 'Privacy' },

  hero: {
    eyebrow: 'Documents under lock',
    title: ['Both sides.', 'One vault.', 'No cloud.'],
    lead: 'Secreter scans your ID card, licence or passport, keeps the front and the back together, and encrypts them on the phone. It opens with your fingerprint or face, and with nothing else.',
    soon: 'Coming soon',
    play: 'Google Play',
    store: 'App Store',
    note: 'Android 11 and later · iOS 17 and later · iPad and tablets',
    flip: 'Turn the card over',
    front: 'Front',
    back: 'Back',
    specimen: 'A drawn specimen, not a real document',
    cta: 'See how it is built',
    stats: [
      { n: '0', l: 'bytes sent' },
      { n: '256', l: 'bit key, AES-GCM' },
      { n: '2', l: 'sides, one document' },
    ],
  },

  build: {
    title: 'Built to keep things in',
    lead: 'Scroll: the drawing turns into the app.',
    heading: 'Documents',
    docs: ['ID card', 'Passport', 'Driving licence'],
    sides: '2 sides',
    scan: 'Scan a document',
    notes: [
      { tag: 'Key', text: 'Held by the secure hardware of the phone' },
      { tag: 'Files', text: 'AES-256-GCM, each one apart' },
      { tag: 'Network', text: 'No permission to use it' },
      { tag: 'Screen', text: 'Numbers hidden, screenshots blocked' },
    ],
  },

  inside: {
    title: 'What is inside',
    sides: {
      title: 'A card has two sides',
      text: 'Scan the front and the app asks you to turn the card over. A missing back is pointed out. Both sides stay one document: tap to flip, or see them side by side on a tablet.',
    },
    crypto: {
      title: 'Encrypted, each file',
      text: 'AES-256-GCM for every scan and every text. The key lives in the secure hardware of the phone and answers only to your fingerprint, face or screen lock.',
      label: 'vault / images',
    },
    offline: {
      title: 'It cannot go online',
      text: 'No account, no server, no analytics, no ads. The Android app does not even hold the permission to use the network.',
      stat: '0',
      unit: 'bytes sent',
    },
    mark: {
      title: 'A copy for one purpose',
      text: 'When somebody needs a copy, write who it is for. The words are burnt across the scan, with the date, and the copy is hard to use for anything else.',
      label: 'Mark on the copy',
      sample: 'For flat rental only',
    },
    backup: {
      title: 'A backup that is yours',
      text: 'One encrypted file under your own password. Keep it where you like. Android and iPhone read the same file.',
    },
    shots: {
      title: 'Nothing over the shoulder',
      text: 'Numbers are hidden until you ask. The list shows covers, not scans. On Android screenshots are blocked; on iPhone the app hides itself in the app switcher.',
    },
    every: {
      title: 'Made for each screen',
      text: 'Phones, tablets and foldables, dark theme, large text, English, Ukrainian, Russian, Spanish and German.',
    },
  },

  how: {
    title: 'Three steps',
    steps: [
      { title: 'Scan the front', text: 'Fit the card into the frame. The app finds its edges; you check the corners.' },
      { title: 'Turn it over', text: 'The app waits for the back. No back on this document? Say so, and it stops asking.' },
      { title: 'Lock', text: 'Leave the app and the vault closes. The photos never passed through your gallery.' },
    ],
  },

  limits: {
    title: 'What it does not protect from',
    lead: 'A vault that claims to protect from everything protects from nothing. These are the edges of this one.',
    items: [
      { title: 'A shared copy is an ordinary file', text: 'Once a PDF leaves the app, it is as safe as the place you sent it to. The mark across it is there for that reason.' },
      { title: 'Switching the screen lock off destroys the key', text: 'The phone itself deletes it. Only your backup brings the documents back, and the app tells you so before it happens.' },
      { title: 'A forgotten backup password is gone', text: 'There is no server, so there is nobody to reset it.' },
      { title: 'A phone somebody else controls', text: 'A rooted, jailbroken or infected phone can show anything to anyone. No app can fix that.' },
    ],
  },

  faq: {
    title: 'Questions',
    items: [
      { q: 'Can I install it today?', a: 'Not from the stores yet. The first version is being tested on real phones and real cards.' },
      { q: 'What if I lose my phone?', a: 'The scans on it stay encrypted. You get them back on a new phone from your backup file and its password. Without a backup they are lost, which is why the app reminds you to make one.' },
      { q: 'Can I move from Android to iPhone, or back?', a: 'Yes. Both apps write and read the same backup file.' },
      { q: 'Does it read the text of a document?', a: 'Not yet. Reading the machine-readable lines of passports and ID cards on the phone, to fill in the number and the expiry date, is planned.' },
      { q: 'Who can see my documents?', a: 'Whoever can unlock your phone with your fingerprint, face or screen lock. Nobody else, and not us: we have no copy.' },
    ],
  },

  footer: { line: 'Scans stay on your phone.', rights: 'Secreter' },

  privacy: {
    title: 'Privacy policy',
    updated: 'In force from 29 December 2026',
    short: 'Short version: Secreter collects nothing. There is no server to collect it.',
    sections: [
      { title: 'What the app stores', text: 'Scans of your documents and the texts you add to them: names, numbers, expiry dates, notes. They are stored only on your device, encrypted with AES-256-GCM. The key is held by the secure hardware of the device and opens with your biometric or screen lock.' },
      { title: 'What leaves the device', text: 'Nothing, unless you send it. A PDF copy leaves when you share it, and a backup file leaves when you save it somewhere. The backup is encrypted under your password; the PDF copy is not encrypted.' },
      { title: 'What we receive', text: 'Nothing. The app has no account, no analytics, no advertising and no crash reporting of its own. The Android app does not request access to the network.' },
      { title: 'Permissions', text: 'Camera, to scan documents: photos go straight into the vault and are not saved to the gallery. Biometrics, to open the vault: the fingerprint or face is checked by the system, and the app never sees it.' },
      { title: 'System backups', text: 'The vault is excluded from the cloud backup and device transfer of Android and from iCloud backup, so the encrypted files do not leave the device that way either.' },
      { title: 'Deleting your data', text: 'Delete a document in the app, or remove the app: everything it stored is removed with it.' },
      { title: 'This website', text: 'The site uses no cookies and no analytics. Its hosting provider may keep ordinary server logs.' },
    ],
  },
};

type Texts = typeof en;

const uk: Texts = {
  htmlLang: 'uk',
  langName: 'Українська',
  dateLocale: 'uk-UA',

  meta: {
    title: 'Secreter — зашифрований сканер документів, лице і зворот',
    description:
      'Скануйте ID-картки, посвідчення та паспорти так, щоб обидва боки були разом. Усе зашифровано на телефоні, відкривається вашим відбитком і нікуди не надсилається. Для Android та iPhone.',
    privacyTitle: 'Політика конфіденційності — Secreter',
    privacyDescription: 'Secreter нічого не збирає: що зберігає застосунок, де, і що залишає телефон.',
  },

  nav: { features: 'Що всередині', how: 'Як це працює', limits: 'Межі', faq: 'Питання', privacy: 'Конфіденційність' },

  hero: {
    eyebrow: 'Документи під замком',
    title: ['Обидва боки.', 'Один сейф.', 'Без хмари.'],
    lead: 'Secreter сканує ID-картку, посвідчення чи паспорт, тримає лице і зворот разом та шифрує їх на телефоні. Відкривається вашим відбитком або обличчям, і більше нічим.',
    soon: 'Незабаром',
    play: 'Google Play',
    store: 'App Store',
    note: 'Android 11 і новіші · iOS 17 і новіші · iPad та планшети',
    flip: 'Перевернути картку',
    front: 'Лице',
    back: 'Зворот',
    specimen: 'Намальований зразок, не справжній документ',
    cta: 'Як це влаштовано',
    stats: [
      { n: '0', l: 'байтів надіслано' },
      { n: '256', l: 'біт — ключ AES-GCM' },
      { n: '2', l: 'боки, один документ' },
    ],
  },

  build: {
    title: 'Зроблено, щоб нічого не виходило назовні',
    lead: 'Гортайте: креслення стає застосунком.',
    heading: 'Документи',
    docs: ['ID-картка', 'Паспорт', 'Водійське посвідчення'],
    sides: '2 боки',
    scan: 'Сканувати документ',
    notes: [
      { tag: 'Ключ', text: 'Зберігає захищене залізо телефона' },
      { tag: 'Файли', text: 'AES-256-GCM, кожен окремо' },
      { tag: 'Мережа', text: 'Немає дозволу нею користуватися' },
      { tag: 'Екран', text: 'Номери приховано, знімки заблоковано' },
    ],
  },

  inside: {
    title: 'Що всередині',
    sides: {
      title: 'У картки два боки',
      text: 'Відскануйте лице, і застосунок попросить перевернути картку. Якщо звороту бракує, він про це скаже. Обидва боки лишаються одним документом: торкніться, щоб перевернути, або дивіться їх поруч на планшеті.',
    },
    crypto: {
      title: 'Зашифровано, кожен файл',
      text: 'AES-256-GCM для кожного скану і кожного тексту. Ключ живе в захищеному модулі телефона і слухається тільки вашого відбитка, обличчя або блокування екрана.',
      label: 'vault / images',
    },
    offline: {
      title: 'Він не може вийти в мережу',
      text: 'Без облікового запису, сервера, аналітики й реклами. Застосунок для Android навіть не має дозволу на доступ до мережі.',
      stat: '0',
      unit: 'байтів надіслано',
    },
    mark: {
      title: 'Копія для однієї мети',
      text: 'Коли комусь потрібна копія, напишіть, для кого вона. Слова разом із датою лягають упоперек скану, і використати копію для чогось іншого важко.',
      label: 'Позначка на копії',
      sample: 'Лише для оренди квартири',
    },
    backup: {
      title: 'Резервна копія, яка ваша',
      text: 'Один зашифрований файл під вашим паролем. Зберігайте його де завгодно. Android та iPhone читають той самий файл.',
    },
    shots: {
      title: 'Ніхто не підгляне',
      text: 'Номери приховані, доки ви не попросите. У списку обкладинки, а не скани. На Android знімки екрана заборонені; на iPhone застосунок ховає себе в перемикачі застосунків.',
    },
    every: {
      title: 'Для кожного екрана',
      text: 'Телефони, планшети й складані пристрої, темна тема, великий шрифт, українська, англійська, російська, іспанська та німецька.',
    },
  },

  how: {
    title: 'Три кроки',
    steps: [
      { title: 'Відскануйте лице', text: 'Розмістіть картку в рамці. Застосунок знайде її краї, а ви перевірите кути.' },
      { title: 'Переверніть', text: 'Застосунок чекає на зворот. У документа немає звороту? Скажіть, і він більше не питатиме.' },
      { title: 'Замкніть', text: 'Вийдіть із застосунку, і сейф закриється. Фото не проходили через вашу галерею.' },
    ],
  },

  limits: {
    title: 'Від чого він не захищає',
    lead: 'Сейф, який обіцяє захистити від усього, не захищає ні від чого. Ось межі цього.',
    items: [
      { title: 'Надіслана копія — звичайний файл', text: 'Щойно PDF залишив застосунок, він захищений рівно настільки, наскільки захищене місце, куди ви його надіслали. Саме тому на ньому позначка.' },
      { title: 'Вимкнення блокування екрана знищує ключ', text: 'Його видаляє сам телефон. Документи поверне тільки резервна копія, і застосунок попереджає про це заздалегідь.' },
      { title: 'Забутий пароль резервної копії втрачено', text: 'Сервера немає, тож скинути пароль нікому.' },
      { title: 'Телефон, яким керує хтось інший', text: 'Зламаний або заражений телефон може показати що завгодно кому завгодно. Жоден застосунок цього не виправить.' },
    ],
  },

  faq: {
    title: 'Питання',
    items: [
      { q: 'Чи можна встановити вже сьогодні?', a: 'З магазинів ще ні. Першу версію перевіряють на справжніх телефонах і справжніх картках.' },
      { q: 'Що, як я загублю телефон?', a: 'Скани на ньому залишаться зашифрованими. На новому телефоні ви повернете їх із файлу резервної копії та його пароля. Без копії вони втрачені, тому застосунок нагадує її зробити.' },
      { q: 'Чи можна перейти з Android на iPhone або назад?', a: 'Так. Обидва застосунки пишуть і читають той самий файл резервної копії.' },
      { q: 'Чи читає він текст документа?', a: 'Ще ні. Заплановано читати машинозчитувані рядки паспортів та ID-карток просто на телефоні, щоб заповнювати номер і термін дії.' },
      { q: 'Хто може побачити мої документи?', a: 'Той, хто може розблокувати ваш телефон вашим відбитком, обличчям або блокуванням екрана. Більше ніхто, і ми теж: у нас немає копії.' },
    ],
  },

  footer: { line: 'Скани залишаються на вашому телефоні.', rights: 'Secreter' },

  privacy: {
    title: 'Політика конфіденційності',
    updated: 'Чинна з 29 грудня 2026 року',
    short: 'Коротко: Secreter нічого не збирає. Немає сервера, який міг би це збирати.',
    sections: [
      { title: 'Що зберігає застосунок', text: 'Скани ваших документів і тексти, які ви до них додаєте: назви, номери, терміни дії, нотатки. Вони зберігаються тільки на вашому пристрої, зашифровані AES-256-GCM. Ключ тримає захищений модуль пристрою, і відкривається він вашою біометрією або блокуванням екрана.' },
      { title: 'Що залишає пристрій', text: 'Нічого, якщо ви самі цього не надішлете. PDF-копія залишає пристрій, коли ви нею ділитеся, а файл резервної копії — коли ви його кудись зберігаєте. Резервна копія зашифрована вашим паролем; PDF-копія не зашифрована.' },
      { title: 'Що отримуємо ми', text: 'Нічого. У застосунку немає облікового запису, аналітики, реклами та власних звітів про збої. Застосунок для Android не запитує доступу до мережі.' },
      { title: 'Дозволи', text: 'Камера — щоб сканувати документи: фото потрапляють одразу до сейфа і не зберігаються в галереї. Біометрія — щоб відкривати сейф: відбиток чи обличчя перевіряє система, застосунок їх не бачить.' },
      { title: 'Системні резервні копії', text: 'Сейф виключено з хмарного резервного копіювання та перенесення між пристроями Android і з резервної копії iCloud, тож зашифровані файли не залишають пристрій і цим шляхом.' },
      { title: 'Видалення даних', text: 'Видаліть документ у застосунку або видаліть застосунок: усе, що він зберігав, зникне разом із ним.' },
      { title: 'Цей сайт', text: 'Сайт не використовує cookie та аналітику. Хостинг-провайдер може вести звичайні журнали сервера.' },
    ],
  },
};

const ru: Texts = {
  htmlLang: 'ru',
  langName: 'Русский',
  dateLocale: 'ru-RU',

  meta: {
    title: 'Secreter — зашифрованный сканер документов, лицо и оборот',
    description:
      'Сканируйте ID-карты, права и паспорта так, чтобы обе стороны были вместе. Всё зашифровано на телефоне, открывается вашим отпечатком и никуда не отправляется. Для Android и iPhone.',
    privacyTitle: 'Политика конфиденциальности — Secreter',
    privacyDescription: 'Secreter ничего не собирает: что хранит приложение, где, и что покидает телефон.',
  },

  nav: { features: 'Что внутри', how: 'Как это работает', limits: 'Границы', faq: 'Вопросы', privacy: 'Конфиденциальность' },

  hero: {
    eyebrow: 'Документы под замком',
    title: ['Обе стороны.', 'Один сейф.', 'Без облака.'],
    lead: 'Secreter сканирует ID-карту, права или паспорт, держит лицо и оборот вместе и шифрует их на телефоне. Открывается вашим отпечатком или лицом, и больше ничем.',
    soon: 'Скоро',
    play: 'Google Play',
    store: 'App Store',
    note: 'Android 11 и новее · iOS 17 и новее · iPad и планшеты',
    flip: 'Перевернуть карту',
    front: 'Лицо',
    back: 'Оборот',
    specimen: 'Нарисованный образец, не настоящий документ',
    cta: 'Как это устроено',
    stats: [
      { n: '0', l: 'байт отправлено' },
      { n: '256', l: 'бит — ключ AES-GCM' },
      { n: '2', l: 'стороны, один документ' },
    ],
  },

  build: {
    title: 'Сделано, чтобы ничего не выходило наружу',
    lead: 'Листайте: чертёж становится приложением.',
    heading: 'Документы',
    docs: ['ID-карта', 'Паспорт', 'Водительские права'],
    sides: '2 стороны',
    scan: 'Сканировать документ',
    notes: [
      { tag: 'Ключ', text: 'Хранит защищённое железо телефона' },
      { tag: 'Файлы', text: 'AES-256-GCM, каждый отдельно' },
      { tag: 'Сеть', text: 'Нет разрешения ею пользоваться' },
      { tag: 'Экран', text: 'Номера скрыты, снимки заблокированы' },
    ],
  },

  inside: {
    title: 'Что внутри',
    sides: {
      title: 'У карты две стороны',
      text: 'Отсканируйте лицо, и приложение попросит перевернуть карту. Если оборота не хватает, оно об этом скажет. Обе стороны остаются одним документом: коснитесь, чтобы перевернуть, или смотрите их рядом на планшете.',
    },
    crypto: {
      title: 'Зашифровано, каждый файл',
      text: 'AES-256-GCM для каждого скана и каждого текста. Ключ живёт в защищённом модуле телефона и слушается только вашего отпечатка, лица или блокировки экрана.',
      label: 'vault / images',
    },
    offline: {
      title: 'Он не может выйти в сеть',
      text: 'Без аккаунта, сервера, аналитики и рекламы. У приложения для Android нет даже разрешения на доступ к сети.',
      stat: '0',
      unit: 'байт отправлено',
    },
    mark: {
      title: 'Копия для одной цели',
      text: 'Когда кому-то нужна копия, напишите, для кого она. Слова вместе с датой ложатся поперёк скана, и использовать копию для чего-то другого трудно.',
      label: 'Пометка на копии',
      sample: 'Только для аренды квартиры',
    },
    backup: {
      title: 'Резервная копия, которая ваша',
      text: 'Один зашифрованный файл под вашим паролем. Храните его где угодно. Android и iPhone читают один и тот же файл.',
    },
    shots: {
      title: 'Никто не подсмотрит',
      text: 'Номера скрыты, пока вы не попросите. В списке обложки, а не сканы. На Android снимки экрана запрещены; на iPhone приложение прячет себя в переключателе приложений.',
    },
    every: {
      title: 'Для каждого экрана',
      text: 'Телефоны, планшеты и складные устройства, тёмная тема, крупный шрифт, русский, украинский, английский, испанский и немецкий.',
    },
  },

  how: {
    title: 'Три шага',
    steps: [
      { title: 'Отсканируйте лицо', text: 'Поместите карту в рамку. Приложение найдёт её края, а вы проверите углы.' },
      { title: 'Переверните', text: 'Приложение ждёт оборот. У документа нет оборота? Скажите, и оно перестанет спрашивать.' },
      { title: 'Заприте', text: 'Выйдите из приложения, и сейф закроется. Фото не проходили через вашу галерею.' },
    ],
  },

  limits: {
    title: 'От чего он не защищает',
    lead: 'Сейф, который обещает защитить от всего, не защищает ни от чего. Вот границы этого.',
    items: [
      { title: 'Отправленная копия — обычный файл', text: 'Как только PDF покинул приложение, он защищён ровно настолько, насколько защищено место, куда вы его отправили. Для этого на нём и стоит пометка.' },
      { title: 'Отключение блокировки экрана уничтожает ключ', text: 'Его удаляет сам телефон. Документы вернёт только резервная копия, и приложение предупреждает об этом заранее.' },
      { title: 'Забытый пароль резервной копии потерян', text: 'Сервера нет, поэтому сбросить пароль некому.' },
      { title: 'Телефон, которым управляет кто-то другой', text: 'Взломанный или заражённый телефон может показать что угодно кому угодно. Ни одно приложение этого не исправит.' },
    ],
  },

  faq: {
    title: 'Вопросы',
    items: [
      { q: 'Можно ли установить уже сегодня?', a: 'Из магазинов пока нет. Первую версию проверяют на настоящих телефонах и настоящих картах.' },
      { q: 'Что, если я потеряю телефон?', a: 'Сканы на нём останутся зашифрованными. На новом телефоне вы вернёте их из файла резервной копии и его пароля. Без копии они потеряны, поэтому приложение напоминает её сделать.' },
      { q: 'Можно ли перейти с Android на iPhone или обратно?', a: 'Да. Оба приложения пишут и читают один и тот же файл резервной копии.' },
      { q: 'Читает ли он текст документа?', a: 'Пока нет. Запланировано чтение машиночитаемых строк паспортов и ID-карт прямо на телефоне, чтобы заполнять номер и срок действия.' },
      { q: 'Кто может увидеть мои документы?', a: 'Тот, кто может разблокировать ваш телефон вашим отпечатком, лицом или блокировкой экрана. Больше никто, и мы тоже: у нас нет копии.' },
    ],
  },

  footer: { line: 'Сканы остаются на вашем телефоне.', rights: 'Secreter' },

  privacy: {
    title: 'Политика конфиденциальности',
    updated: 'Действует с 29 декабря 2026 года',
    short: 'Коротко: Secreter ничего не собирает. Нет сервера, который мог бы это собирать.',
    sections: [
      { title: 'Что хранит приложение', text: 'Сканы ваших документов и тексты, которые вы к ним добавляете: названия, номера, сроки действия, заметки. Они хранятся только на вашем устройстве, зашифрованные AES-256-GCM. Ключ держит защищённый модуль устройства, и открывается он вашей биометрией или блокировкой экрана.' },
      { title: 'Что покидает устройство', text: 'Ничего, если вы сами это не отправите. PDF-копия покидает устройство, когда вы ей делитесь, а файл резервной копии — когда вы его куда-то сохраняете. Резервная копия зашифрована вашим паролем; PDF-копия не зашифрована.' },
      { title: 'Что получаем мы', text: 'Ничего. В приложении нет аккаунта, аналитики, рекламы и собственных отчётов о сбоях. Приложение для Android не запрашивает доступ к сети.' },
      { title: 'Разрешения', text: 'Камера — чтобы сканировать документы: фото попадают сразу в сейф и не сохраняются в галерее. Биометрия — чтобы открывать сейф: отпечаток или лицо проверяет система, приложение их не видит.' },
      { title: 'Системные резервные копии', text: 'Сейф исключён из облачного резервного копирования и переноса между устройствами Android и из резервной копии iCloud, так что зашифрованные файлы не покидают устройство и этим путём.' },
      { title: 'Удаление данных', text: 'Удалите документ в приложении или удалите приложение: всё, что оно хранило, исчезнет вместе с ним.' },
      { title: 'Этот сайт', text: 'Сайт не использует cookie и аналитику. Хостинг-провайдер может вести обычные журналы сервера.' },
    ],
  },
};

const texts: Record<Lang, Texts> = { en, uk, ru };

export const useT = (lang: Lang): Texts => texts[lang];
