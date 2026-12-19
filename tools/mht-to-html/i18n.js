/* Shared strings for the hosted MHT to HTML tool page and its wrapper.
   Same eight languages as the AFT site. Technical values (file names, .mht /
   .mhtml, MIME types, Base64, ZIP, HTML, CSS, JS) are kept as they are. */
(function () {
  var PACKS = {
    ar: {
      title: "محوّل MHT إلى HTML — AFT",
      h1: "تحويل MHT (النسخة الفائقة)",
      hint: "أزرار شغالة 100%، بدون تهنيج، ونسخ دقيق.",
      modeLabel: "طريقة التحويل:",
      optHybrid: "ZIP مدمج + مجلد للصور",
      optSingle: "ملف HTML واحد (Base64)",
      optPlain: "نص فقط",
      desktop: "فتح الصفحة بوضع الكمبيوتر",
      filesLabel: "اختر الملفات:",
      fileButton: "اختر الملفات",
      fileChosen: "تم اختيار {n} ملف",
      go: "تحويل وتنزيل",
      stProcessing: "جاري معالجة الملف {i} من {n}…",
      stCompressing: "جاري ضغط الملفات {i}…",
      stDone: "تم الانتهاء من تحويل {n} ملفات بنجاح ✓",
      stError: "خطأ في الملف {name}: {msg}",
      stBadMht: "ملف MHT غير صالح",
      stNoHtml: "لم يتم العثور على كود HTML",
      themeToDark: "التحويل إلى الوضع الليلي",
      themeToLight: "التحويل إلى الوضع النهاري",
      themeToAuto: "العودة إلى وضع الجهاز",
      langLabel: "لغة الصفحة",
      back: "← رجوع إلى المشاريع",
      star: "لو عايز تدعمنا حط نجمة على GitHub ↗",
      dlLatest: "تحميل آخر نسخة",
      versionsSummary: "الإصدارات السابقة ({n})",
      versionsNote: "كل إصدار ملف HTML واحد يعمل بنفسه. الأحدث أولًا.",
      versionItem: "الإصدار {n}"
    },
    en: {
      title: "MHT to HTML converter — AFT",
      h1: "MHT conversion (Ultra Fix)",
      hint: "Working buttons, no freezing, accurate copying.",
      modeLabel: "Conversion mode:",
      optHybrid: "Combined ZIP + image folder",
      optSingle: "Single HTML file (Base64)",
      optPlain: "Text only",
      desktop: "Open the page in desktop view",
      filesLabel: "Choose files:",
      fileButton: "Choose files",
      fileChosen: "{n} file(s) selected",
      go: "Convert and download",
      stProcessing: "Processing file {i} of {n}…",
      stCompressing: "Compressing file {i}…",
      stDone: "Finished converting {n} file(s) ✓",
      stError: "Error in file {name}: {msg}",
      stBadMht: "Not a valid MHT file",
      stNoHtml: "No HTML code found in the file",
      themeToDark: "Switch to dark mode",
      themeToLight: "Switch to light mode",
      themeToAuto: "Back to device mode",
      langLabel: "Page language",
      back: "← Back to projects",
      star: "If you want to support us, star it on GitHub ↗",
      dlLatest: "Download the latest version",
      versionsSummary: "Earlier versions ({n})",
      versionsNote: "Each version is a single HTML file that works on its own. Newest first.",
      versionItem: "Version {n}"
    },
    fr: {
      title: "Convertisseur MHT vers HTML — AFT",
      h1: "Conversion MHT (Ultra Fix)",
      hint: "Des boutons qui fonctionnent, sans blocage, avec une copie fidèle.",
      modeLabel: "Mode de conversion :",
      optHybrid: "ZIP combiné + dossier d'images",
      optSingle: "Un seul fichier HTML (Base64)",
      optPlain: "Texte uniquement",
      desktop: "Ouvrir la page en affichage bureau",
      filesLabel: "Choisir les fichiers :",
      fileButton: "Choisir les fichiers",
      fileChosen: "{n} fichier(s) sélectionné(s)",
      go: "Convertir et télécharger",
      stProcessing: "Traitement du fichier {i} sur {n}…",
      stCompressing: "Compression du fichier {i}…",
      stDone: "Conversion terminée pour {n} fichier(s) ✓",
      stError: "Erreur dans le fichier {name} : {msg}",
      stBadMht: "Fichier MHT non valide",
      stNoHtml: "Aucun code HTML trouvé dans le fichier",
      themeToDark: "Passer en mode sombre",
      themeToLight: "Passer en mode clair",
      themeToAuto: "Revenir au mode de l'appareil",
      langLabel: "Langue de la page",
      back: "← Retour aux projets",
      star: "Pour nous soutenir, mettez une étoile sur GitHub ↗",
      dlLatest: "Télécharger la dernière version",
      versionsSummary: "Versions précédentes ({n})",
      versionsNote: "Chaque version est un seul fichier HTML qui fonctionne seul. La plus récente en premier.",
      versionItem: "Version {n}"
    },
    es: {
      title: "Conversor de MHT a HTML — AFT",
      h1: "Conversión de MHT (Ultra Fix)",
      hint: "Botones que funcionan, sin bloqueos y con una copia fiel.",
      modeLabel: "Modo de conversión:",
      optHybrid: "ZIP combinado + imágenes",
      optSingle: "Un solo archivo HTML (Base64)",
      optPlain: "Solo texto",
      desktop: "Abrir la página en vista de escritorio",
      filesLabel: "Elegir archivos:",
      fileButton: "Elegir archivos",
      fileChosen: "{n} archivo(s) seleccionado(s)",
      go: "Convertir y descargar",
      stProcessing: "Procesando el archivo {i} de {n}…",
      stCompressing: "Comprimiendo el archivo {i}…",
      stDone: "Conversión terminada de {n} archivo(s) ✓",
      stError: "Error en el archivo {name}: {msg}",
      stBadMht: "El archivo MHT no es válido",
      stNoHtml: "No se encontró código HTML en el archivo",
      themeToDark: "Cambiar al modo oscuro",
      themeToLight: "Cambiar al modo claro",
      themeToAuto: "Volver al modo del dispositivo",
      langLabel: "Idioma de la página",
      back: "← Volver a los proyectos",
      star: "Si quieres apoyarnos, dale una estrella en GitHub ↗",
      dlLatest: "Descargar la última versión",
      versionsSummary: "Versiones anteriores ({n})",
      versionsNote: "Cada versión es un solo archivo HTML que funciona por su cuenta. La más reciente primero.",
      versionItem: "Versión {n}"
    },
    it: {
      title: "Convertitore da MHT a HTML — AFT",
      h1: "Conversione MHT (Ultra Fix)",
      hint: "Pulsanti che funzionano, senza blocchi e con una copia fedele.",
      modeLabel: "Modalità di conversione:",
      optHybrid: "ZIP combinato + cartella immagini",
      optSingle: "Un solo file HTML (Base64)",
      optPlain: "Solo testo",
      desktop: "Apri la pagina in visualizzazione desktop",
      filesLabel: "Scegli i file:",
      fileButton: "Scegli i file",
      fileChosen: "{n} file selezionati",
      go: "Converti e scarica",
      stProcessing: "Elaborazione del file {i} di {n}…",
      stCompressing: "Compressione del file {i}…",
      stDone: "Conversione completata di {n} file ✓",
      stError: "Errore nel file {name}: {msg}",
      stBadMht: "File MHT non valido",
      stNoHtml: "Nessun codice HTML trovato nel file",
      themeToDark: "Passa al tema scuro",
      themeToLight: "Passa al tema chiaro",
      themeToAuto: "Torna alla modalità del dispositivo",
      langLabel: "Lingua della pagina",
      back: "← Torna ai progetti",
      star: "Se vuoi sostenerci, metti una stella su GitHub ↗",
      dlLatest: "Scarica l'ultima versione",
      versionsSummary: "Versioni precedenti ({n})",
      versionsNote: "Ogni versione è un unico file HTML che funziona da solo. La più recente per prima.",
      versionItem: "Versione {n}"
    },
    ru: {
      title: "Конвертер MHT в HTML — AFT",
      h1: "Конвертация MHT (Ultra Fix)",
      hint: "Кнопки работают, без зависаний, копирование точное.",
      modeLabel: "Способ конвертации:",
      optHybrid: "Общий ZIP + папка изображений",
      optSingle: "Один файл HTML (Base64)",
      optPlain: "Только текст",
      desktop: "Открыть страницу в режиме компьютера",
      filesLabel: "Выберите файлы:",
      fileButton: "Выбрать файлы",
      fileChosen: "Выбрано файлов: {n}",
      go: "Конвертировать и скачать",
      stProcessing: "Обработка файла {i} из {n}…",
      stCompressing: "Сжатие файла {i}…",
      stDone: "Конвертация {n} файлов завершена ✓",
      stError: "Ошибка в файле {name}: {msg}",
      stBadMht: "Файл MHT недействителен",
      stNoHtml: "В файле не найден код HTML",
      themeToDark: "Переключить на тёмную тему",
      themeToLight: "Переключить на светлую тему",
      themeToAuto: "Вернуться к режиму устройства",
      langLabel: "Язык страницы",
      back: "← Назад к проектам",
      star: "Хотите поддержать нас — поставьте звезду на GitHub ↗",
      dlLatest: "Скачать последнюю версию",
      versionsSummary: "Предыдущие версии ({n})",
      versionsNote: "Каждая версия — отдельный файл HTML, который работает сам по себе. Сначала новые.",
      versionItem: "Версия {n}"
    },
    zh: {
      title: "MHT 转 HTML 转换器 — AFT",
      h1: "MHT 转换（Ultra Fix）",
      hint: "按钮可靠，不卡顿，复制准确。",
      modeLabel: "转换方式：",
      optHybrid: "合并 ZIP + 图片文件夹",
      optSingle: "单个 HTML 文件（Base64）",
      optPlain: "仅文本",
      desktop: "以电脑模式打开页面",
      filesLabel: "选择文件：",
      fileButton: "选择文件",
      fileChosen: "已选择 {n} 个文件",
      go: "转换并下载",
      stProcessing: "正在处理第 {i} 个文件，共 {n} 个…",
      stCompressing: "正在压缩第 {i} 个文件…",
      stDone: "已完成 {n} 个文件的转换 ✓",
      stError: "文件 {name} 出错：{msg}",
      stBadMht: "MHT 文件无效",
      stNoHtml: "文件中未找到 HTML 代码",
      themeToDark: "切换到深色模式",
      themeToLight: "切换到浅色模式",
      themeToAuto: "恢复跟随设备",
      langLabel: "页面语言",
      back: "← 返回项目",
      star: "想支持我们，就在 GitHub 上点个星 ↗",
      dlLatest: "下载最新版本",
      versionsSummary: "早期版本（{n}）",
      versionsNote: "每个版本都是一个可独立使用的 HTML 文件。最新的在最前。",
      versionItem: "版本 {n}"
    },
    ja: {
      title: "MHT から HTML への変換ツール — AFT",
      h1: "MHT 変換（Ultra Fix）",
      hint: "ボタンは確実に動き、固まらず、コピーも正確です。",
      modeLabel: "変換方法：",
      optHybrid: "まとめた ZIP + 画像フォルダー",
      optSingle: "HTML ファイル 1 つ（Base64）",
      optPlain: "テキストのみ",
      desktop: "パソコン表示でページを開く",
      filesLabel: "ファイルを選択：",
      fileButton: "ファイルを選択",
      fileChosen: "{n} 個のファイルを選択しました",
      go: "変換してダウンロード",
      stProcessing: "{n} 個中 {i} 個目のファイルを処理しています…",
      stCompressing: "{i} 個目のファイルを圧縮しています…",
      stDone: "{n} 個のファイルの変換が終わりました ✓",
      stError: "ファイル {name} でエラー：{msg}",
      stBadMht: "MHT ファイルが正しくありません",
      stNoHtml: "ファイル内に HTML コードが見つかりません",
      themeToDark: "ダークモードに切り替える",
      themeToLight: "ライトモードに切り替える",
      themeToAuto: "デバイスの設定に戻す",
      langLabel: "ページの言語",
      back: "← プロジェクトに戻る",
      star: "応援してくれるなら GitHub でスターをください ↗",
      dlLatest: "最新版をダウンロード",
      versionsSummary: "以前のバージョン（{n}）",
      versionsNote: "各バージョンは単体で動く 1 つの HTML ファイルです。新しい順。",
      versionItem: "バージョン {n}"
    }
  };

  /* The site's theme control asks for its labels by the site's key names. */
  Object.keys(PACKS).forEach(function (l) {
    PACKS[l].theme_to_light = PACKS[l].themeToLight;
    PACKS[l].theme_to_dark = PACKS[l].themeToDark;
    PACKS[l].theme_to_auto = PACKS[l].themeToAuto;
  });

  var SUPPORTED = ["ar", "en", "fr", "es", "it", "ru", "zh", "ja"];
  var LABELS = { ar: "العربية", en: "English", fr: "Français", es: "Español", it: "Italiano", ru: "Русский", zh: "简体中文", ja: "日本語" };

  /* The tool's own code reports status in Arabic prose. These patterns catch
     that text and render it in the current language instead. */
  var RX = [
    [/^جاري معالجة الملف (\d+) من (\d+)…$/, "stProcessing"],
    [/^جاري ضغط الملفات (\d+)…$/, "stCompressing"],
    [/^تم الانتهاء من تحويل (\d+) ملفات بنجاح ✓$/, "stDone"],
    [/^ملف MHT غير صالح$/, "stBadMht"],
    [/^لم يتم العثور على كود HTML$/, "stNoHtml"],
    [/^خطأ في الملف ([\s\S]*?): ([\s\S]*)$/, "stError"]
  ];

  function lang() {
    var l = document.documentElement.lang;
    return PACKS[l] ? l : "ar";
  }

  function fmt(s, vars) {
    if (!vars) return s;
    return s.replace(/\{(\w+)\}/g, function (m, k) { return vars[k] != null ? vars[k] : m; });
  }

  function t(key, vars) {
    var p = PACKS[lang()] || PACKS.ar;
    var s = p[key] != null ? p[key] : (PACKS.ar[key] != null ? PACKS.ar[key] : key);
    return fmt(s, vars);
  }

  function tStatus(msg) {
    if (lang() === "ar") return msg;
    for (var i = 0; i < RX.length; i++) {
      var m = String(msg).match(RX[i][0]);
      if (m) {
        if (RX[i][1] === "stError") return t("stError", { name: m[1], msg: tStatus(m[2]) });
        if (RX[i][1] === "stDone") return t("stDone", { n: m[1] });
        if (RX[i][1] === "stCompressing") return t("stCompressing", { i: m[1] });
        return t("stProcessing", { i: m[1], n: m[2] });
      }
    }
    return msg;
  }

  /* Labels that live on an attribute rather than in the text: the theme
     control's tooltip and aria-label name the next click. */
  function translateAttrs() {
    var p = PACKS[lang()] || PACKS.ar;
    [["data-i18n-title", "title"], ["data-i18n-aria-label", "aria-label"]].forEach(function (pair) {
      document.querySelectorAll("[" + pair[0] + "]").forEach(function (el) {
        var v = p[el.getAttribute(pair[0])];
        if (typeof v === "string") el.setAttribute(pair[1], v);
      });
    });
  }
  window.aftTranslateAttrs = translateAttrs;

  function apply(root) {
    root = root || document;
    root.querySelectorAll("[data-i18n]").forEach(function (el) {
      var k = el.getAttribute("data-i18n");
      var v = t(k, el.dataset);
      if (el.tagName === "OPTION" || el.tagName === "SUMMARY") el.textContent = v;
      else el.textContent = v;
    });
    if (PACKS[lang()] && PACKS[lang()].title) document.title = t("title");
    document.documentElement.dir = lang() === "ar" ? "rtl" : "ltr";
    translateAttrs();
  }

  /* Keys whose Arabic value is also a literal string inside the tool file.
     The layer builds its source-string map from these, so a translation only
     has to exist here once. */
  var TOOL_KEYS = ["h1", "hint", "modeLabel", "optHybrid", "optSingle", "optPlain", "desktop", "filesLabel", "go"];

  /* Older wording that still sits inside the tool files. The layer maps these
     to the same key, so a string we shorten here keeps translating without
     editing the file it came from. */
  var SOURCE_ALIASES = {
    desktop: ["فتح الصفحة بوضع الكمبيوتر (Desktop View)"],
    optHybrid: ["ZIP مدمج (HTML + CSS + JS + مجلد للصور)"],
    optSingle: ["ملف HTML واحد فقط (كل شيء Base64)"]
  };

  window.AFT_TOOL = { PACKS: PACKS, SUPPORTED: SUPPORTED, LABELS: LABELS, TOOL_KEYS: TOOL_KEYS, SOURCE_ALIASES: SOURCE_ALIASES, lang: lang, t: t, tStatus: tStatus, apply: apply };
})();
