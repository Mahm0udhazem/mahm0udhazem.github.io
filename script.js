/* ============================================================
   Mahmoud Hazem — portfolio behaviour
   Vanilla JS. No dependencies, no network calls.
   ============================================================ */
(function () {
  "use strict";

  var root = document.documentElement;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------------- language ---------------- */
  var AR = {
    "a11y.skip": "تخطَّ إلى الأعمال",
    "nav.work": "الأعمال",
    "nav.inside": "جوه الشغل",
    "nav.approach": "طريقتي",
    "nav.about": "عني",
    "nav.contact": "تواصل",
    "hero.eyebrow": "القاهرة، مصر · متاح للعمل الحر",
    "hero.title": "برمجيات تشتغل على جهازك، مش على سيرفر حد تاني.",
    "hero.lede": "أنا محمود حازم. بكتب أدوات لسطح المكتب وللمتصفح مش محتاجة سيرفر وراها. بتشتغل أوفلاين، وبدون حساب، ومش بتبعت حاجة لأي حد.",
    "hero.cta1": "شوف الأعمال",
    "hero.cta2": "كلّمني",
    "hero.fact1k": "شغّال",
    "hero.fact1v": "منتجين على ٤ منصّات",
    "hero.fact2k": "سيرفرات",
    "hero.fact2v": "ولا واحد. ولا تتبّع",
    "hero.fact3k": "اللغات",
    "hero.fact3v": "بايثون · رَست · جافاسكريبت",
    "hero.role": "مطوّر · أدوات أمن وصوت",
    "work.title": "أعمال مختارة",
    "work.intro": "منتجين بنيتهم من المحرّك: الكود، والنافذة، وملفات التثبيت، والمواقع. الاتنين بيشتغلوا على الجهاز اللي متسطّبين عليه وبيفضلوا شغالين حتى لو النت اتقطع.",
    "p1.kind": "أمن · سطح مكتب",
    "p1.tag": "دفاع نشط أوفلاين على ويندوز ولينكس وماك.",
    "p1.desc": "بيراقب العمليات والاتصالات والملفات اللي البرامج بتكتبها. الملفات الفدّانة بتكشف مشفّر الفدية وهو شغال. التقييم بيفضل تقييم لحد ما تقرر تعمل إيه، والتنفيذ مقفول لحد ما تشغّله. بدون حساب، وبدون سيرفر، وبدون تتبّع. النافذة والخدمة اللي من غير واجهة بيشغّلوا نفس المحرّك، فسيرفر ٥١٢ ميجا بياخد نفس الفحوصات اللي بياخدها لابتوب.",
    "p1.b1": "الكشف والتنفيذ منفصلين. مفيش عملية بتتقفل ولا ملف بيتحجر غير لما تشغّل ده بنفسك.",
    "p1.b2": "الفخاخ بتتقارن بالـ SHA-256 مش باسم الملف. ولو النظام مش بيدّي أحداث تغيير، بيمسح كل ٣٠ ثانية.",
    "p1.b3": "قواعد جدار حماية لويندوز ولينكس وماك. وزر واحد بيقطع الجهاز عن الشبكة.",
    "p1.s1k": "ذاكرة خاملة",
    "p1.s2k": "معالج خامل",
    "p1.s3k": "سرعة المسح",
    "p1.s4k": "اختبار ناجح",
    "p1.cap": "الأرقام من أداة القياس بتاعة المشروع، على نواة واحدة، عند الكوميت cbef17c. البناء بيفشل لو الذاكرة الخاملة عدّت ٦٤ ميجا، أو المعالج الخامل عدّى ١٪، أو سرعة المسح نزلت تحت ٣٠ ميجا/ث.",
    "p2.kind": "صوت · سطح مكتب ومتصفح",
    "p2.tag": "بيشيل الموسيقى من الفيديو ويسيب الأصوات.",
    "p2.desc": "حط فيديو عندك، أو دوس الزر على التاب اللي بتتفرج عليه، والموسيقى تروح والكلام يفضل. موديل الكلام بيشتغل جوه متصفحك عبر ONNX Runtime وAudioWorklet، مع مخزن تأخير ٦ فريمات عشان الفريم البطيء ما يعملش طقة. مفيش حاجة بتترفع. والإضافة مش بتعمل أي طلب على الشبكة.",
    "p2.b1": "برنامج ويندوز للملفات، وإضافة كروم للتاب اللي بتتفرج عليه.",
    "p2.b2": "الموديل بيشتغل على المعالج بتاعك وبيلاحق الوقت الحقيقي على نواة واحدة.",
    "p2.b3": "بيشيل كل حاجة مش صوت. وبيشتغل على كروم بس لحد دلوقتي.",
    "p2.s1k": "اللي المعالجة بتزوّده",
    "p2.s2k": "تكلفة الموديل لكل ١٠ مللي",
    "p2.s3k": "طلبات على الشبكة",
    "p2.cap": "مقيسة على خط المعالجة بتاع الإضافة نفسه، بمقارنة خرجه بمدخله. المسار الكامل لحد السماعة اتقاس ٢٤٩ مللي على جهاز اختبار بنواة واحدة.",
    "spec.platforms": "الأنظمة",
    "spec.built": "مبني بـ",
    "spec.license": "الرخصة",
    "link.code": "الكود",
    "link.site": "صفحة المشروع",
    "link.releases": "التحميلات",
    "p3.kind": "ويب · ستاتيك",
    "p3.title": "المواقع اللي وراهم",
    "p3.tag": "موقعين للمنتجات، مكتوبين بإيدي.",
    "p3.desc": "كل منتج معاه موقع كتبته أنا: بدون فريمورك، وبدون تحليلات، وبدون كوكيز، ومفيش أي حاجة بتتحمّل من دومين تاني. موقع TBD فيه نسخة قابلة للدوس من نافذة البرنامج. وموقع Voice Left بيشغّل الموديل الحقيقي جوه الصفحة، فتسمع مقطع والموسيقى متشالة منه.",
    "p3.data": "بدون تحليلات ولا كوكيز",
    "spec.hosted": "مستضاف على",
    "inside.title": "جوه الشغل",
    "inside.intro": "قرارين أخدوا أطول وقت، مرسومين بالشكل اللي بيشتغلوا بيه.",
    "vl.diagram.title": "Voice Left من الأول للآخر",
    "vl.diagram.cap": "كل ده بيشتغل على الجهاز اللي قدامك. الموديل هو الجزء الغالي الوحيد: من ٣.٧ لـ ٦.٨ مللي شغل لكل ١٠ مللي صوت، على نواة واحدة.",
    "vl.diagram.alt": "خط معالجة Voice Left: الفيديو أو التاب، ثم AudioWorklet فيه تحليل STFT، ثم موديل الكلام على ONNX، ثم مخزن تأخير ٦ فريمات، ثم السماعات. ١١١ مللي تأخير وصفر طلبات شبكة.",
    "tbd.diagram.title": "TBD من الإشارة للقرار",
    "tbd.diagram.cap": "التقييم والتنفيذ خطوتين منفصلتين، والتنفيذ مقفول افتراضيًا. إنذار كاذب واحد بيقتل عملية إنتاج بيكلّف أكتر من التهديد اللي اتخمّن.",
    "tbd.diagram.alt": "محرّك TBD: فحوصات العمليات والاتصالات والاستمرارية وحارس الملفات والفخاخ، بعدها تقييم بدون تنفيذ، وبعدها تنفيذ مقفول افتراضيًا يوصل لجدار الحماية أو العزل.",
    "approach.title": "ببني إزاي",
    "approach.intro": "تلات قواعد بمشي عليها.",
    "ap1.title": "الجهاز الأول",
    "ap1.body": "لو خاصية محتاجة سيرفر، بدوّر على طريقة تانية أبنيها بيها. المنتجين بيعملوا شغلهم على الجهاز، وبدون حساب، وبدون أي حاجة ترجع ليَّ.",
    "ap2.title": "كل الأنظمة بشكل طبيعي",
    "ap2.body": "نفس السلوك على ويندوز ولينكس وماك، وملف تثبيت مش بيخوّف الناس. كود واحد، وبناء حقيقي لكل نظام، ومفيش نظام متساب «قريبًا».",
    "ap3.title": "بالقياس، مش بالكلام",
    "ap3.body": "التأخير والذاكرة ونسب الكشف بتتقاس على ملفات حقيقية، والرقم بيتحط في مكان أي حد يتأكد منه. ولو مش قادر أقيسه، مش بيتحط على الصفحة.",
    "about.title": "عني",
    "about.p1": "أنا محمود، مطوّر في القاهرة. اتعلمت وأنا ببني الأدوات اللي كنت عايزها: طريقة أشيل بيها الموسيقى من فيديو من غير ما أرفعه، وطريقة أدّي بيها كمبيوتر عادي فرصة قدام الفدية من غير اشتراك.",
    "about.p2": "معظم اللي أعرفه جه من إني أطلع أدواتي، وأكسرها، وأصلّحها. بايثون ورَست في الشغل اللي لازم يكون سريع وقريب من النظام. وجافاسكريبت في اللي لازم يشتغل جوه المتصفح.",
    "about.p3": "معظم اللي ببنيه بيبدأ بأداة مش لاقيها: بتشتغل أوفلاين، وبتتسطّب في خطوة، ومش بتطلب حساب.",
    "about.langs": "اللغات",
    "about.langsval": "العربية (أصلية) · الإنجليزية (عملية)",
    "about.based": "مكاني",
    "about.basedval": "القاهرة، مصر · شغل عن بُعد",
    "about.toolbox": "الأدوات",
    "about.toolboxnote": "أدوات بستخدمها لأنها مناسبة للشغل، مش لأنها في قائمة.",
    "tool.security": "أمن",
    "tool.audio": "صوت ووسائط",
    "tool.desktop": "سطح مكتب",
    "tool.web": "ويب",
    "inside.title": "جوه الشغل",
    "inside.intro": "القرارين اللي أخدوا أطول وقت، مرسومين بالشكل اللي بيشتغلوا بيه فعلاً.",
    "vl.diagram.title": "Voice Left من الأول للآخر",
    "vl.diagram.cap": "كل حاجة في الخط ده بتشتغل على الجهاز اللي انت قاعد عليه. الموديل هو الجزء التقيل الوحيد، وبيعرف يلاحق الوقت الحقيقي على نواة واحدة.",
    "vl.diagram.alt": "خط معالجة Voice Left: الفيديو أو التاب، بعدها AudioWorklet فيه تحليل STFT، بعدها موديل الكلام عبر ONNX، بعدها مخزن تأخير ٦ فريمات، بعدها السماعات. ١١١ مللي تأخير وصفر طلبات على الشبكة.",
    "tbd.diagram.title": "TBD من الإشارة للقرار",
    "tbd.diagram.cap": "التقييم واتخاذ القرار خطوتين منفصلتين، والقرار بيفضل مقفول لحد ما تطلبه: إنذار كاذب واحد بيقتل عملية إنتاج أسوأ من التهديد اللي اتخمّن.",
    "tbd.diagram.alt": "محرّك TBD: فحوصات العمليات والاتصالات والاستمرارية وحارس الملفات والفخاخ بتمد خطوة تقييم مش بتنفّذ حاجة، بعدها خطوة تنفيذ مقفولة افتراضيًا وبتوصل لقواعد جدار الحماية أو عزل الشبكة.",
    "contact.title": "خلّينا نبني حاجة",
    "contact.intro": "بشتغل شغل حر: تطبيقات سطح مكتب، وإضافات متصفح، وأدوات أمن، وأي حاجة لازم تشتغل أوفلاين. قوللي محتاج إيه وأنا أقولك أقدر أعمله ولا لأ.",
    "contact.email": "ابعت إيميل",
    "contact.copy": "انسخ الإيميل",
    "footer.note": "HTML وCSS مكتوبين بإيدي. بدون فريمورك، وبدون تتبّع.",
    "toast.copied": "الإيميل اتنسخ",
    "toast.failed": "معرفتش أنسخ، اختار الإيميل بإيدك"
  };

  var EN = {};
  document.querySelectorAll("[data-i18n]").forEach(function (el) {
    EN[el.getAttribute("data-i18n")] = el.innerHTML;
  });
  var ARIA = {};
  document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
    ARIA[el.getAttribute("data-i18n-aria")] = el.getAttribute("aria-label") || "";
  });

  var titles = {
    en: document.title,
    ar: "محمود حازم — برمجيات تشتغل على جهازك"
  };
  var langBtn = document.getElementById("lang");
  var langLabel = document.getElementById("lang-label");

  function applyLang(lang) {
    var dict = lang === "ar" ? AR : EN;
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (dict[key] !== undefined) el.innerHTML = dict[key];
    });
    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-aria");
      if (lang === "ar" && AR[key]) el.setAttribute("aria-label", AR[key]);
      else if (ARIA[key]) el.setAttribute("aria-label", ARIA[key]);
    });
    root.lang = lang;
    root.dir = lang === "ar" ? "rtl" : "ltr";
    document.title = titles[lang];
    langLabel.textContent = lang === "ar" ? "English" : "العربية";
    try { localStorage.setItem("mh-lang", lang); } catch (e) {}
    if (window.__mhDraw) window.__mhDraw();
  }

  var saved = "en";
  try { saved = localStorage.getItem("mh-lang") || "en"; } catch (e) {}
  if (saved === "ar") applyLang("ar");

  if (langBtn) {
    langBtn.addEventListener("click", function () {
      applyLang(root.lang === "ar" ? "en" : "ar");
    });
  }

  /* ---------------- nav + scroll progress ---------------- */
  var nav = document.getElementById("nav");
  var bar = document.getElementById("progress");

  function onScroll() {
    if (window.scrollY > 24) nav.classList.add("is-stuck");
    else nav.classList.remove("is-stuck");
    if (bar) {
      var max = document.documentElement.scrollHeight - window.innerHeight;
      var p = max > 0 ? Math.min(window.scrollY / max, 1) : 0;
      bar.style.transform = "scaleX(" + p.toFixed(4) + ")";
    }
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  onScroll();

  /* ---------------- active section ---------------- */
  var navLinks = Array.prototype.slice.call(document.querySelectorAll(".nav-links a"));
  var sections = navLinks
    .map(function (a) { return document.querySelector(a.getAttribute("href")); })
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length) {
    var spy = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          navLinks.forEach(function (a) {
            a.classList.toggle("is-active", a.getAttribute("href") === "#" + entry.target.id);
          });
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach(function (s) { spy.observe(s); });
  }

  /* ---------------- reveal on scroll ---------------- */
  var reveals = document.querySelectorAll(".reveal");
  if (reduce || !("IntersectionObserver" in window)) {
    reveals.forEach(function (el) { el.classList.add("is-in"); });
  } else {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.08 }
    );
    reveals.forEach(function (el) { io.observe(el); });
  }

  /* ---------------- copy email ---------------- */
  var copyBtn = document.getElementById("copy");
  var toast = document.getElementById("toast");
  var toastTimer;

  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("is-on");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.classList.remove("is-on"); }, 2200);
  }

  function currentDict() { return root.lang === "ar" ? AR : EN; }

  if (copyBtn) {
    copyBtn.addEventListener("click", function () {
      var text = copyBtn.getAttribute("data-copy");
      function done() { showToast(currentDict()["toast.copied"]); }
      function fail() { showToast(currentDict()["toast.failed"]); }
      function fallback() {
        try {
          var ta = document.createElement("textarea");
          ta.value = text;
          ta.setAttribute("readonly", "");
          ta.style.position = "fixed";
          ta.style.opacity = "0";
          document.body.appendChild(ta);
          ta.select();
          var ok = document.execCommand("copy");
          document.body.removeChild(ta);
          ok ? done() : fail();
        } catch (e) { fail(); }
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done).catch(fallback);
      } else {
        fallback();
      }
    });
  }

  /* ---------------- year ---------------- */
  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());

  /* ---------------- hero field ---------------- */
  var canvas = document.getElementById("field");
  if (canvas && !reduce) {
    var ctx = canvas.getContext("2d");
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var w = 0, h = 0, dots = [], pointer = { x: -999, y: -999 };
    var STEP = 34;

    function build() {
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      dots = [];
      for (var y = STEP; y < h; y += STEP) {
        for (var x = STEP; x < w; x += STEP) {
          dots.push({ x: x, y: y, r: 1.1 });
        }
      }
    }

    function draw() {
      ctx.clearRect(0, 0, w, h);
      for (var i = 0; i < dots.length; i++) {
        var d = dots[i];
        var dx = d.x - pointer.x;
        var dy = d.y - pointer.y;
        var dist = Math.sqrt(dx * dx + dy * dy);
        var near = dist < 160 ? 1 - dist / 160 : 0;
        var r = d.r + near * 1.9;
        ctx.beginPath();
        ctx.arc(d.x, d.y, r, 0, Math.PI * 2);
        ctx.fillStyle = near > 0.02
          ? "rgba(198,242,78," + (0.12 + near * 0.55).toFixed(3) + ")"
          : "rgba(255,255,255,0.07)";
        ctx.fill();
      }
    }

    window.__mhDraw = draw;

    var ticking = false;
    window.addEventListener("pointermove", function (e) {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(function () { draw(); ticking = false; });
      }
    }, { passive: true });

    window.addEventListener("pointerleave", function () {
      pointer.x = -999; pointer.y = -999; draw();
    });

    var rt;
    window.addEventListener("resize", function () {
      clearTimeout(rt);
      rt = setTimeout(function () { build(); draw(); }, 180);
    });

    build();
    draw();
  }
})();
