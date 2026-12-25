---
title: "DIP-Lib: مجموعة أدوات تفاعلية لمعالجة الصور الرقمية"
slug: "digital-image-processing-lib"
lang: "ar"
date: "2025-04-30"
coverImage: "/images/projects/digital-image-processing-lib.webp"
tags: ["Image Processing", "Computer Vision"]
excerpt: "تطبيق Streamlit لتعلّم معالجة الصور الكلاسيكية: تسع وحدات بمعاملات تتغير مباشرة، تُرصّ في سلسلة معالجة (pipeline) تعرض الصورة بعد كل خطوة."
category: "Lab"
githubLink: "https://github.com/Ahmad-Nayfeh/Digital-Image-Processing-Library"
liveDemoUrl: "https://digital-image-processing-library-nahmad.streamlit.app/"
featured: false
highlights:
  - "تسع وحدات كلاسيكية لمعالجة الصور"
  - "رصّ الخطوات في سلسلة معالجة مع عرض كل مرحلة"
  - "OpenCV و scikit-image خلف واجهة Streamlit"
result: "تطبيق تفاعلي بتسع وحدات لمعالجة الصور"
---

# DIP-Lib

> مكان يُظهر ما تفعله عملية معالجة الصور بتحريك منزلق، بدلًا من القراءة عنها.

## كيف يعمل

تُرفع صورة، وتُختار وحدة، وتُضبط معاملاتها، ويُعاين الأثر. ثم تُضاف إلى سلسلة المعالجة (pipeline)، ويتكرر ذلك، ثم تُشغَّل السلسلة: يعرض التطبيق الصورة بعد كل خطوة، ويحسب PSNR و SSIM بين الصورة الأصلية والنتيجة، ويتيح تنزيلها. يمكن حذف الخطوات وتفريغ السلسلة في أي وقت.

## الوحدات التسع

- **تقليل العينات والاستيفاء:** تصغير وتكبير بطرق مختلفة (أقرب جار nearest، الخطي الثنائي bilinear، Lanczos).
- **التحويلات الهندسية:** تدوير، وتحجيم، وإزاحة، وقصّ (shear).
- **الضجيج:** إضافة ضجيج غاوسي أو ضجيج الملح والفلفل (salt-and-pepper)، ثم إزالته بمرشحات التمويه الغاوسي أو الوسيط (median) أو المتوسطات غير المحلية (non-local means).
- **التحسين:** تصحيح غاما، ومعادلة المدرج التكراري (histogram equalisation)، و CLAHE.
- **تصحيح الإضاءة:** طرح التمويه في المجال المكاني، أو الترشيح الهومومورفي (homomorphic filtering) في المجال الترددي.
- **كشف الحواف:** Sobel و Scharr و Laplacian و Canny.
- **زيادة الحدة:** قناع عدم الحدة (unsharp masking).
- **التعتيب (thresholding):** شامل أو تكيّفي.
- **الفضاءات اللونية:** التحويل بين BGR و RGB و HSV و LAB، وعرض كل قناة.

## لقطات من التطبيق

![لوحة التحكم: صورة أزهار مرفوعة وقائمة اختيار الوحدة](/images/projects/digital-image-processing-lib/demo1.webp)
![صورة داكنة قبل التحسين وبعده مع المدرجات التكرارية اللونية: بعد التحسين تنتقل المنحنيات إلى قيم أفتح](/images/projects/digital-image-processing-lib/demo2.webp)
![سلسلة معالجة من خطوتين: الأصل، ثم الصورة المحسّنة، ثم الصورة بعد تدويرها، مع القيم النهائية PSNR 9.34 dB و SSIM 0.398](/images/projects/digital-image-processing-lib/demo3.webp)

## الأدوات المستخدمة

Python و OpenCV و NumPy و scikit-image للمعالجة، و Streamlit للواجهة.
