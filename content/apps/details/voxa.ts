// Voxa: page data for /apps/voxa/. First carried over from the app's original Arabic information
// page; revised on 2026-11-20 against the app's source (sign-in, sync, cloud allowances, in-app updates),
// and on 2026-11-27 for the new design and the features added since (pictures retaken),
// and on 2026-12-23 for the shared design system (pictures and video retaken).
import type { AppDetail } from "../types"

export const detail: AppDetail = {
  slug: "voxa",
  tagline: {
    en: "Turn audio into text",
    ar: "من الصوت إلى النص",
  },
  intro: {
    en: "WhatsApp voice notes, meetings, lectures and YouTube clips become organised text that shows who said what, with summaries, translation and export. It works without an account; signing in syncs your library between the browser and the Android app.",
    ar: "ملاحظات واتساب الصوتية، الاجتماعات، المحاضرات ومقاطع يوتيوب تصير نصاً منظّماً يبيّن من قال ماذا، مع تلخيص وترجمة وتصدير. يعمل بلا حساب، وتسجيل الدخول يزامن المكتبة بين المتصفح وتطبيق أندرويد.",
  },
  facts: [
    { en: "Free", ar: "مجاني" },
    { en: "Arabic and English", ar: "عربي وإنجليزي" },
    { en: "Works without an account; sign in only to sync", ar: "يعمل بلا حساب، والتسجيل للمزامنة فقط" },
    { en: "Needs a free Gemini key from Google", ar: "يحتاج مفتاح Gemini مجانياً من Google" },
  ],
  downloads: [
    {
      kind: "open",
      primary: true,
      href: "app/",
      label: { en: "Open Voxa in the browser", ar: "فتح التطبيق في المتصفح" },
    },
    {
      kind: "apk",
      href: "voxa.apk",
      release: ".",
      label: { en: "Download the Android app (APK)", ar: "تنزيل تطبيق أندرويد (APK)" },
      version: "1.0.17",
      size: "14.8 MB",
      note: { en: "Android 7 or newer", ar: "أندرويد 7 فأحدث" },
    },
  ],
  video: {
    src: "/apps/voxa/media/voxa-tour.mp4",
    poster: "/apps/voxa/media/voxa-tour.jpg",
    title: {
      en: "Voxa in one minute: a recording becomes text, then a summary, answers, search and files (silent, with Arabic on-screen text)",
      ar: "Voxa في دقيقة: من التسجيل إلى النص، ثم الملخّص والأسئلة والبحث والتصدير (بلا صوت، بنصوص عربية على الشاشة)",
    },
  },
  features: [
    {
      title: { en: "Any audio or video", ar: "أي صوت أو فيديو" },
      body: {
        en: "A file in any common format, several files at once, a microphone recording, a YouTube link, or WhatsApp voice notes. The Android app also takes YouTube playlists, podcasts, links to audio files, and voice notes shared straight from WhatsApp.",
        ar: "ملف بأي صيغة شائعة، عدة ملفات معاً، تسجيل بالميكروفون، رابط يوتيوب، أو رسائل واتساب الصوتية. ويقبل تطبيق أندرويد أيضاً قوائم تشغيل يوتيوب، والبودكاست، وروابط الملفات الصوتية، والملاحظات الصوتية المشاركة مباشرة من واتساب.",
      },
    },
    {
      title: { en: "Who said what", ar: "من قال ماذا" },
      body: {
        en: "It tells the speakers apart. Name each speaker once and the name is applied to the whole text.",
        ar: "يميّز المتحدثين، ويُسمّى كل متحدث مرة واحدة فيُطبَّق الاسم على النص كله.",
      },
    },
    {
      title: { en: "Timestamps that take you to the audio", ar: "توقيت ينقل إلى الصوت" },
      body: {
        en: "Tap the timestamp of any line to play the audio from there, edit the text with a tap, and search inside it and across your whole library.",
        ar: "الضغط على توقيت أي سطر يبدأ الصوت منه، والتعديل بنقرة، والبحث داخل النص وفي المكتبة كلها.",
      },
    },
    {
      title: { en: "Summary, translation and questions", ar: "تلخيص وترجمة وأسئلة" },
      body: {
        en: "A summary with the key points and tasks, line-by-line translation, and you can ask the recording any question and get an answer from its content, with the times it refers to as links that jump to the audio.",
        ar: "ملخص بأهم النقاط والمهام، وترجمة سطراً بسطر، وإجابة عن أي سؤال من محتوى التسجيل، مع الأوقات التي تستند إليها كروابط تنقل إلى الصوت.",
      },
    },
    {
      title: { en: "Keeps working with the screen off", ar: "يكمل العمل والشاشة مطفأة" },
      body: {
        en: "On Android, long transcriptions and recordings continue while the phone is locked. If the free daily quota runs out or the internet drops, the work waits and resumes by itself; on mobile data it asks before uploading audio. A recording cut off by a sudden close is back in the library when the app opens.",
        ar: "على أندرويد يستمر التفريغ الطويل والتسجيل والهاتف مقفل. وإذا نفدت الحصة اليومية المجانية أو انقطع الإنترنت ينتظر العمل ثم يستأنف وحده، وعلى بيانات الجوال يظهر سؤال قبل رفع الصوت. والتسجيل الذي انقطع بإغلاق التطبيق فجأة يعود إلى المكتبة عند فتحه.",
      },
    },
    {
      title: { en: "A careful editor", ar: "محرّر دقيق" },
      body: {
        en: "Follow the audio word by word, split and merge lines, replace across the text, mark lines and add notes. Polish and add diacritics without changing your words, keep a glossary of names and terms, and detect Quran verses to place them in their exact text with the surah and verse number.",
        ar: "متابعة الصوت كلمة بكلمة، وتقسيم الأسطر ودمجها، والاستبدال في النص كله، والتظليل والملاحظات. وتنقيح النص وتشكيله دون تغيير كلماته، وقاموس للأسماء والمصطلحات، واكتشاف الآيات القرآنية لتُكتب بنصها المضبوط مع اسم السورة ورقم الآية.",
      },
    },
    {
      title: { en: "Rewrite, idea by idea", ar: "إعادة كتابة، فكرةً فكرة" },
      body: {
        en: "The recording's ideas are listed first; pick some or all and have them written as a summary, an edited text in the speaker's own words (anything added is shown in brackets), an essay, or a Friday sermon with all its pillars and verses taken from the Quran text, never from the AI. A long recording is written idea by idea, so nothing is squeezed into a few lines.",
        ar: "تظهر أفكار التسجيل أولاً، فيُختار بعضها أو كلها، ليُكتب تلخيصاً، أو تهذيباً بكلمات المتحدث نفسه (وما أُضيف يظهر بين معقوفتين)، أو مقالاً، أو خطبة جمعة بأركانها كاملة وآياتها من نص المصحف لا من الذكاء الاصطناعي. ويُكتب التسجيل الطويل فكرةً فكرة، فلا يُختصر في أسطر قليلة.",
      },
    },
    {
      title: { en: "Find it by meaning, then cut the clip", ar: "بحث بالمعنى ثم قصّ المقطع" },
      body: {
        en: "Describe an idea in your own words and Voxa shows where it was discussed, even if it was said differently. Play from there, or cut that part as audio, or from the original video.",
        ar: "تُكتب الفكرة بأي كلمات فيُظهر Voxa أين نوقشت، حتى لو قيلت بكلمات أخرى. ثم الاستماع من موضعها، أو قصّ ذلك الجزء صوتاً، أو فيديو من الملف الأصلي.",
      },
    },
    {
      title: { en: "Organise and listen", ar: "تنظيم واستماع" },
      body: {
        en: "Put tags on recordings and filter the library by them, see how much each speaker talked, skip long silences, repeat one part until you have it, and continue a long lecture from where you stopped. Choose several recordings at once to tag, export or delete them, and a search opens the recording at the very words.",
        ar: "وسوم للتسجيلات وتصفية المكتبة بها، ومدة حديث كل متحدث، وتخطي فترات الصمت الطويلة، وتكرار مقطع حتى إتقانه، ومتابعة المحاضرة الطويلة من موضع التوقف. وتحديد عدة تسجيلات معاً لوسمها أو تصديرها أو حذفها، والبحث يفتح التسجيل عند الكلمات نفسها.",
      },
    },
    {
      title: { en: "Export", ar: "تصدير" },
      body: {
        en: "Word, PDF, TXT, Markdown for notes apps and CSV for Excel, SRT and VTT subtitle files, or the original video with Arabic subtitles printed on it, with or without timestamps and speaker names. A whole series can become one book.",
        ar: "Word و PDF و TXT، وMarkdown لتطبيقات الملاحظات، وCSV لبرنامج Excel، وملفات الترجمة SRT و VTT، أو الفيديو الأصلي بترجمة عربية مطبوعة عليه، مع التوقيت وأسماء المتحدثين أو بدونهما. ويمكن أن تصير سلسلة كاملة كتاباً واحداً.",
      },
    },
    {
      title: { en: "Other tools", ar: "أدوات أخرى" },
      body: {
        en: "Live transcription while you speak, ask questions across your whole library, study cards and quizzes from a lecture, an Arabic proofreader, questions about a PDF, text from images and PDF files, text to speech (including long audiobooks), and an audio and video converter that runs on your device.",
        ar: "تفريغ مباشر أثناء الكلام، أسئلة على المكتبة كلها، بطاقات مراجعة واختبارات من المحاضرة، مدقّق عربي، أسئلة على ملف PDF، استخراج النص من الصور وملفات PDF، تحويل النص إلى كلام (حتى الكتب الصوتية الطويلة)، ومحوّل للصوت والفيديو يعمل على الجهاز نفسه.",
      },
    },
    {
      title: { en: "One library on the browser and the phone", ar: "مكتبة واحدة على المتصفح والهاتف" },
      body: {
        en: "Sign in with Google or with an e-mail and password, and your library, its audio and your keys follow you between the website and the Android app. Signing in is optional.",
        ar: "تسجيل الدخول بحساب Google أو ببريد وكلمة مرور ينقل المكتبة وصوتها والمفاتيح بين الموقع وتطبيق أندرويد. وهو اختياري.",
      },
    },
  ],
  screenshots: [
    {
      src: "/images/apps/voxa/transcript.webp",
      caption: { en: "The transcript: each line with its speaker and its time, and above it the recording drawn as a speech map coloured by speaker", ar: "النص: كل سطر باسم متحدثه وتوقيته، وفوقه التسجيل مرسوماً خريطةً للكلام ملوّنة بحسب المتحدث" },
      shape: "phone",
    },
    {
      src: "/images/apps/voxa/summary.webp",
      caption: { en: "The Summary tab: a short summary, the key points and chapters that jump to the audio", ar: "تبويب «الملخص»: خلاصة قصيرة وأهم النقاط وفصول تنقل إلى الصوت" },
      shape: "phone",
    },
    {
      src: "/images/apps/voxa/ask.webp",
      caption: { en: "The Ask tab: a question about the recording, answered with the times it refers to", ar: "تبويب «أسئلة»: سؤال عن التسجيل وإجابة تذكر الأوقات التي تستند إليها" },
      shape: "phone",
    },
    {
      src: "/images/apps/voxa/transcribe.webp",
      caption: { en: "Transcription: choose files, record with the microphone, or paste a YouTube link", ar: "تفريغ صوتي: ملفات، أو تسجيل بالميكروفون، أو رابط يوتيوب" },
      shape: "phone",
    },
    {
      src: "/images/apps/voxa/library.webp",
      caption: { en: "The library: search in titles and texts, filter by tool or tag, and choose several recordings at once", ar: "المكتبة: بحث في العناوين والنصوص، وتصفية بحسب الأداة أو الوسم، وتحديد عدة تسجيلات معاً" },
      shape: "phone",
    },
    {
      src: "/images/apps/voxa/export.webp",
      caption: { en: "Export: Word, PDF, TXT, SRT, VTT or a video with printed subtitles", ar: "التصدير: Word أو PDF أو TXT أو SRT أو VTT أو فيديو بترجمة مطبوعة" },
      shape: "phone",
    },
    {
      src: "/images/apps/voxa/card.webp",
      caption: { en: "The same transcript on a computer screen: the word being heard is highlighted, and the tools are grouped in the side menu", ar: "النص نفسه على شاشة الحاسوب: الكلمة المسموعة الآن مظلَّلة، والأدوات مجمّعة في القائمة الجانبية" },
      shape: "wide",
    },
  ],
  install: [
    {
      title: { en: "Open Voxa", ar: "فتح Voxa" },
      body: {
        en: "Straight in the browser, or download the APK file and open it on Android. If you are asked to \"allow installing from this source\", allow it.",
        ar: "في المتصفح مباشرة، أو بتنزيل ملف APK وفتحه على أندرويد. إن طُلب «السماح بالتثبيت من هذا المصدر» فتلزم الموافقة عليه.",
      },
    },
    {
      title: { en: "Add the free Gemini key", ar: "إضافة مفتاح Gemini المجاني" },
      body: {
        en: "Create it at aistudio.google.com/apikey with a Google account, no card needed. Copy it, then press \"Paste the key\" in Voxa.",
        ar: "يُنشأ من aistudio.google.com/apikey بحساب Google، بلا بطاقة، ثم يُنسخ ويُضغط «لصق المفتاح» في Voxa.",
      },
    },
    {
      title: { en: "Upload your first recording", ar: "رفع أول تسجيل" },
      body: {
        en: "In \"Transcription\", choose a file or record. In the browser, keep the tab open until it finishes; the Android app carries on with the screen off. On Android: in WhatsApp, press and hold the voice note, then Share, then Voxa.",
        ar: "من «تفريغ صوتي» باختيار ملف أو تسجيل جديد. في المتصفح تبقى الصفحة مفتوحة حتى يكتمل، أما تطبيق أندرويد فيكمل والشاشة مطفأة. على أندرويد: من واتساب بالضغط المطوّل على الملاحظة الصوتية ← مشاركة ← Voxa.",
      },
    },
    {
      title: { en: "Sign in if you want sync (optional)", ar: "تسجيل الدخول للمزامنة (اختياري)" },
      body: {
        en: "In \"Settings\", continue with Google or use an e-mail and password, then sign in with the same account on your other device. In the Android app, Google sign-in opens your phone's browser and one tap brings you back to the app.",
        ar: "من «الإعدادات» بحساب Google أو ببريد وكلمة مرور، ثم بالحساب نفسه على الجهاز الآخر. في تطبيق أندرويد يفتح تسجيل الدخول بحساب Google متصفح الهاتف، ثم تكون العودة إلى التطبيق بضغطة.",
      },
    },
  ],
  faq: [
    {
      q: { en: "Is it free?", ar: "هل هو مجاني؟" },
      a: {
        en: "Yes. The app is free and runs on your own Google key within the free daily quota. If the quota runs out, it comes back the next day.",
        ar: "نعم. التطبيق مجاني، ويعمل بمفتاح خاص بكل مستخدم من Google ضمن الحصة المجانية اليومية. إذا انتهت الحصة تعود في اليوم التالي.",
      },
    },
    {
      q: { en: "Where are my recordings and texts kept?", ar: "أين تُحفظ تسجيلاتي ونصوصي؟" },
      a: {
        en: "On your device. The audio is sent straight from your device to the speech service to be transcribed: Google's, with your own key, or Groq or ElevenLabs if you add a key for one of them and choose it. If you sign in, a copy of your library and your keys is also stored in the app's cloud database so your account can reach them from your other devices, with your e-mail, your name and when you last used the app.",
        ar: "على الجهاز نفسه. الصوت يُرسل مباشرة منه إلى خدمة التفريغ: خدمة Google بمفتاح المستخدم، أو Groq أو ElevenLabs عند إضافة مفتاح لإحداهما واختيارها. ومع تسجيل الدخول تُحفظ أيضاً نسخة من المكتبة والمفاتيح في قاعدة بيانات التطبيق السحابية ليصل إليها الحساب من الأجهزة الأخرى، ومعها البريد والاسم ووقت آخر استخدام للتطبيق.",
      },
    },
    {
      q: { en: "What about privacy?", ar: "ماذا عن الخصوصية؟" },
      a: {
        en: "On the free plan, Google may use the content you send to improve its products, so do not upload confidential recordings. If you sign in, your synced library is stored in a cloud database run by the app's developer, who can access it as its administrator; your keys there can be read by your account only. You can delete the account and everything it holds in the cloud from \"Settings\".",
        ar: "في الخطة المجانية قد تستخدم Google المحتوى المرسل لتحسين منتجاتها، فلا يُنصح برفع تسجيلات سرّية. ومع تسجيل الدخول تُحفظ المكتبة المتزامنة في قاعدة بيانات سحابية يديرها مطوّر التطبيق ويستطيع الوصول إليها بصفته مشرفاً عليها؛ أما المفاتيح فيها فلا يقرؤها إلا حساب صاحبها. ويمكن حذف الحساب وكل ما له في السحابة من «الإعدادات».",
      },
    },
    {
      q: { en: "Do I need an account?", ar: "هل أحتاج إلى حساب؟" },
      a: {
        en: "No. Without an account your library and keys stay on the device you use, and each device has its own library, which can be saved to one file and restored from it. Signing in, with Google or an e-mail and password, adds sync between the website and the Android app.",
        ar: "لا. بلا حساب تبقى المكتبة والمفاتيح على الجهاز نفسه، ولكل جهاز مكتبته، ويمكن حفظها في ملف واحد واستعادتها منه. تسجيل الدخول، بحساب Google أو ببريد وكلمة مرور، يضيف المزامنة بين الموقع وتطبيق أندرويد.",
      },
    },
    {
      q: { en: "Does it work without internet?", ar: "هل يعمل بلا إنترنت؟" },
      a: {
        en: "In part. The library opens without a connection, in the Android app and in a browser that has opened Voxa before, so saved texts can be read, searched and edited. Transcribing, summaries, translation and questions need the internet.",
        ar: "جزئياً. تُفتح المكتبة بلا اتصال في تطبيق أندرويد، وفي أي متصفح سبق فتح Voxa فيه، فتبقى القراءة والبحث والتعديل في النصوص المحفوظة متاحة. أما التفريغ والتلخيص والترجمة والأسئلة فتحتاج إلى الإنترنت.",
      },
    },
    {
      q: { en: "Is there a limit on cloud storage?", ar: "هل للتخزين السحابي حدّ؟" },
      a: {
        en: "Yes. Each account has an allowance for synced audio and for synced text, set by the app's administrator. Audio is uploaded as a small compressed copy. When the audio allowance is full, the oldest cloud copies of audio are removed first, and the administrator may also set an age after which cloud audio is removed. Your texts are not removed automatically, and the device that made a recording keeps its audio.",
        ar: "نعم. لكل حساب حدّ للصوت المتزامن وحدّ للنصوص المتزامنة يحدّدهما مشرف التطبيق. يُرفع الصوت نسخةً مضغوطة صغيرة. إذا امتلأ حدّ الصوت تُحذف أقدم النسخ السحابية من الصوت أولاً، وقد يحدّد المشرف عمراً يُحذف بعده الصوت السحابي. النصوص لا تُحذف تلقائياً، والجهاز الذي سجّل المقطع يحتفظ بصوته.",
      },
    },
    {
      q: { en: "Does it support Arabic dialects?", ar: "هل يدعم اللهجات العربية؟" },
      a: {
        en: "It accepts Arabic in its dialects and English. Accuracy varies with the dialect and how clear the recording is. You can edit any line after transcription.",
        ar: "يقبل العربية بلهجاتها والإنجليزية، وتختلف الدقة بحسب اللهجة ووضوح التسجيل. يمكن تعديل أي سطر بعد التفريغ.",
      },
    },
    {
      q: { en: "Is there a file size limit?", ar: "هل للملف حدّ أقصى؟" },
      a: {
        en: "Long recordings are split automatically, and if the work is interrupted it resumes from where it stopped. Very large videos are faster on a computer than on a phone.",
        ar: "التسجيلات الطويلة تُقسَّم تلقائياً، وإن انقطع العمل يُستكمل من حيث توقف. مقاطع الفيديو الكبيرة جداً أسرع على الحاسوب منها على الهاتف.",
      },
    },
    {
      q: { en: "How do I update the Android app?", ar: "كيف يُحدَّث تطبيق أندرويد؟" },
      a: {
        en: "The app checks for a newer version when it opens and offers to download and install it; Android asks you to confirm. You can also check from \"Settings\". If that does not work, download the latest APK file from this page and install it over the old one. Your data stays.",
        ar: "يتحقق التطبيق من وجود نسخة أحدث عند فتحه ويعرض تنزيلها وتثبيتها، ويطلب أندرويد الموافقة. ويمكن التحقق أيضاً من «الإعدادات». إن لم ينجح ذلك فيُنزَّل ملف APK الأحدث من هذه الصفحة ويُثبَّت فوق القديم، وتبقى البيانات.",
      },
    },
  ],
  notes: [
    {
      en: "Everything runs inside the browser or the app, and your library is kept on your device even without an account.",
      ar: "كل شيء يعمل داخل المتصفح أو التطبيق، والمكتبة محفوظة على الجهاز حتى بلا حساب.",
    },
    {
      en: "The pictures and video on this page show the real app with sample content for illustration.",
      ar: "الصور والفيديو في هذه الصفحة تعرض التطبيق الحقيقي مع محتوى تجريبي للتوضيح.",
    },
  ],
  links: [
    {
      label: { en: "Create a free Gemini key (Google AI Studio)", ar: "إنشاء مفتاح Gemini المجاني (Google AI Studio)" },
      href: "https://aistudio.google.com/apikey",
    },
  ],
}
