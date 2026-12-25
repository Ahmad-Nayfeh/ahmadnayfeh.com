// Reel: page data for /apps/reel/ (Arabic is the owner's original wording).
import type { AppDetail } from "../types"

export const detail: AppDetail = {
  slug: "reel",
  tagline: {
    en: "A video and music player with no ads. It plays everything, and remembers where you stopped.",
    ar: "مشغّل فيديو وموسيقى بلا إعلانات. يشغّل كل شيء، ويتذكّر موضع التوقّف.",
  },
  intro: {
    en: "A lightweight alternative to MX Player: no ads, no tracking, no accounts. It plays the movies that show up without sound in other players (AC3, E-AC3 and DTS) without any extra pack.",
    ar: "بديل خفيف لـ MX Player: لا إعلانات، لا تتبّع، لا حسابات. يشغّل الأفلام التي تظهر بلا صوت في المشغّلات الأخرى (AC3 و E-AC3 و DTS) دون أي حزمة إضافية.",
  },
  facts: [
    { en: "Completely free", ar: "مجاني تمامًا" },
    { en: "No ads", ar: "لا إعلانات" },
    { en: "No tracking", ar: "لا تتبّع" },
    { en: "No accounts", ar: "لا حسابات" },
    { en: "Android 8 or newer", ar: "أندرويد 8 فأحدث" },
  ],
  downloads: [
    {
      label: { en: "Download Reel (APK)", ar: "تنزيل Reel (APK)" },
      href: "reel.apk",
      release: ".",
      kind: "apk",
      primary: true,
      version: "1.0.0",
      size: "6 MB",
      note: { en: "Android 8 or newer", ar: "أندرويد 8 فأحدث" },
    },
  ],
  features: [
    {
      title: { en: "Sound for every movie", ar: "صوت لكل الأفلام" },
      body: {
        en: "Built-in FFmpeg decoders for Dolby and DTS audio, which kick in automatically when your phone does not support them.",
        ar: "محلّلات FFmpeg مدمجة لصوت Dolby و DTS، تعمل تلقائيًا عندما لا يدعمها الجوال.",
      },
    },
    {
      title: { en: "Smooth seeking", ar: "تقديم سلس" },
      body: {
        en: "Drag the progress bar and watch the picture move with your finger, or swipe horizontally on the screen to go forward and back.",
        ar: "سحب شريط التقدّم يحرّك الصورة مع الإصبع، والسحب أفقيًا على الشاشة للتقديم والإرجاع.",
      },
    },
    {
      title: { en: "Turn the screen off and the sound keeps going", ar: "الصوت يستمر بعد إطفاء الشاشة" },
      body: {
        en: "A neat lock-screen widget with a frame from the video. Choose \"play/pause only\" to prevent seeking by mistake.",
        ar: "ويدجت أنيق على شاشة القفل بلقطة من الفيديو. وخيار «تشغيل/إيقاف فقط» يمنع التقديم بالخطأ.",
      },
    },
    {
      title: { en: "Organised by folders", ar: "مرتّب بالمجلدات" },
      body: {
        en: "Just two pages: video and audio, each organised by folders. Create a folder, rename it, move files into it, hide it from the library, or delete it. You can also delete only the videos you finished in a folder. Show them as a grid or a list, and pinch with two fingers to resize the tiles. One search looks through both pages, and still finds a name typed with a small slip or another spelling. On Android 11 and newer a deleted file waits 30 days in \"Recently deleted\" and can be restored.",
        ar: "صفحتان فقط: الفيديو والصوتيات، وكل منهما مرتّب بالمجلدات، مع إنشاء المجلدات وتسميتها ونقل الملفات إليها وإخفائها من المكتبة وحذفها. ويمكن حذف ما اكتملت مشاهدته من المجلد وحده. والعرض كشبكة أو قائمة، وتكبير العناصر وتصغيرها بإصبعين. والبحث واحد للصفحتين، ويجد الاسم حتى مع خطأ بسيط أو اختلاف في كتابته. على أندرويد 11 وأحدث يبقى الملف المحذوف 30 يومًا في «المحذوفات مؤخرًا» وتمكن استعادته.",
      },
    },
    {
      title: { en: "Every video remembers its position", ar: "كل فيديو يتذكّر موضعه" },
      body: {
        en: "You start from where you stopped, with a \"from the beginning\" button and a small progress bar on the thumbnail. The bar is full when you watched to the end, so the next lesson or episode is easy to find, and you can mark any video as watched yourself. The list says how much is left, and \"Continue\" in the menu of a folder opens the next episode. To reach an exact moment, tap the current time and type it.",
        ar: "استئناف من موضع التوقّف، مع زر «من البداية»، وشريط تقدّم صغير على الصورة المصغرة. يمتلئ الشريط بعد المشاهدة إلى النهاية، فتسهل معرفة الدرس أو الحلقة التالية، ويمكن تعليم أي فيديو كمُشاهَد يدويًا. وتعرض القائمة ما بقي من كل فيديو، و«متابعة» في قائمة المجلد تفتح الحلقة التالية. وللوصول إلى لحظة محددة: الضغط على الوقت الحالي وكتابة الوقت.",
      },
    },
    {
      title: { en: "Full gestures", ar: "إيماءات كاملة" },
      body: {
        en: "Brightness and volume up to 200%, double tap to skip (every further tap skips once more), two-finger zoom that you can move around the picture, press and hold to play faster, and a screen lock.",
        ar: "سطوع وصوت حتى 200%، ونقر مزدوج للقفز (وكل نقرة إضافية تقفز مرة أخرى)، وتكبير بإصبعين مع تحريك الصورة إلى الجزء المطلوب، وضغط مطوّل لتسريع التشغيل، وقفل للشاشة.",
      },
    },
    {
      title: { en: "Subtitles and audio tracks", ar: "ترجمة وصوتيات" },
      body: {
        en: "Choose the audio and subtitle track, or load .srt, .ass and .vtt files, and control the subtitle size, colour and background. Old Arabic subtitle files are readable, and the file you load comes back with the video next time, like the audio and subtitle track you pick. Or choose one folder for your subtitles, and the file named like the video, or with the same film name and year, loads by itself.",
        ar: "اختيار مسار الصوت والترجمة، أو تحميل ‎.srt و‎.ass و‎.vtt، والتحكم بحجم الترجمة ولونها وخلفيتها. ملفات الترجمة العربية القديمة تظهر سليمة، والملف المحمَّل يعود مع الفيديو في المرة القادمة، وكذلك مسار الصوت والترجمة المختار. ويمكن تحديد مجلد واحد للترجمات، فيُحمَّل تلقائيًا الملف الذي يحمل اسم الفيديو، أو اسم الفيلم وسنته.",
      },
    },
    {
      title: { en: "Plenty of options", ar: "خيارات كثيرة" },
      body: {
        en: "Speed from 0.25× to 4×, a sleep timer for any time up to 3 hours that lowers the sound little by little and can end with the video, skipping silent parts, bookmarks with names that show on the progress bar, repeat, a playlist you can put in order by dragging, A-B repeat, easy sound settings (Clear voice, Strong bass, Night...), picture-in-picture, playing only the files you select, network links that are remembered and go on by themselves after a dropped connection, and a light, dark or pure black look that follows your phone. The app speaks Arabic and English, and other apps can share videos and songs to it, one or several at once.",
        ar: "سرعة من 0.25× إلى 4×، ومؤقت نوم لأي مدة حتى 3 ساعات يخفض الصوت تدريجيًا ويمكن أن ينتهي مع الفيديو، وتخطي الأجزاء الصامتة، وعلامات بأسماء للعودة إلى أي موضع تظهر على شريط التقدم، وتكرار، وقائمة تشغيل يُغيَّر ترتيبها بالسحب، وتكرار مقطع محدد، وضبط سهل للصوت (كلام واضح، صوت عميق، ليلي...)، وصورة داخل صورة، وتشغيل الملفات المحددة وحدها، وحفظ آخر روابط الإنترنت وإكمال تشغيلها بعد انقطاع الاتصال، ومظهر فاتح أو داكن أو أسود خالص يتبع الجوال. والتطبيق بالعربية والإنجليزية، ويظهر في قائمة المشاركة في التطبيقات الأخرى، لملف واحد أو عدة ملفات معًا.",
      },
    },
    {
      title: { en: "Preview and screenshot", ar: "معاينة ولقطة شاشة" },
      body: {
        en: "A thumbnail above the progress bar while you drag, and a button to save a frame at the video's full resolution.",
        ar: "صورة مصغرة فوق شريط التقدم أثناء السحب، وزر لحفظ لقطة بدقة الفيديو الكاملة.",
      },
    },
    {
      title: { en: "Subtitle and sound delay", ar: "تأخير الترجمة والصوت" },
      body: {
        en: "Adjust the timing of a loaded subtitle file from −10 to +10 seconds until it matches the speech. Subtitles built into the video can only be shown later, by up to 10 seconds. The sound can also be moved, by up to 5 seconds either way, when it does not match the lips.",
        ar: "ضبط توقيت ملف الترجمة المحمَّل من −10 إلى +10 ثوانٍ حتى يتطابق مع الكلام. أما الترجمة المدمجة في الفيديو فيمكن تأخيرها فقط، حتى 10 ثوانٍ. ويمكن أيضًا تأخير الصوت أو تقديمه حتى 5 ثوانٍ عندما لا يتطابق مع حركة الشفاه.",
      },
    },
    {
      title: { en: "Chapters", ar: "الفصول" },
      body: {
        en: "Films, lessons, podcasts and audiobooks that carry chapters list them under More, and a tap goes to one. Works with MKV, MP4, M4B, MP3, OGG and FLAC.",
        ar: "الأفلام والدروس والبودكاست والكتب الصوتية التي تحوي فصولًا تعرضها في «المزيد»، ولمس أي فصل ينتقل إليه. يعمل ذلك مع MKV وMP4 وM4B وMP3 وOGG وFLAC.",
      },
    },
    {
      title: { en: "Song lyrics", ar: "كلمات الأغنية" },
      body: {
        en: "Lyrics saved inside the song's file, or added from a lyrics file (LRC), show on the music screen. When they carry times, the line being sung is marked, and a tap on a line goes to it.",
        ar: "الكلمات المحفوظة داخل ملف الأغنية، أو المضافة من ملف كلمات (LRC)، تظهر في شاشة الموسيقى. وإن كانت مؤقَّتة يتميّز السطر الجاري، ولمس أي سطر ينتقل إليه.",
      },
    },
    {
      title: { en: "Music in the background", ar: "موسيقى في الخلفية" },
      body: {
        en: "An audio page organised by folders, with controls in the notification and on the headset, plus shuffle (also for a whole folder), repeat and speed from 0.25× to 4×. Add songs or a whole folder after the current song, or take any song out of the playlist. Swipe the small player to the side to close it. Long recordings and lessons continue from where you stopped, the list shows how much is left of each, and you can mark them as heard. And the last song waits on the music page for one tap. A home-screen widget plays, pauses and skips without opening the app, and long recordings have back and forward buttons of 10 seconds.",
        ar: "صفحة للصوتيات مرتّبة بالمجلدات، مع أزرار في الإشعار والسماعة، وتشغيل عشوائي (ولمجلد كامل أيضًا) وتكرار وسرعة من 0.25× إلى 4×. ويمكن إضافة مقاطع أو مجلد كامل بعد المقطع الحالي، أو إزالة أي مقطع من القائمة. ويُغلق المشغّل الصغير بسحبه إلى الجانب. والدروس والمقاطع الطويلة تكمل من موضع التوقّف، ويظهر في القائمة ما بقي من كل منها، ويمكن تعليمها كمسموعة. وآخر مقطع ينتظر في صفحة الموسيقى ليكمل بضغطة واحدة. وأداة على الشاشة الرئيسية للتشغيل والإيقاف والتنقل دون فتح التطبيق، وزران للرجوع والتقديم 10 ثوانٍ في المقاطع الطويلة.",
      },
    },
    {
      title: { en: "Films from your computer at home", ar: "أفلام من كمبيوتر المنزل" },
      body: {
        en: "Play films and songs from a shared folder on a computer or a disk at home, without copying them. Reel finds the computers on your Wi-Fi, and picks up the subtitle that lies beside the film.",
        ar: "تشغيل الأفلام والأغاني من مجلد مشترك على كمبيوتر أو قرص في المنزل، بلا نسخ. يعثر Reel على الأجهزة في شبكة الواي فاي، ويلتقط الترجمة الموجودة بجانب الفيلم.",
      },
    },
  ],
  screenshots: [
    {
      src: "/images/apps/reel/folders.webp",
      caption: { en: "Your videos by folder (sample library)", ar: "الفيديوهات حسب المجلدات (مكتبة للعرض)" },
      shape: "phone",
    },
    {
      src: "/images/apps/reel/dark.webp",
      caption: { en: "Inside a folder, in the dark theme: length, quality and where you stopped", ar: "داخل مجلد بالسمة الداكنة: المدة والجودة وموضع التوقّف" },
      shape: "phone",
    },
    {
      src: "/images/apps/reel/sound.webp",
      caption: { en: "Sound settings in plain words", ar: "ضبط الصوت بكلمات بسيطة" },
      shape: "phone",
    },
    {
      src: "/images/apps/reel/player.webp",
      caption: { en: "The player with its controls (a drawn landscape stands in for the video)", ar: "المشغّل وأزراره (منظر مرسوم مكان الفيديو)" },
      shape: "wide",
    },
  ],
  sections: [
    {
      title: { en: "Why Reel?", ar: "لماذا Reel؟" },
      intro: {
        en: "We collected the most common complaints from users of popular video players, and built the answer to each one:",
        ar: "جمعنا أكثر ما يشتكي منه مستخدمو مشغّلات الفيديو الشائعة، وبنينا الحل لكل شكوى:",
      },
      items: [
        {
          title: {
            en: "Annoying ads (banners, full screen, floating icons)",
            ar: "إعلانات مزعجة (لافتات، شاشة كاملة، أيقونات عائمة)",
          },
          body: {
            en: "Where it shows up: the free MX Player, KMPlayer, XPlayer. What Reel does: zero ads and zero trackers.",
            ar: "أين تظهر: MX Player المجاني، KMPlayer، XPlayer. ماذا يفعل Reel: صفر إعلانات وصفر أدوات تتبّع.",
          },
        },
        {
          title: {
            en: "\"EAC3/DTS audio format not supported\" and the video has no sound",
            ar: "«صيغة الصوت EAC3/DTS غير مدعومة» والفيديو بلا صوت",
          },
          body: {
            en: "Where it shows up: MX Player after the Dolby/DTS decoders were removed. What Reel does: the decoders are built in, with no extra packs.",
            ar: "أين تظهر: MX Player بعد إزالة محلّلات Dolby/DTS. ماذا يفعل Reel: المحلّلات مدمجة، بلا حزم إضافية.",
          },
        },
        {
          title: { en: "A crowded or complicated interface", ar: "واجهة مزدحمة أو معقّدة" },
          body: {
            en: "Where it shows up: VLC, mpv. What Reel does: just two tabs, video and music, and a single search.",
            ar: "أين تظهر: VLC، mpv. ماذا يفعل Reel: تبويبان فقط: الفيديو والموسيقى، وبحث واحد.",
          },
        },
        {
          title: { en: "Losing your place in a video", ar: "ضياع موضع المشاهدة" },
          body: {
            en: "Where it shows up: many players. What Reel does: automatic resume for every video.",
            ar: "أين تظهر: مشغّلات كثيرة. ماذا يفعل Reel: استئناف تلقائي لكل فيديو.",
          },
        },
        {
          title: { en: "Music stops when the screen turns off", ar: "الموسيقى تتوقف عند إطفاء الشاشة" },
          body: {
            en: "Where it shows up: players made for video. What Reel does: a real background music service.",
            ar: "أين تظهر: المشغّلات المخصّصة للفيديو. ماذا يفعل Reel: خدمة موسيقى حقيقية في الخلفية.",
          },
        },
      ],
    },
  ],
  install: [
    {
      title: { en: "Download", ar: "التنزيل" },
      body: {
        en: "Tap the download button above from your phone.",
        ar: "الضغط على زر التنزيل أعلاه من الجوال.",
      },
    },
    {
      title: { en: "Open the file", ar: "فتح الملف" },
      body: {
        en: "Open the file, and if Android asks, allow \"installing from this source\".",
        ar: "فتح الملف، والسماح بـ«التثبيت من هذا المصدر» إذا طلب أندرويد ذلك.",
      },
    },
    {
      title: { en: "Allow access", ar: "السماح بالوصول" },
      body: {
        en: "Open Reel and allow it to access your video and music.",
        ar: "فتح Reel والسماح له بالوصول إلى الفيديو والموسيقى.",
      },
    },
  ],
  faq: [
    {
      q: { en: "Is it free, and are there ads?", ar: "هل هو مجاني؟ وهل فيه إعلانات؟" },
      a: {
        en: "It is free, with no ads, no paid version and no account.",
        ar: "مجاني، بلا إعلانات ولا نسخة مدفوعة ولا حساب.",
      },
    },
    {
      q: { en: "What does it do with my videos and data?", ar: "ماذا يحدث لمقاطعي وبياناتي؟" },
      a: {
        en: "They stay on your phone: the app sends no data about you or your phone. It uses the network for three things only: to play a link you open yourself, to play from a computer at home that you added, and to check ahmadnayfeh.com for a new version (at most once a day, and when you tap \"Check for updates\").",
        ar: "تبقى على الجوال: لا يرسل التطبيق أي بيانات عن المستخدم أو هاتفه. يستخدم الشبكة لثلاثة أمور فقط: تشغيل رابط يفتحه المستخدم، والتشغيل من كمبيوتر في المنزل أضافه المستخدم، والبحث في ahmadnayfeh.com عن إصدار جديد (مرة واحدة في اليوم على الأكثر، وعند الضغط على «التحقق من التحديثات»).",
      },
    },
    {
      q: { en: "How do I update it?", ar: "كيف يُحدَّث؟" },
      a: {
        en: "The app tells you when a new version is out, and downloads and installs it only after you agree. You can also check from Settings. What you had stays: places, bookmarks and settings.",
        ar: "ينبّه التطبيق إلى الإصدار الجديد، ولا ينزّله ولا يثبّته إلا بعد الموافقة. ويمكن التحقق من الإعدادات أيضًا. وتبقى مواضع المشاهدة والعلامات والإعدادات كما هي.",
      },
    },
    {
      q: { en: "Moving to a new phone?", ar: "ماذا عن الانتقال إلى جوال جديد؟" },
      a: {
        en: "Settings has \"Export data\": it saves your places, bookmarks and settings to a file that you import on the new phone. The videos themselves are not in it.",
        ar: "في الإعدادات «تصدير البيانات»: تُحفظ مواضع المشاهدة والعلامات والإعدادات في ملف يُستورد على الجوال الجديد. ولا يشمل الملف المقاطع نفسها.",
      },
    },
    {
      q: { en: "Does it work on iPhone?", ar: "هل يعمل على آيفون؟" },
      a: {
        en: "No, it is for Android only.",
        ar: "لا، التطبيق لأندرويد فقط.",
      },
    },
  ],
}
