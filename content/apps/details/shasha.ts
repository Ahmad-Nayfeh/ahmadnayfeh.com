// Shasha: page data for /apps/shasha/, carried over from the app's original Arabic page.
import type { AppDetail } from "../types"

export const detail: AppDetail = {
  slug: "shasha",
  tagline: {
    en: "A calm YouTube for the family TV",
    ar: "يوتيوب هادئ لتلفاز البيت",
  },
  intro: {
    en: "No ads, no sign-in, and protection for children. On the TV, each child has a profile that shows only the channels you allow, with a daily time limit and set viewing hours. All of it is managed with the remote or from your phone.",
    ar: "بلا إعلانات ولا تسجيل دخول، وبحماية للأطفال. على التلفاز لكل طفل ملف لا يرى فيه إلا القنوات المسموحة، بوقت يومي ومواعيد محددة. ويُدار كله بالريموت أو من الجوال.",
  },
  facts: [
    { en: "Free", ar: "مجاني" },
    { en: "Arabic and English", ar: "عربي وإنجليزي" },
    { en: "No ads, no accounts, no tracking", ar: "بلا إعلانات ولا حسابات ولا تتبّع" },
    { en: "TV: Android 7.1 or newer, and Fire TV", ar: "للتلفاز: أندرويد 7.1 فأحدث و Fire TV" },
    { en: "Phone: Android 8 or newer", ar: "للجوال: أندرويد 8 فأحدث" },
  ],
  // A TV cannot open the file by itself the first time, so the kit comes first; the bare file is for those who know how.
  downloads: [
    {
      label: { en: "Setup kit for the TV (ZIP)", ar: "حقيبة التثبيت للتلفاز (ZIP)" },
      href: "shasha-setup.zip",
      release: "kit",
      kind: "zip",
      primary: true,
      size: "55.3 MB",
      note: {
        en: "For the first install, from a computer (Windows, Mac or Linux), in about 15 minutes. The steps are further down",
        ar: "لأول تثبيت، من حاسوب (ويندوز أو ماك أو لينكس)، في نحو ربع ساعة. والخطوات في أسفل الصفحة",
      },
    },
    {
      label: { en: "Download the phone app (APK)", ar: "تنزيل تطبيق الجوال (APK)" },
      href: "shasha-mobile.apk",
      release: "mobile",
      kind: "apk",
      version: "1.11.2",
      size: "3.9 MB",
      note: { en: "Android 8 or newer", ar: "أندرويد 8 فأحدث" },
    },
    {
      label: { en: "The TV app alone (APK)", ar: "تطبيق التلفاز وحده (APK)" },
      href: "shasha-tv.apk",
      release: "tv",
      kind: "apk",
      version: "1.11.2",
      size: "31.8 MB",
      note: {
        en: "It is in the kit already. For Google TV and Android TV (Android 7.1 or newer), and Fire TV (Fire OS 6 or newer)",
        ar: "وهو موجود في الحقيبة. يناسب Google TV و Android TV (أندرويد 7.1 فأحدث) و Fire TV (Fire OS 6 فأحدث)",
      },
    },
  ],
  features: [
    {
      title: { en: "No ads, and suggestions are up to you", ar: "بلا إعلانات، والاقتراحات اختيارية" },
      body: {
        en: "The home screen shows the latest videos from your channels. Suggested videos and Shorts appear or stay hidden as you decide, for each profile.",
        ar: "الرئيسية فيها أحدث فيديوهات القنوات المضافة. والمقترحة والقصيرة تظهر أو تختفي بإعداد خاص بكل ملف.",
      },
    },
    {
      title: { en: "Profiles for children", ar: "ملفات للأطفال" },
      body: {
        en: "On the TV, a child sees only the channels you allow and has no search. If another app is opened, Shasha comes back to the front; on Fire TV this may not work, so try it once. In every profile, and in the phone app, a built-in filter blocks inappropriate searches and results.",
        ar: "على التلفاز يرى الطفل القنوات المسموحة فقط، بلا بحث. وإذا فُتح تطبيق آخر يعود «شاشة» إلى الواجهة؛ وقد لا يعمل ذلك على Fire TV، فتلزم تجربته مرة. وفي كل الملفات وفي تطبيق الجوال فلتر مدمج يحجب البحث والنتائج غير اللائقة.",
      },
    },
    {
      title: { en: "Limited time", ar: "وقت محدد" },
      body: {
        en: "Daily minutes and viewing hours for each child, with a warning before the time runs out.",
        ar: "دقائق يومية وساعات مشاهدة لكل طفل، وتنبيه قبل انتهاء الوقت.",
      },
    },
    {
      title: { en: "Serious mode", ar: "الوضع الجاد" },
      body: {
        en: "A video that starts is watched to the end, for children and for adults, and every change needs the parents' code. It can be turned off for either. An adult can leave early by holding a button and then typing a phrase.",
        ar: "الفيديو الذي يبدأ يُشاهَد حتى نهايته، للأطفال وللكبار، ورمز للوالدين لكل تغيير. ويمكن إيقافه لأي منهما. وللكبار خروج مبكر بضغط مطوّل على زر ثم كتابة عبارة.",
      },
    },
    {
      title: { en: "Your phone as a remote, and as an app", ar: "الجوال ريموتاً، وتطبيقاً" },
      body: {
        en: "Send links and open up viewing time from your phone; whatever is sent waits for \"Accept / Reject\" on the screen. Or watch on the phone itself, with downloads and background playback.",
        ar: "إرسال الروابط وفتح الوقت من الجوال، وما يُرسل ينتظر «قبول / رفض» على الشاشة. والمشاهدة متاحة على الجوال نفسه، مع التنزيل والتشغيل في الخلفية.",
      },
    },
    {
      title: { en: "Voice search, and skipping read-out sponsor spots", ar: "البحث بالصوت، وتخطّي الإعلانات المقروءة" },
      body: {
        en: "On Google TV and Android TV, search from the remote's microphone in Arabic or English. Fire TV has no voice search in Shasha: type, or search from your phone. Sponsored segments inside a video are skipped automatically using SponsorBlock data.",
        ar: "على Google TV و Android TV: البحث من ميكروفون الريموت بالعربية أو الإنجليزية. ولا بحث بالصوت في «شاشة» على Fire TV، والبديل الكتابة أو البحث من الجوال. والمقاطع الدعائية داخل الفيديو تُتخطّى وحدها ببيانات SponsorBlock.",
      },
    },
    {
      title: { en: "Sleep timer and black screen", ar: "مؤقت النوم والشاشة السوداء" },
      body: {
        en: "On the TV: play a video, choose a duration (20 minutes, for example), and turn off the picture while the sound continues. Playback stops by itself.",
        ar: "على التلفاز: تشغيل فيديو، ثم اختيار مدة (مثلاً 20 دقيقة)، وإطفاء الصورة مع بقاء الصوت. ينتهي التشغيل وحده.",
      },
    },
    {
      title: { en: "Video chapters", ar: "فصول الفيديو" },
      body: {
        en: "On the TV, the seek bar shows a video's chapters and their names, and a list takes you straight to any of them.",
        ar: "على التلفاز: شريط التقديم يبيّن فصول الفيديو وأسماءها، ومن القائمة يُفتح أي فصل مباشرة.",
      },
    },
  ],
  screenshots: [
    { src: "/images/apps/shasha/tv-home.webp", shape: "wide", caption: { en: "Home: the latest videos from your channels", ar: "الرئيسية: أحدث فيديوهات القنوات المضافة" } },
    { src: "/images/apps/shasha/tv-profile-picker.webp", shape: "wide", caption: { en: "Who is watching now? Choosing a profile", ar: "من يشاهد الآن؟ اختيار الملف" } },
    { src: "/images/apps/shasha/tv-kids-allowed-channels.webp", shape: "wide", caption: { en: "The channels allowed for a child's profile", ar: "القنوات المسموحة لملف الطفل" } },
    { src: "/images/apps/shasha/tv-search-results.webp", shape: "wide", caption: { en: "Search results", ar: "نتائج البحث" } },
    { src: "/images/apps/shasha/tv-player-osd.webp", shape: "wide", caption: { en: "The player", ar: "المشغّل" } },
    { src: "/images/apps/shasha/tv-cast-request-overlay.webp", shape: "wide", caption: { en: "A request from the phone: accept or reject", ar: "طلب من الجوال: قبول أو رفض" } },
    { src: "/images/apps/shasha/tv-time-up.webp", shape: "wide", caption: { en: "Viewing time is up", ar: "انتهى وقت المشاهدة" } },
    { src: "/images/apps/shasha/tv-behavior-serious.webp", shape: "wide", caption: { en: "Serious mode settings", ar: "إعدادات الوضع الجاد" } },
    { src: "/images/apps/shasha/phone-home.webp", shape: "phone", caption: { en: "Home in the phone app", ar: "الرئيسية في تطبيق الجوال" } },
    { src: "/images/apps/shasha/phone-player.webp", shape: "phone", caption: { en: "The player in the phone app", ar: "المشغّل في تطبيق الجوال" } },
    { src: "/images/apps/shasha/phone-downloads.webp", shape: "phone", caption: { en: "Downloads in the phone app", ar: "التنزيلات في تطبيق الجوال" } },
    { src: "/images/apps/shasha/install-tv-build-7-presses.webp", shape: "wide", caption: { en: "TV install, step 2: press OK seven times on Android TV OS build", ar: "تثبيت التلفاز، الخطوة 2: ضغط OK سبع مرات على Android TV OS build" } },
    { src: "/images/apps/shasha/install-pc-run-script.webp", shape: "wide", caption: { en: "TV install, step 5: run the installer on the computer and type the TV's address", ar: "تثبيت التلفاز، الخطوة 5: تشغيل المثبّت على الحاسوب وكتابة عنوان التلفاز" } },
    { src: "/images/apps/shasha/install-tv-allow-debugging.webp", shape: "wide", caption: { en: "TV install, step 6: the Allow USB debugging prompt on the TV", ar: "تثبيت التلفاز، الخطوة 6: نافذة Allow USB debugging على التلفاز" } },
    { src: "/images/apps/shasha/install-pc-success.webp", shape: "wide", caption: { en: "TV install, step 7: the installer prints \"Done!\"", ar: "تثبيت التلفاز، الخطوة 7: المثبّت يكتب «تمّ!»" } },
  ],
  sections: [
    {
      title: { en: "Download Shasha", ar: "تنزيل «شاشة»" },
      intro: {
        en: "Free. Once installed, each app updates itself with one press from inside it: Settings → Check for updates. Your data stays as it is.",
        ar: "مجاني. بعد التثبيت يتحدّث كل تطبيق بضغطة واحدة من داخله: «الإعدادات ← فحص التحديثات»، وتبقى البيانات كما هي.",
      },
      items: [
        {
          title: { en: "The TV app", ar: "تطبيق التلفاز" },
          body: {
            en: "For Google TV and Android TV (Android 7.1 or newer) and Amazon Fire TV (Fire OS 6 or newer).",
            ar: "Google TV و Android TV (أندرويد 7.1 فأحدث) و Amazon Fire TV (Fire OS 6 فأحدث).",
          },
        },
        {
          title: { en: "The phone app", ar: "تطبيق الجوال" },
          body: {
            en: "Android 8 or newer. It works on its own without a TV: search, a full player, and downloading video or audio. It has no child profiles and no time limits: those are on the TV only. Open this page on your phone, press the button, then follow the three steps. The phone app is for watching on the phone; controlling the TV is done from a page you open by scanning the pairing QR code in Shasha's settings on the TV.",
            ar: "أندرويد 8 فأحدث. يعمل وحده بلا تلفاز: بحث، ومشغّل كامل، وتنزيل الفيديو أو الصوت. وليس فيه ملفات للأطفال ولا وقت محدد، فهي على التلفاز فقط. يُنزَّل من هذه الصفحة على الجوال نفسه، ثم ثلاث خطوات. تطبيق الجوال للمشاهدة على الجوال؛ أما التحكم في التلفاز فصفحة تُفتح بمسح رمز الاقتران QR في إعدادات «شاشة» على التلفاز.",
          },
        },
        {
          title: { en: "The setup kit: first install on a TV?", ar: "حقيبة التثبيت: أول تثبيت على التلفاز؟" },
          body: {
            en: "A TV will not open the file by itself: download the setup kit to your computer. It contains the installer for Windows, Mac and Linux, the TV app, the phone app and the guide.",
            ar: "التلفاز لا يفتح الملف وحده: الحل حقيبة التثبيت على الحاسوب، وفيها المثبّت لويندوز وماك ولينكس، وتطبيق التلفاز، وتطبيق الجوال، والدليل.",
          },
        },
      ],
    },
    {
      title: { en: "Installing on the phone (3 steps)", ar: "التثبيت على الجوال (3 خطوات)" },
      items: [
        {
          title: { en: "Download the file", ar: "تنزيل الملف" },
          body: {
            en: "Use the \"Download the phone app\" button on this page, on the phone itself. (It is also in the \"Phone\" folder inside the setup kit.)",
            ar: "من زر «تنزيل تطبيق الجوال» في هذه الصفحة، على الجوال نفسه. (وهو أيضاً في «مجلد Phone» داخل حقيبة التثبيت.)",
          },
        },
        {
          title: { en: "Open it", ar: "فتح الملف" },
          body: {
            en: "From the notification, the Files app or the browser. Android asks for your permission the first time: press \"Settings\", turn on the permission (Install unknown apps), then go back. This is normal for any app from outside the store, and happens only once.",
            ar: "من الإشعار أو تطبيق الملفات أو المتصفح. يطلب أندرويد الإذن أول مرة: زر «الإعدادات»، ثم تفعيل السماح (Install unknown apps)، ثم الرجوع. هذا طبيعي مع أي تطبيق من خارج المتجر، ومرة واحدة فقط.",
          },
        },
        {
          title: { en: "Install it", ar: "التثبيت" },
          body: {
            en: "Go back and press \"Install\", then \"Open\". It runs on Android 8 or newer.",
            ar: "بعد الرجوع: زر «تثبيت»، ثم «فتح». يعمل على أندرويد 8 أو أحدث.",
          },
        },
        {
          title: { en: "Updating later", ar: "للتحديث لاحقاً" },
          body: {
            en: "Settings → Check for updates → download and install. The system may ask you to confirm with one press.",
            ar: "الإعدادات ← فحص التحديثات ← تنزيل وتثبيت. قد يطلب النظام تأكيداً بضغطة.",
          },
        },
      ],
    },
    {
      title: { en: "Which TVs suit Shasha?", ar: "أي تلفاز يناسب «شاشة»؟" },
      items: [
        {
          title: { en: "Works", ar: "يعمل" },
          body: {
            en: "Google TV and Android TV running Android 7.1 or newer, from any brand: Sony, TCL, Hisense, Philips and Xiaomi, plus Nvidia Shield, Chromecast with Google TV and Google TV Streamer, and projectors such as XGIMI and Nebula. Amazon Fire TV running Fire OS 6 or newer: Fire TV Stick, Fire TV Cube and Fire TV sets.",
            ar: "Google TV و Android TV بنظام أندرويد 7.1 أو أحدث، من أي ماركة: Sony و TCL و Hisense و Philips و Xiaomi، و Nvidia Shield و Chromecast with Google TV و Google TV Streamer، وأجهزة العرض مثل XGIMI و Nebula. و Amazon Fire TV بنظام Fire OS 6 أو أحدث: Fire TV Stick و Fire TV Cube وتلفازات Fire TV.",
          },
        },
        {
          title: { en: "Does not work", ar: "لا يعمل" },
          body: {
            en: "Samsung (Tizen) and LG (webOS), Roku and Apple TV. Fire TV devices running Vega OS (2025 and 2026 devices such as Fire TV Stick 4K Select), and old ones running Fire OS 5. TVs with their own non-Android system: Hisense (VIDAA), Philips (Titan OS) and Panasonic.",
            ar: "Samsung (Tizen) و LG (webOS)، و Roku و Apple TV. و Fire TV بنظام Vega OS (أجهزة 2025 و2026 مثل Fire TV Stick 4K Select)، والقديمة بنظام Fire OS 5. وتلفازات بنظام خاص غير أندرويد: Hisense (VIDAA) و Philips (Titan OS) و Panasonic.",
          },
        },
        {
          title: { en: "Your TV is not one of these?", ar: "تلفاز ليس منها؟" },
          body: {
            en: "A small device that plugs into an HDMI port is enough: Google TV Streamer, Chromecast with Google TV, Xiaomi TV Stick, Fire TV Stick 4K or Fire TV Cube. Look for Fire OS on the box: some 2025 and 2026 devices run Vega OS and do not work.",
            ar: "يكفي جهاز صغير يوصل بمنفذ HDMI: Google TV Streamer أو Chromecast with Google TV أو Xiaomi TV Stick أو Fire TV Stick 4K أو Fire TV Cube. ويلزم التأكد من وجود Fire OS على الصندوق: بعض أجهزة 2025 و2026 بنظام Vega OS ولا تعمل.",
          },
        },
      ],
    },
    {
      title: { en: "Notes for Fire TV and older Android TV", ar: "ملاحظات لـ Fire TV و Android TV الأقدم" },
      items: [
        {
          title: { en: "Fire TV", ar: "Fire TV" },
          body: {
            en: "Developer options: Settings → My Fire TV → Developer options (if you cannot find them: About, then press OK seven times on the device name). Turn on ADB debugging; the address is under About → Network. On Fire OS 6 the installer turns on Apps from Unknown Sources by itself so that one-press updates work. Later you will find Shasha under Your Apps → See all.",
            ar: "خيارات المطوّر: Settings ← My Fire TV ← Developer options (إن لم تظهر: About، ثم ضغط OK سبع مرات على اسم الجهاز). ثم تفعيل ADB debugging، والعنوان في About ← Network. وفي Fire OS 6 يفعّل المثبّت وحده Apps from Unknown Sources لتعمل التحديثات بضغطة واحدة. وتظهر «شاشة» لاحقاً في Your Apps ← See all.",
          },
        },
        {
          title: { en: "Older Android TV, Philips and Nvidia Shield", ar: "Android TV الأقدم، و Philips، و Nvidia Shield" },
          body: {
            en: "Developer options are under Settings → Device Preferences → About (on Philips: All settings → Android settings → Device Preferences → About), and on Nvidia Shield turn on Network debugging as well. Some newer Google TV models have Wireless debugging only: there the installer asks for a 6-digit code shown on the TV. The details are in the guide.",
            ar: "خيارات المطوّر من Settings ← Device Preferences ← About (في Philips: All settings ← Android settings ← Device Preferences ← About)، وفي Nvidia Shield يلزم تفعيل Network debugging أيضاً. وفي بعض موديلات Google TV الأحدث Wireless debugging فقط: وفيها يطلب المثبّت رمزاً من 6 أرقام يظهر على التلفاز. التفاصيل في الدليل.",
          },
        },
      ],
    },
    {
      title: { en: "The Shasha guide", ar: "دليل شاشة" },
      intro: {
        en: "With pictures: supported screens, installation, everyday use, parents, the phone app, updating and troubleshooting. The guide and the explainer video are also inside the TV app: Settings → Guide & video.",
        ar: "بالصور: الشاشات المدعومة، والتثبيت، والاستخدام، والوالدين، وتطبيق الجوال، والتحديث، وحل المشاكل. والدليل وفيديو الشرح موجودان أيضاً داخل تطبيق التلفاز: «الإعدادات ← الدليل والفيديو».",
      },
      items: [
        {
          title: { en: "Shasha guide (Arabic)", ar: "دليل شاشة (عربي)" },
          body: { en: "PDF · 3.1 MB", ar: "PDF · 3.1 ميغابايت" },
        },
        {
          title: { en: "Shasha Guide (English)", ar: "Shasha Guide (English)" },
          body: { en: "PDF · 3.0 MB", ar: "PDF · 3.0 ميغابايت" },
        },
      ],
    },
  ],
  install: [
    {
      title: { en: "Download the setup kit (on the computer)", ar: "تنزيل حقيبة التثبيت (الحاسوب)" },
      body: {
        en: "You need the TV and its remote, and a computer (Windows, Mac or Linux), both on the same home network; it takes about a quarter of an hour. Download the kit with the \"Setup kit\" button, then unzip it. Windows: right-click → Extract All. Mac: double-click. Keep the files together in the folder.",
        ar: "المطلوب التلفاز والريموت، وحاسوباً (ويندوز أو ماك أو لينكس)، والاثنان على شبكة البيت نفسها؛ ويأخذ نحو ربع ساعة. تنزيل الحقيبة من زر «حقيبة التثبيت»، ثم فك الضغط. ويندوز: الزر الأيمن ← Extract All. ماك: نقرتان على الملف. وتبقى الملفات معاً في المجلد.",
      },
    },
    {
      title: { en: "Turn on developer options (on the TV)", ar: "تفعيل خيارات المطوّر (التلفاز)" },
      body: {
        en: "Settings → System → About, then press OK seven times on Android TV OS build until \"You are now a developer!\" appears.",
        ar: "Settings ← System ← About، ثم ضغط OK سبع مرات على Android TV OS build حتى تظهر You are now a developer!",
      },
    },
    {
      title: { en: "Allow installing from the computer (on the TV)", ar: "السماح بالتثبيت من الحاسوب (التلفاز)" },
      body: {
        en: "Settings → System → Developer options → turn on USB debugging, and Network debugging if you find it.",
        ar: "Settings ← System ← Developer options ← تفعيل USB debugging، و Network debugging إن وُجد.",
      },
    },
    {
      title: { en: "Find the TV's address (on the TV)", ar: "معرفة عنوان التلفاز (التلفاز)" },
      body: {
        en: "Settings → Network & Internet → your network's name → IP address (on a cable: Ethernet). Four numbers separated by dots, such as 192.168.1.50.",
        ar: "Settings ← Network & Internet ← اسم الشبكة ← IP address (وبالسلك: Ethernet). أربعة أرقام بينها نقاط، مثل 192.168.1.50.",
      },
    },
    {
      title: { en: "Run the installer (on the computer)", ar: "تشغيل المثبّت (الحاسوب)" },
      body: {
        en: "Windows: double-click \"Windows - ثبّت شاشة\" (if a blue window appears, that is normal: More info → Run anyway). Mac: double-click \"Mac - ثبّت شاشة\" (if it does not open: System Settings → Privacy & Security → Open Anyway). Linux: run install-linux.sh. Then type the TV's address.",
        ar: "ويندوز: نقرتان على «Windows - ثبّت شاشة» (إن ظهرت نافذة زرقاء فهذا طبيعي: More info ← Run anyway). ماك: نقرتان على «Mac - ثبّت شاشة» (إن لم يفتح: System Settings ← Privacy & Security ← Open Anyway). لينكس: تشغيل install-linux.sh. ثم كتابة عنوان التلفاز.",
      },
    },
    {
      title: { en: "Allow the computer (on the TV)", ar: "السماح للحاسوب (التلفاز)" },
      body: {
        en: "\"Allow USB debugging?\" appears: tick \"Always allow from this computer\", then OK.",
        ar: "تظهر Allow USB debugging?: وضع علامة على Always allow from this computer ثم OK.",
      },
    },
    {
      title: { en: "Wait, the installer finishes by itself (on the computer)", ar: "الانتظار: المثبّت يكمل وحده (الحاسوب)" },
      body: {
        en: "It prints the TV's name and model, installs Shasha and grants its permissions (display over other apps, seeing which app is in front, and installing updates), asks whether to turn off the official YouTube app (y or n), then prints \"Done!\".",
        ar: "يكتب اسم التلفاز وطرازه، ويثبّت «شاشة» ويمنحه صلاحياته (العرض فوق التطبيقات، ومعرفة التطبيق المفتوح، وتثبيت التحديثات)، ويسأل هل يُطفأ يوتيوب الرسمي (y أو n)، ثم يكتب «تمّ!».",
      },
    },
    {
      title: { en: "First run (on the TV)", ar: "أول تشغيل (التلفاز)" },
      body: {
        en: "Shasha asks for the parents' code, then your profile, then your child's profile.",
        ar: "«شاشة» يطلب رمز الوالدين، ثم ملف أحد الوالدين، ثم ملف الطفل.",
      },
    },
    {
      title: { en: "Link your phone, optional (on the phone)", ar: "ربط الجوال، اختياري (الجوال)" },
      body: {
        en: "In Shasha: Settings → Phone remote → Pair a phone (QR code), then scan the QR code with the phone's camera. The phone must be on the same network as the TV.",
        ar: "في «شاشة»: الإعدادات ← التحكم من الجوال ← ربط جوال (رمز QR)، ثم مسح رمز QR بكاميرا الجوال. الجوال على شبكة التلفاز نفسها.",
      },
    },
  ],
  faq: [
    {
      q: { en: "Is the app free?", ar: "هل التطبيق مجاني؟" },
      a: {
        en: "Yes, with no ads, no subscriptions and no sign-in.",
        ar: "نعم، بلا إعلانات وبلا اشتراكات وبلا تسجيل دخول.",
      },
    },
    {
      q: { en: "My TV is a Samsung or an LG", ar: "تلفازي سامسونج أو إل جي" },
      a: {
        en: "Their system is not Android. You do not need to replace the TV: plug a small device running Google TV or Fire OS into an HDMI port, select that port with the Source button, and install Shasha on it as if it were the TV.",
        ar: "نظامهما ليس أندرويد. لا حاجة إلى تغيير التلفاز: يكفي توصيل جهاز صغير بنظام Google TV أو Fire OS بمنفذ HDMI، واختيار منفذه بزر Source، وتثبيت «شاشة» عليه كأنه التلفاز.",
      },
    },
    {
      q: { en: "How do I update?", ar: "كيف أحدّث؟" },
      a: {
        en: "From inside the app: Settings → Check for updates. One press downloads the latest version and installs it; the app closes for a moment and opens again. Or run the computer installer again with the newer file. Your data stays as it is. One exception: versions up to 1.10.1 look for updates at an old address that no longer works, so install the current version by hand once, from this page.",
        ar: "من داخل التطبيق: «الإعدادات ← فحص التحديثات». ضغطة واحدة تنزّل أحدث إصدار وتثبّته، ويُغلق التطبيق لحظة ثم يُفتح من جديد. أو بتشغيل مثبّت الحاسوب من جديد بالملف الأحدث. البيانات تبقى كما هي. واستثناء واحد: الإصدارات حتى 1.10.1 تبحث عن التحديثات في عنوان قديم لم يعد يعمل، فيلزمها تثبيت الإصدار الحالي يدوياً مرة واحدة من هذه الصفحة.",
      },
    },
    {
      q: { en: "Where is our data kept?", ar: "أين تُحفظ بياناتنا؟" },
      a: {
        en: "Everything is on the TV itself: profiles, allowed channels, history and settings. The phone app keeps its own data on the phone. No accounts and no tracking. The apps connect to YouTube for search and videos, to SponsorBlock for the segments to skip (it receives a short code shared by many videos, not the video's name or address), and to ahmadnayfeh.com for updates. Voice search uses the TV's own speech service. A backup file of the TV's data can be saved and restored from Settings.",
        ar: "كل شيء على التلفاز نفسه: الملفات والقنوات المسموحة والسجل والإعدادات. وبيانات تطبيق الجوال على الجوال نفسه. لا حسابات ولا تتبّع. يتصل التطبيقان بيوتيوب للبحث والفيديو، وبـ SponsorBlock لمعرفة المقاطع التي تُتخطّى (يصله رمز قصير تشترك فيه فيديوهات كثيرة، لا اسم الفيديو ولا عنوانه)، وبـ ahmadnayfeh.com للتحديثات. والبحث بالصوت يستخدم خدمة التعرّف على الكلام في التلفاز. ويمكن حفظ نسخة احتياطية من بيانات التلفاز في ملف واستعادتها من الإعدادات.",
      },
    },
    {
      q: { en: "Can I remove it?", ar: "هل أستطيع إزالته؟" },
      a: {
        en: "Yes: on the TV, Settings → Apps → Shasha → Uninstall (this erases all its data).",
        ar: "نعم: على التلفاز Settings ← Apps ← شاشة ← Uninstall (يمسح بياناته كلها).",
      },
    },
  ],
  notes: [
    {
      en: "After the first install the app updates from inside itself (versions up to 1.10.1 need one more install by hand; see the question on updating above).",
      ar: "بعد التثبيت الأول يتحدّث التطبيق من داخله (الإصدارات حتى 1.10.1 تحتاج تثبيتاً يدوياً واحداً آخر؛ التفاصيل في سؤال التحديث أعلاه).",
    },
    {
      en: "Each new version installs over the previous one, and your data and settings stay as they are.",
      ar: "كل نسخة جديدة تُثبَّت فوق السابقة، وتبقى البيانات والإعدادات كما هي.",
    },
    {
      en: "Made by Ahmad Nayfeh. Sponsored segments are skipped using SponsorBlock data (sponsor.ajay.app).",
      ar: "صنعه أحمد نايفه. تخطّي المقاطع الدعائية ببيانات SponsorBlock (sponsor.ajay.app).",
    },
  ],
  links: [
    { label: { en: "Shasha guide (Arabic, PDF)", ar: "دليل شاشة (عربي، PDF)" }, href: "guide-ar.pdf" },
    { label: { en: "Shasha guide (English, PDF)", ar: "دليل شاشة (إنجليزي، PDF)" }, href: "guide-en.pdf" },
  ],
}
