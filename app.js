/* Qraft — a quiet QR studio. MIT licensed, see LICENSE. */
(function () {
  'use strict';

  var CAPACITY = 1663; /* bytes in byte mode at error-correction level Q (QR v40) */

  var I18N = {
    en: {
      title: 'Qraft — a quiet QR studio',
      desc: 'Make clean, scannable QR codes for links, Wi-Fi, text and more. Choose shapes and colors that stay readable.',
      tagline: 'A quiet QR studio',
      h1: 'QR codes that look like they belong.',
      sub: 'Pick a link, a Wi-Fi network, or any text. Choose a shape and a color. It stays readable.',
      inside: "What's inside",
      'tab.link': 'Link', 'tab.wifi': 'Wi-Fi', 'tab.text': 'Text',
      'tab.email': 'Email', 'tab.phone': 'Phone', 'tab.sms': 'SMS',
      'f.url': 'Web address', 'f.ssid': 'Network name', 'f.pass': 'Password',
      'f.sec': 'Security', 'f.hidden': 'Hidden network', 'f.text': 'Text',
      'f.to': 'To', 'f.subject': 'Subject', 'f.message': 'Message', 'f.phone': 'Phone number',
      'sec.wpa': 'WPA / WPA2 / WPA3', 'sec.wep': 'WEP', 'sec.open': 'Open network',
      'ph.url': 'https://example.com', 'ph.ssid': 'Home Wi-Fi', 'ph.pass': 'Password',
      'ph.text': 'Anything you want to hand over.', 'ph.to': 'name@example.com',
      'ph.subject': 'Hello', 'ph.message': 'Optional message', 'ph.phone': '+20 100 000 0000',
      dots: 'Dots', corners: 'Corners', color: 'Color',
      presets: 'Presets', custom: 'Custom', customHint: 'Fine-tune each colour yourself.',
      footMeta: 'Made with care · v1.3',
      'preset.classic': 'Classic', 'preset.soft': 'Soft', 'preset.bold': 'Bold', 'preset.night': 'Night',
      front: 'Front', blend: 'Blend', back: 'Back',
      grad: 'Direction', 'grad.linear': 'Linear', 'grad.radial': 'Radial',
      'grad.show': 'Direction options shown: linear or radial.',
      'logo.badtype': "That file isn't an image. Use PNG, JPG, WebP or SVG.",
      'logo.big': 'That image is over 5 MB. Use a smaller file.',
      'logo.broken': "That image couldn't be loaded. Try another file.",
      'dl.png': 'Download PNG', 'dl.svg': 'SVG',
      noteGood: 'High contrast, wide quiet zone. Scans on any phone.',
      noteOk: 'Good contrast. A darker front scans faster in dim light.',
      noteLow: 'This pair is low contrast and may not scan. Try a darker front or a lighter back.',
      'err.contrast': 'Too little contrast to scan. Pick a darker front colour or a lighter background.',
      'warn.inverted': "Some scanners can't read light-on-dark codes. Test it before you print.",
      'warn.email': "That doesn't look like an email address yet.",
      example: 'Example code. Type above to make it yours.',
      'err.tooLong': "That's too long for one QR code. Shorten it.",
      'err.empty': 'Nothing to preview yet.',
      'err.export': "This code didn't render fully, so the download is paused. Try another shape.",
      'warn.diamondLogo': "Some scanners won't read a diamond code with a logo. Test it before you print.",
      footer: 'Codes are made in your browser. Nothing is uploaded.',
      footerLink: 'Source on GitHub',
      langOther: 'العربية',
      langAnnounce: 'Switched to English.',
      wifiPassLabel: 'Wi-Fi password',
      qrAlt: 'QR code',
      count: 'characters',
      showPass: 'Show password', hidePass: 'Hide password',
      'shape.rounded': 'Rounded', 'shape.soft': 'Soft', 'shape.dots': 'Dots',
      'shape.leaf': 'Leaf', 'shape.petal': 'Petal', 'shape.square': 'Square', 'shape.round': 'Round',
      'shape.ring': 'Ring', 'shape.ringdot': 'Ring dot', 'shape.squaredot': 'Square dot',
      'shape.diamond': 'Diamond', 'shape.star': 'Star', 'shape.blob': 'Blob',
      'shape.picky': 'Some scanners are picky with this dot shape. Test it before you print.',
      'corner.picky': 'Some scanners are picky with this corner. Test it before you print.',
      logo: 'Logo', 'logo.pick': 'Upload an image', 'logo.clear': 'Remove',
      'logo.hint': 'It sits in the centre on a white plate, and error correction goes to H.',
      'pal.ink': 'Ink', 'pal.blue': 'Blue', 'pal.indigo': 'Indigo', 'pal.teal': 'Teal',
      'pal.slate': 'Slate', 'pal.violet': 'Violet sky', 'pal.ocean': 'Ocean',
      'pal.deep': 'Deep', 'pal.mist': 'Mist'
    },
    ar: {
      title: 'Qraft — استوديو QR هادي',
      desc: 'اعمل أكواد QR نضيفة ومقروءة للينكات والواي فاي والنصوص. اختار الشكل واللون والكود يفضل يتقرأ.',
      tagline: 'استوديو QR هادي',
      h1: 'أكواد QR شكلها يليق.',
      sub: 'اختار لينك، شبكة واي فاي، أو أي نص. واختار الشكل واللون. والكود يفضل مقروء.',
      inside: 'الكود فيه إيه',
      'tab.link': 'لينك', 'tab.wifi': 'واي فاي', 'tab.text': 'نص',
      'tab.email': 'إيميل', 'tab.phone': 'تليفون', 'tab.sms': 'رسالة',
      'f.url': 'اللينك', 'f.ssid': 'اسم الشبكة', 'f.pass': 'الباسورد',
      'f.sec': 'نوع الحماية', 'f.hidden': 'شبكة مخفية', 'f.text': 'النص',
      'f.to': 'إلى', 'f.subject': 'الموضوع', 'f.message': 'الرسالة', 'f.phone': 'رقم التليفون',
      'sec.wpa': 'WPA / WPA2 / WPA3', 'sec.wep': 'WEP', 'sec.open': 'شبكة مفتوحة',
      'ph.url': 'https://example.com', 'ph.ssid': 'واي فاي البيت', 'ph.pass': 'الباسورد',
      'ph.text': 'أي حاجة عايز تسلمها.', 'ph.to': 'name@example.com',
      'ph.subject': 'أهلاً', 'ph.message': 'رسالة اختيارية', 'ph.phone': '+20 100 000 0000',
      dots: 'النقط', corners: 'الأركان', color: 'اللون',
      presets: 'تصميمات جاهزة', custom: 'مخصص', customHint: 'اضبط كل لون بنفسك.',
      footMeta: 'مصنوع بعناية · v1.3',
      'preset.classic': 'كلاسيك', 'preset.soft': 'ناعم', 'preset.bold': 'عريض', 'preset.night': 'ليلي',
      front: 'الأمامي', blend: 'التدرج', back: 'الخلفي',
      grad: 'الاتجاه', 'grad.linear': 'خطي', 'grad.radial': 'دائري',
      'grad.show': 'ظهر اختيار اتجاه التدرج: خطي أو دائري.',
      'logo.badtype': 'الملف ده مش صورة. استخدم PNG أو JPG أو WebP أو SVG.',
      'logo.big': 'الصورة أكبر من 5 ميجا. استخدم ملف أصغر.',
      'logo.broken': 'الصورة مش بتتحمل. جرّب ملف تاني.',
      'dl.png': 'نزّل PNG', 'dl.svg': 'SVG',
      noteGood: 'تباين عالي ومساحة قراءة واسعة. بيتقرأ على أي موبايل.',
      noteOk: 'تباين كويس. لون أمامي أغمق بيتقرأ أسرع في الإضاءة الهادية.',
      noteLow: 'التباين ضعيف وممكن الكود ميتقراش. جرب لون أمامي أغمق أو خلفية أفتح.',
      'err.contrast': 'التباين قليل أوي والكود ممكن ميتقراش. اختار لون أمامي أغمق أو خلفية أفتح.',
      'warn.inverted': 'بعض قارئات الباركود مش بتقرا الكود المعكوس (فاتح على غامق). جرّبه قبل ما تطبعه.',
      'warn.email': 'ده لسه مش شكله إيميل صح.',
      example: 'كود مثال. اكتب فوق عشان يبقى بتاعك.',
      'err.tooLong': 'النص طويل أوي للكود الواحد. قصّره شوية.',
      'err.empty': 'مفيش حاجة تتعرض لسه.',
      'err.export': 'الكود مش اترسم كامل، فالتحميل اتوقف. جرّب شكل تاني.',
      'warn.diamondLogo': 'بعض القارئات مش هتقرا كود «معيّن» مع لوجو. جرّبه قبل ما تطبعه.',
      footer: 'الأكواد بتتعمل في المتصفح. مفيش حاجة بتترفع.',
      footerLink: 'الكود على GitHub',
      langOther: 'English',
      langAnnounce: 'تم التبديل إلى العربية.',
      wifiPassLabel: 'كلمة سر الواي فاي',
      qrAlt: 'كود QR',
      count: 'حرف',
      showPass: 'إظهار الباسورد', hidePass: 'إخفاء الباسورد',
      'shape.rounded': 'مستدير', 'shape.soft': 'ناعم', 'shape.dots': 'نقط',
      'shape.leaf': 'ورقة', 'shape.petal': 'بتلة', 'shape.square': 'مربع', 'shape.round': 'دائري',
      'shape.ring': 'حلقة', 'shape.ringdot': 'حلقة ونقطة', 'shape.squaredot': 'مربع ونقطة',
      'shape.diamond': 'معيّن', 'shape.star': 'نجمة', 'shape.blob': 'بقعة',
      'shape.picky': 'بعض القارئات بتتلخبط في شكل النقط ده. جرّبه قبل ما تطبعه.',
      'corner.picky': 'بعض القارئات بتتلخبط في الشكل ده. جرّبه قبل ما تطبعه.',
      logo: 'لوجو', 'logo.pick': 'ارفع صورة', 'logo.clear': 'شيل',
      'logo.hint': 'بتقعد في النص على بلاطة بيضا، ومستوى تصحيح الأخطاء بيترفع لـH.',
      'pal.ink': 'حبر', 'pal.blue': 'أزرق', 'pal.indigo': 'نيلي', 'pal.teal': 'أخضر بحري',
      'pal.slate': 'رمادي', 'pal.violet': 'سماء بنفسجي', 'pal.ocean': 'محيط',
      'pal.deep': 'غامق', 'pal.mist': 'ضباب'
    }
  };

  var lang = 'en';
  function t(key) {
    var d = I18N[lang];
    return (d && d[key]) || I18N.en[key] || key;
  }

  var DOT_SHAPES = [
    { id: 'rounded', key: 'shape.rounded', rx: 1.6 },
    { id: 'extra-rounded', key: 'shape.soft', rx: 3.2 },
    { id: 'classy', key: 'shape.leaf', rx: 'classy' },
    { id: 'classy-rounded', key: 'shape.petal', rx: 'petal' },
    { id: 'square', key: 'shape.square', rx: 0 },
    { id: 'diamond', key: 'shape.diamond', custom: 'diamond' },
    { id: 'star', key: 'shape.star', custom: 'star', picky: true },
    { id: 'blob', key: 'shape.blob', custom: 'blob' }
  ];

  var CORNER_SHAPES = [
    { id: 'square', key: 'shape.square', square: 'square', dot: 'square', outer: 0, inner: 0 },
    { id: 'extra-rounded', key: 'shape.soft', square: 'extra-rounded', dot: 'square', outer: 6, inner: 1 },
    { id: 'dot', key: 'shape.round', square: 'dot', dot: 'dot', outer: 10, inner: 4 },
    { id: 'ring', key: 'shape.ring', square: 'extra-rounded', dot: 'square', outer: 6, inner: 0 },
    { id: 'ringdot', key: 'shape.ringdot', square: 'extra-rounded', dot: 'dot', outer: 6, inner: 4 },
    { id: 'squaredot', key: 'shape.squaredot', square: 'square', dot: 'dot', outer: 0, inner: 4 }
  ];

  var PALETTES = [
    { key: 'ink', fg: '#0b1220', fg2: '#0b1220', bg: '#ffffff' },
    { key: 'blue', fg: '#0a84ff', fg2: '#0a84ff', bg: '#ffffff' },
    { key: 'indigo', fg: '#4f46e5', fg2: '#4f46e5', bg: '#ffffff' },
    { key: 'teal', fg: '#0f766e', fg2: '#0f766e', bg: '#f7fbfb' },
    { key: 'slate', fg: '#334155', fg2: '#334155', bg: '#f1f5f9' },
    { key: 'violet', fg: '#6366f1', fg2: '#0284c7', bg: '#ffffff' },
    { key: 'ocean', fg: '#0369a1', fg2: '#0f766e', bg: '#ffffff' },
    { key: 'deep', fg: '#1e293b', fg2: '#4f46e5', bg: '#eef2f8' },
    { key: 'mist', fg: '#5b6b8c', fg2: '#5b6b8c', bg: '#f8fafc' }
  ];

  var state = {
    type: 'link',
    dots: 'rounded',
    corners: 'extra-rounded',
    fg: '#0b1220',
    fg2: '#0b1220',
    bg: '#ffffff',
    grad: 'linear',
    logo: null
  };

  var $ = function (sel) { return document.querySelector(sel); };
  var qrHost = $('#qr');
  var payloadEl = $('#payload');
  var noteEl = $('#note');
  var countEl = $('#count');
  var stageMsg = $('#stageMsg');
  var stageEl = document.querySelector('.stage');
  var glowEl = document.querySelector('.glow');
  var dlPng = $('#dlPng');
  var dlSvg = $('#dlSvg');
  var a11y = $('#a11yStatus');

  /* ---------- data ---------- */

  function esc(v) {
    return String(v).replace(/([\\;,:"])/g, '\\$1');
  }

  function field(id) {
    var el = document.getElementById(id);
    return el ? el.value.trim() : '';
  }

  function normalizeUrl(v) {
    if (!v) return '';
    if (/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(v)) return v;
    return 'https://' + v;
  }

  function buildData() {
    var d = '';
    if (state.type === 'link') {
      d = normalizeUrl(field('linkUrl'));
    } else if (state.type === 'wifi') {
      var ssid = field('wifiSsid');
      var pass = document.getElementById('wifiPass').value;
      var sec = document.getElementById('wifiSec').value;
      var hidden = document.getElementById('wifiHidden').checked;
      if (!ssid) return '';
      d = 'WIFI:T:' + sec + ';S:' + esc(ssid) + ';';
      if (sec !== 'nopass') d += 'P:' + esc(pass) + ';';
      if (hidden) d += 'H:true;';
      d += ';';
    } else if (state.type === 'text') {
      d = document.getElementById('textBody').value.trim();
    } else if (state.type === 'email') {
      var to = field('mailTo');
      if (!to) return '';
      var q = [];
      var sub = field('mailSubject');
      var body = document.getElementById('mailBody').value.trim();
      if (sub) q.push('subject=' + encodeURIComponent(sub));
      if (body) q.push('body=' + encodeURIComponent(body));
      d = 'mailto:' + to + (q.length ? '?' + q.join('&') : '');
    } else if (state.type === 'phone') {
      var p = field('phoneNumber').replace(/[^\d+]/g, '');
      if (!p) return '';
      d = 'tel:' + p;
    } else if (state.type === 'sms') {
      var n = field('smsNumber').replace(/[^\d+]/g, '');
      if (!n) return '';
      var msg = document.getElementById('smsBody').value.trim();
      if (!msg) {
        d = 'SMSTO:' + n;
      } else if (/[;:\\]/.test(msg)) {
        /* separators inside the text: use the sms: URI so nothing needs escaping */
        d = 'sms:' + n + '?body=' + encodeURIComponent(msg);
      } else {
        d = 'SMSTO:' + n + ':' + msg;
      }
    }
    return d;
  }

  /* The encoder writes each character's low byte, so hand it UTF-8 bytes as a
     Latin-1 string. Phones then read Arabic, Chinese or emoji correctly. */
  function toByteString(s) {
    if (!/[^\x00-\x7F]/.test(s)) return s;
    var bytes = new TextEncoder().encode(s);
    var out = '';
    for (var i = 0; i < bytes.length; i++) out += String.fromCharCode(bytes[i]);
    return out;
  }

  function byteLength(s) {
    return new TextEncoder().encode(s).length;
  }

  function prettyPayload(d) {
    if (!d) return '';
    if (d.indexOf('WIFI:') === 0) {
      return d.replace(/P:((?:\\.|[^;])*)/, function (m, p) {
        return 'P:' + (p ? '•'.repeat(Math.min(p.length, 12)) : '');
      });
    }
    return d;
  }

  /* ---------- contrast ---------- */

  function lum(hex) {
    var c = hex.replace('#', '');
    if (c.length === 3) c = c[0] + c[0] + c[1] + c[1] + c[2] + c[2];
    var rgb = [0, 2, 4].map(function (i) {
      var v = parseInt(c.substr(i, 2), 16) / 255;
      return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2];
  }

  function contrast(a, b) {
    var l1 = lum(a), l2 = lum(b);
    return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
  }

  /* ---------- rendering ---------- */

  var currentData = '';

  function options(size) {
    var solid = state.fg.toLowerCase() === state.fg2.toLowerCase();
    var corner = CORNER_SHAPES.filter(function (c) { return c.id === state.corners; })[0];
    var custom = CUSTOM_DOTS[state.dots];
    var dots = custom ? { type: 'square', color: 'rgba(0,0,0,0)' } : { type: state.dots, color: state.fg };
    if (!solid && !custom) {
      dots.gradient = {
        type: state.grad === 'radial' ? 'radial' : 'linear',
        rotation: state.grad === 'radial' ? 0 : Math.PI / 4,
        colorStops: [{ offset: 0, color: state.fg }, { offset: 1, color: state.fg2 }]
      };
    }
    var opts = {
      width: size,
      height: size,
      type: 'canvas',
      data: toByteString(currentData),
      margin: Math.round(size * 0.055),
      qrOptions: { errorCorrectionLevel: state.logo ? 'H' : 'Q' },
      dotsOptions: dots,
      backgroundOptions: { color: state.bg },
      cornersSquareOptions: { type: corner.square, color: state.fg },
      cornersDotOptions: { type: corner.dot, color: state.fg }
    };
    if (state.logo) {
      opts.image = state.logo;
      opts.imageOptions = { hideBackgroundDots: true, imageSize: 0.36, margin: 2, crossOrigin: 'anonymous' };
    }
    return opts;
  }

  function dpr() {
    var d = window.devicePixelRatio || 1;
    return Math.max(1, Math.min(3, d));
  }

  function paint(size) {
    try {
      qrHost.innerHTML = '';
      var px = size || Math.round(320 * dpr());
      var inst = new QRCodeStyling(options(px));
      inst.append(qrHost);
      if (CUSTOM_DOTS[state.dots]) addOverlay(inst, px);
      return inst;
    } catch (e) {
      qrHost.innerHTML = '';
      return null;
    }
  }

  function setError(on, message) {
    if (on) {
      stageMsg.textContent = message || t('err.empty');
      reveal(stageMsg, true);
      dlPng.disabled = true;
      dlSvg.disabled = true;
    } else {
      reveal(stageMsg, false);
      dlPng.disabled = false;
      dlSvg.disabled = false;
    }
  }

  var timer = null;
  var lastQrIn = 0;
  var lastSig = '';
  var lastGlowKey = '';

  /* smooth show/hide for conditional rows: grid rows + opacity, no layout thrash */
  function rvWrap(el) {
    if (el.dataset.rv) return el;
    var inner = document.createElement('div');
    while (el.firstChild) inner.appendChild(el.firstChild);
    el.appendChild(inner);
    el.classList.add('rv');
    el.dataset.rv = '1';
    return el;
  }

  function reveal(el, on) {
    if (!el) return;
    rvWrap(el);
    clearTimeout(el._rt);
    if (on) {
      if (!el.hidden && el.classList.contains('is-open')) return;
      el.hidden = false;
      el.inert = false;
      requestAnimationFrame(function () { el.classList.add('is-open'); });
    } else {
      if (el.hidden) return;
      el.inert = true;
      el.classList.remove('is-open');
      el._rt = setTimeout(function () { el.hidden = true; }, 260);
    }
  }

  function render() {
    var data = buildData();
    var bytes = data ? byteLength(data) : 0;
    var cap = state.logo ? 1273 : CAPACITY;
    var tooLong = bytes > cap;

    currentData = data || 'https://github.com/faresdief/qraft';
    payloadEl.textContent = data ? prettyPayload(data) : t('example');
    countEl.textContent = (bytes || 0) + ' / ' + cap + ' ' + t('count');
    countEl.className = 'count' + (bytes > cap ? ' over' : (bytes >= cap * 0.8 ? ' warn80' : ''));

    if (tooLong) {
      qrHost.innerHTML = '';
      setError(true, t('err.tooLong'));
      noteEl.textContent = t('err.tooLong');
      noteEl.className = 'note warn';
      updateQrLabel(data);
      return;
    }

    var inst = paint();
    if (!inst) {
      setError(true, t('err.tooLong'));
      noteEl.textContent = t('err.tooLong');
      noteEl.className = 'note warn';
      updateQrLabel(data);
      return;
    }
    setError(false);

    if (stageEl) stageEl.style.setProperty('--qr-bg', state.bg);
    if (glowEl) {
      var gkey = state.fg + '|' + (state.fg2 || state.fg);
      if (gkey !== lastGlowKey) {
        lastGlowKey = gkey;
        var galt = glowEl.classList.contains('alt');
        var layer = galt ? '1' : '2';
        glowEl.style.setProperty('--ga' + layer, state.fg);
        glowEl.style.setProperty('--gb' + layer, state.fg2 || state.fg);
        glowEl.classList.toggle('alt');
      }
    }

    var sig = [state.dots, state.corners, state.fg, state.fg2, state.bg, state.grad, state.logo ? '1' : '0'].join('|');
    if (sig !== lastSig) {
      lastSig = sig;
      var nowMs = Date.now();
      if (nowMs - lastQrIn > 160) {
        lastQrIn = nowMs;
        requestAnimationFrame(function () {
          qrHost.classList.remove('qrIn');
          void qrHost.offsetWidth;
          qrHost.classList.add('qrIn');
          clearTimeout(qrHost._pt);
          qrHost._pt = setTimeout(function () { qrHost.classList.remove('qrIn'); }, 260);
        });
      }
    }

    var ratio = Math.min(contrast(state.fg, state.bg), contrast(state.fg2, state.bg));
    var inverted = lum(state.fg) > lum(state.bg);
    var note = t('noteGood');
    var warn = false;
    if (inverted) {
      note = t('warn.inverted');
      warn = true;
    } else if (ratio < 3) {
      note = t('noteLow');
      warn = true;
    } else if (ratio < 4.5) {
      note = t('noteOk');
    }
    var unscannable = !inverted && ratio < 3;
    if (unscannable) { note = t('err.contrast'); warn = true; }
    if (diamondLogo()) { note = t('warn.diamondLogo'); warn = true; }
    noteEl.textContent = note;
    noteEl.className = warn ? 'note warn' : 'note';

    var solidNow = state.fg.toLowerCase() === state.fg2.toLowerCase();
    var blendInput = $('#fg2');
    if (blendInput) {
      blendInput.setAttribute('aria-disabled', String(solidNow));
      blendInput.parentNode.classList.toggle('isSolid', solidNow);
    }
    if (gradBlock) {
      var showGrad = state.fg.toLowerCase() !== state.fg2.toLowerCase();
      if (showGrad && gradBlock.hidden) announce(t('grad.show'));
      reveal(gradBlock, showGrad);
    }

    var ch = document.getElementById('cornerHint');
    if (ch) {
      var customDots = CUSTOM_DOTS[state.dots];
      var picky = state.corners === 'squaredot' || customDots;
      if (picky) ch.textContent = customDots ? t('shape.picky') : t('corner.picky');
      reveal(ch, picky);
    }

    checkEmail();
    updateQrLabel(data);
  }

  function updateQrLabel(data) {
    var label = t('qrAlt') + ' · ' + t('tab.' + state.type);
    if (data) label += ': ' + data.slice(0, 60);
    qrHost.setAttribute('aria-label', label);
  }

  function checkEmail() {
    var hint = $('#mailHint');
    if (!hint) return;
    var v = field('mailTo');
    var bad = state.type === 'email' && v.length > 0 && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
    if (bad) hint.textContent = t('warn.email');
    reveal(hint, bad);
  }

  function schedule() {
    clearTimeout(timer);
    timer = setTimeout(render, 110);
  }

  /* ---------- roving keyboard ---------- */

  function setRoving(list, active) {
    list.forEach(function (el) {
      el.setAttribute('tabindex', el === active ? '0' : '-1');
    });
  }

  function rovingKey(container, getItems, onActivate) {
    container.addEventListener('keydown', function (e) {
      var list = getItems();
      var i = list.indexOf(document.activeElement);
      if (i < 0) return;
      var rtl = document.documentElement.dir === 'rtl';
      var next = null;
      if (e.key === 'ArrowRight') next = rtl ? i - 1 : i + 1;
      else if (e.key === 'ArrowLeft') next = rtl ? i + 1 : i - 1;
      else if (e.key === 'ArrowDown') next = i + 1;
      else if (e.key === 'ArrowUp') next = i - 1;
      else if (e.key === 'Home') next = 0;
      else if (e.key === 'End') next = list.length - 1;
      else return;
      e.preventDefault();
      if (next < 0) next = list.length - 1;
      if (next > list.length - 1) next = 0;
      var el = list[next];
      el.focus();
      if (onActivate) onActivate(el);
    });
  }

  /* ---------- controls ---------- */

  /* ---------- custom dot shapes (drawn by hand, library builds the matrix) ---------- */

  var CUSTOM_DOTS = { diamond: true, star: true, blob: true };

  function modulePath(kind, x, y, s) {
    var h = s / 2, cx = x + h, cy = y + h, i, a, rr, pts = [];
    var p = function (v) { return (x + s * v).toFixed(2); };
    var q = function (v) { return (y + s * v).toFixed(2); };
    if (kind === 'diamond') {
      var r = s * 0.10;
      return 'M' + cx.toFixed(2) + ' ' + y.toFixed(2) +
        'L' + (x + s - r).toFixed(2) + ' ' + (y + r * 1.6).toFixed(2) +
        'Q' + (x + s).toFixed(2) + ' ' + cy.toFixed(2) + ' ' + (x + s - r).toFixed(2) + ' ' + (y + s - r * 1.6).toFixed(2) +
        'L' + cx.toFixed(2) + ' ' + (y + s).toFixed(2) +
        'L' + (x + r).toFixed(2) + ' ' + (y + s - r * 1.6).toFixed(2) +
        'Q' + x.toFixed(2) + ' ' + cy.toFixed(2) + ' ' + (x + r).toFixed(2) + ' ' + (y + r * 1.6).toFixed(2) + 'Z';
    }
    if (kind === 'star') {
      for (i = 0; i < 10; i++) {
        a = -Math.PI / 2 + i * Math.PI / 5;
        rr = i % 2 ? h * 0.62 : h;
        pts.push((cx + Math.cos(a) * rr).toFixed(2) + ' ' + (cy + Math.sin(a) * rr).toFixed(2));
      }
      return 'M' + pts.join('L') + 'Z';
    }
    var k = s * 1.15, o = (k - s) / 2;
    x = x - o; y = y - o; s = k;
    p = function (v) { return (x + s * v).toFixed(2); };
    q = function (v) { return (y + s * v).toFixed(2); };
    return 'M' + p(0.5) + ' ' + q(0.03) +
      'C' + p(0.86) + ' ' + q(0.02) + ' ' + p(0.98) + ' ' + q(0.26) + ' ' + p(0.92) + ' ' + q(0.5) +
      'C' + p(0.98) + ' ' + q(0.74) + ' ' + p(0.80) + ' ' + q(0.98) + ' ' + p(0.5) + ' ' + q(0.95) +
      'C' + p(0.20) + ' ' + q(0.98) + ' ' + p(0.02) + ' ' + q(0.74) + ' ' + p(0.08) + ' ' + q(0.5) +
      'C' + p(0.02) + ' ' + q(0.26) + ' ' + p(0.16) + ' ' + q(0.02) + ' ' + p(0.5) + ' ' + q(0.03) + 'Z';
  }

  function isFinder(r, c, n) {
    return (r < 7 && c < 7) || (r < 7 && c >= n - 7) || (r >= n - 7 && c < 7);
  }

  function moduleGeom(size, n) {
    var margin = Math.round(size * 0.055);
    return { margin: margin, cell: (size - margin * 2) / n };
  }

  function fillFor(ctx, size) {
    if (state.fg.toLowerCase() === state.fg2.toLowerCase()) return state.fg;
    var g;
    if (state.grad === 'radial') {
      g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size * 0.52);
    } else {
      g = ctx.createLinearGradient(0, 0, size, size);
    }
    g.addColorStop(0, state.fg);
    g.addColorStop(1, state.fg2);
    return g;
  }

  function diamondLogo() {
    return state.dots === 'diamond' && !!state.logo;
  }

  function logoBox(size) {
    if (!state.logo) return null;
    var side = size * 0.36 + 4;
    var start = (size - side) / 2;
    return { x0: start, y0: start, x1: start + side, y1: start + side };
  }

  function underLogo(box, x, y) {
    return !!box && x > box.x0 && x < box.x1 && y > box.y0 && y < box.y1;
  }

  function paintModules(ctx, qr, size) {
    if (!qr) return false;
    var n = qr.getModuleCount(), geo = moduleGeom(size, n), box = logoBox(size);
    ctx.fillStyle = fillFor(ctx, size);
    for (var r = 0; r < n; r++) {
      for (var c = 0; c < n; c++) {
        if (!qr.isDark(r, c) || isFinder(r, c, n)) continue;
        var x = geo.margin + c * geo.cell, y = geo.margin + r * geo.cell;
        if (underLogo(box, x + geo.cell / 2, y + geo.cell / 2)) continue;
        ctx.fill(new Path2D(modulePath(state.dots, x, y, geo.cell)));
      }
    }
    return true;
  }

  function addOverlay(inst, size) {
    var cv = document.createElement('canvas');
    cv.width = size;
    cv.height = size;
    cv.className = 'qrOverlay';
    cv.setAttribute('aria-hidden', 'true');
    qrHost.appendChild(cv);
    overlayTries(inst, cv, size, 0);
  }

  function overlayTries(inst, cv, size, tries) {
    var qr = inst && inst._qr;
    if (qr) {
      var ctx = cv.getContext('2d');
      ctx.clearRect(0, 0, size, size);
      paintModules(ctx, qr, size);
      return;
    }
    if ((tries || 0) > 20) return;
    setTimeout(function () { overlayTries(inst, cv, size, (tries || 0) + 1); }, 60);
  }

  function composite(inst, size) {
    var base = inst && inst._domCanvas;
    var out = document.createElement('canvas');
    out.width = size;
    out.height = size;
    var ctx = out.getContext('2d');
    ctx.fillStyle = state.bg;
    ctx.fillRect(0, 0, size, size);
    if (base) ctx.drawImage(base, 0, 0, size, size);
    if (CUSTOM_DOTS[state.dots]) paintModules(ctx, inst && inst._qr, size);
    return out;
  }

  function inkRatio(canvas) {
    var w = canvas.width, h = canvas.height;
    var d = canvas.getContext('2d').getImageData(0, 0, w, h).data;
    var bg = lum(state.bg), ink = 0, total = 0;
    for (var i = 0; i < d.length; i += 4 * 5) {
      total++;
      var l = (d[i] * 0.299 + d[i + 1] * 0.587 + d[i + 2] * 0.114) / 255;
      if (Math.abs(l - bg) > 0.25) ink++;
    }
    return total ? ink / total : 0;
  }

  function svgModuleMarkup(inst, size) {
    var qr = inst && inst._qr;
    if (!qr) return null;
    var n = qr.getModuleCount(), geo = moduleGeom(size, n), box = logoBox(size), d = '', r, c;
    for (r = 0; r < n; r++) {
      for (c = 0; c < n; c++) {
        if (!qr.isDark(r, c) || isFinder(r, c, n)) continue;
        var x = geo.margin + c * geo.cell, y = geo.margin + r * geo.cell;
        if (underLogo(box, x + geo.cell / 2, y + geo.cell / 2)) continue;
        d += modulePath(state.dots, x, y, geo.cell);
      }
    }
    var solid = state.fg.toLowerCase() === state.fg2.toLowerCase();
    var defs = '';
    if (!solid) {
      defs = state.grad === 'radial'
        ? '<radialGradient id="qraftGrad"><stop offset="0" stop-color="' + state.fg + '"/><stop offset="1" stop-color="' + state.fg2 + '"/></radialGradient>'
        : '<linearGradient id="qraftGrad" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + state.fg + '"/><stop offset="1" stop-color="' + state.fg2 + '"/></linearGradient>';
    }
    return { defs: defs, path: '<path fill="' + (solid ? state.fg : 'url(#qraftGrad)') + '" d="' + d + '"/>' };
  }

  function saveUrl(url, name) {
    var a = document.createElement('a');
    a.href = url;
    a.download = name;
    document.body.appendChild(a);
    a.click();
    setTimeout(function () { a.remove(); }, 1500);
  }

  function miniDots(shape) {
    var cells = [[2, 2], [9, 2], [16, 2], [2, 9], [9, 9], [16, 9], [2, 16], [9, 16], [16, 16]];
    if (shape.custom) {
      return cells.map(function (c) {
        return '<path class="mini" d="' + modulePath(shape.custom, c[0], c[1], 6) + '"/>';
      }).join('');
    }
    var rx = shape.rx;
    return cells.map(function (c, i) {
      var r = rx === 'classy' ? (i % 3 === 0 ? 3.2 : 0) : rx === 'petal' ? (i % 2 ? 0 : 2.8) : rx * 0.8;
      return '<rect class="mini" x="' + c[0] + '" y="' + c[1] + '" width="6" height="6" rx="' + r + '"/>';
    }).join('');
  }

  function miniCorners(shape) {
    return '<rect class="mini" x="2" y="2" width="20" height="20" rx="' + shape.outer +
      '" fill="none" stroke="currentColor" stroke-width="3.4"/>' +
      '<rect class="mini" x="9" y="9" width="6" height="6" rx="' + shape.inner + '"/>';
  }

  function buildChips(host, items, key, draw) {
    items.forEach(function (item) {
      var b = document.createElement('button');
      var checked = state[key] === item.id;
      b.type = 'button';
      b.className = 'chip';
      b.setAttribute('role', 'radio');
      b.setAttribute('aria-checked', String(checked));
      b.setAttribute('tabindex', checked ? '0' : '-1');
      b.dataset.labelKey = item.key;
      b.dataset.id = item.id;
      b.setAttribute('aria-label', t(item.key));
      b.title = t(item.key);
      b.innerHTML = '<svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true">' + draw(item) + '</svg><span class="chipLabel"></span>';
    b.querySelector('.chipLabel').textContent = t(item.key);
    b.querySelector('.chipLabel').setAttribute('data-i18n', item.key);
      b.addEventListener('click', function () {
        state[key] = item.id;
        var list = Array.prototype.slice.call(host.children);
        list.forEach(function (c) { c.setAttribute('aria-checked', String(c === b)); });
        setRoving(list, b);
        schedule();
      });
      host.appendChild(b);
    });
    rovingKey(host, function () {
      return Array.prototype.slice.call(host.children);
    }, function (el) { el.click(); });
  }

  var PRESETS = [
    { id: 'classic', key: 'preset.classic', dots: 'square', corners: 'square', fg: '#0b1220', fg2: '#0b1220', bg: '#ffffff' },
    { id: 'soft', key: 'preset.soft', dots: 'extra-rounded', corners: 'extra-rounded', fg: '#0b1220', fg2: '#0b1220', bg: '#ffffff' },
    { id: 'bold', key: 'preset.bold', dots: 'square', corners: 'ring', fg: '#0b1220', fg2: '#0b1220', bg: '#ffffff' },
    { id: 'night', key: 'preset.night', dots: 'classy-rounded', corners: 'ring', fg: '#1e293b', fg2: '#4f46e5', bg: '#eef2f8' }
  ];

  var presetHost = $('#presets');

  function presetPreview(p) {
    var dot = null, cor = null, i;
    for (i = 0; i < DOT_SHAPES.length; i++) if (DOT_SHAPES[i].id === p.dots) dot = DOT_SHAPES[i];
    for (i = 0; i < CORNER_SHAPES.length; i++) if (CORNER_SHAPES[i].id === p.corners) cor = CORNER_SHAPES[i];
    var ink = p.fg, parts = [];
    parts.push('<rect x="0" y="0" width="24" height="24" fill="' + p.bg + '"/>');
    if (cor) {
      parts.push('<rect x="1.6" y="1.6" width="8" height="8" rx="' + (cor.outer * 0.42) +
        '" fill="none" stroke="' + ink + '" stroke-width="1.7"/>');
      parts.push('<rect x="4.1" y="4.1" width="3" height="3" rx="' + (cor.inner * 0.45) + '" fill="' + ink + '"/>');
    }
    var cells = [[12.4, 12.4], [17.4, 12.4], [12.4, 17.4]];
    cells.forEach(function (c, k) {
      if (dot && dot.custom) {
        parts.push('<path d="' + modulePath(dot.custom, c[0], c[1], 4.2) + '" fill="' + ink + '"/>');
      } else {
        var r = dot ? (dot.rx === 'classy' ? (k === 0 ? 1.9 : 0) : dot.rx === 'petal' ? (k % 2 ? 0 : 1.7) : dot.rx * 0.45) : 0;
        parts.push('<rect x="' + c[0] + '" y="' + c[1] + '" width="4.2" height="4.2" rx="' + r + '" fill="' + ink + '"/>');
      }
    });
    return '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">' + parts.join('') + '</svg>';
  }

  function markChecked(host, el) {
    Array.prototype.forEach.call(host.children, function (c) {
      c.setAttribute('aria-checked', String(c === el));
      c.setAttribute('tabindex', c === el ? '0' : '-1');
    });
  }

  function applyPreset(p, el) {
    state.dots = p.dots;
    state.corners = p.corners;
    state.fg = p.fg;
    state.fg2 = p.fg2;
    state.bg = p.bg;
    $('#fg').value = p.fg;
    $('#fg2').value = p.fg2;
    $('#bg').value = p.bg;
    markChecked($('#dotShapes'), Array.prototype.filter.call($('#dotShapes').children, function (c) { return c.dataset.id === p.dots; })[0]);
    markChecked($('#cornerShapes'), Array.prototype.filter.call($('#cornerShapes').children, function (c) { return c.dataset.id === p.corners; })[0]);
    Array.prototype.forEach.call(presetHost.children, function (c) {
      c.setAttribute('aria-pressed', String(c === el));
      c.setAttribute('tabindex', c === el ? '0' : '-1');
    });
    clearPalettes();
    schedule();
  }

  if (presetHost) {
    PRESETS.forEach(function (p) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'preset';
      b.dataset.preset = p.id;
      b.dataset.labelKey = p.key;
      b.setAttribute('aria-pressed', 'false');
      b.setAttribute('tabindex', '-1');
      b.innerHTML = '<span class="pv" aria-hidden="true">' + presetPreview(p) + '</span><span data-i18n="' + p.key + '"></span>';
      b.querySelector('[data-i18n]').textContent = t(p.key);
      b.addEventListener('click', function () { applyPreset(p, b); });
      presetHost.appendChild(b);
    });
  }

  buildChips($('#dotShapes'), DOT_SHAPES, 'dots', miniDots);
  buildChips($('#cornerShapes'), CORNER_SHAPES, 'corners', miniCorners);

  var gradHost = $('#gradRow');
  var gradBlock = $('#gradBlock');
  [['linear', 'grad.linear'], ['radial', 'grad.radial']].forEach(function (g) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'chip chipGrad';
    b.dataset.grad = g[0];
    b.dataset.labelKey = g[1];
    b.setAttribute('role', 'radio');
    b.setAttribute('aria-checked', String(state.grad === g[0]));
    b.setAttribute('tabindex', state.grad === g[0] ? '0' : '-1');
    b.innerHTML = '<i aria-hidden="true"></i><span data-i18n="' + g[1] + '"></span>';
    b.querySelector('span').textContent = t(g[1]);
    b.addEventListener('click', function () {
      state.grad = g[0];
      Array.prototype.forEach.call(gradHost.children, function (c) {
        c.setAttribute('aria-checked', String(c === b));
        c.setAttribute('tabindex', c === b ? '0' : '-1');
      });
      schedule();
    });
    gradHost.appendChild(b);
  });

  var palHost = $('#palettes');
  PALETTES.forEach(function (p) {
    var b = document.createElement('button');
    var checked = p.fg === state.fg && p.bg === state.bg && p.fg2 === state.fg2;
    b.type = 'button';
    b.className = 'pal';
    b.setAttribute('role', 'radio');
    b.dataset.labelKey = 'pal.' + p.key;
    b.setAttribute('aria-label', t('pal.' + p.key));
    b.title = t('pal.' + p.key);
    b.setAttribute('aria-checked', String(checked));
    b.setAttribute('tabindex', checked ? '0' : '-1');
    b.style.background = p.fg === p.fg2
      ? p.fg
      : 'linear-gradient(135deg,' + p.fg + ',' + p.fg2 + ')';
    b.addEventListener('click', function () {
      state.fg = p.fg; state.fg2 = p.fg2; state.bg = p.bg;
      $('#fg').value = p.fg; $('#fg2').value = p.fg2; $('#bg').value = p.bg;
      var list = Array.prototype.slice.call(palHost.children);
      list.forEach(function (c) { c.setAttribute('aria-checked', String(c === b)); });
      setRoving(list, b);
      schedule();
    });
    palHost.appendChild(b);
  });
  rovingKey(palHost, function () {
    return Array.prototype.slice.call(palHost.children);
  }, function (el) { el.click(); });

  function clearPalettes() {
    Array.prototype.forEach.call(palHost.children, function (c) {
      c.setAttribute('aria-checked', 'false');
    });
  }

  $('#fg').addEventListener('input', function (e) { state.fg = e.target.value; clearPalettes(); schedule(); });
  $('#fg2').addEventListener('input', function (e) { state.fg2 = e.target.value; clearPalettes(); schedule(); });
  $('#bg').addEventListener('input', function (e) { state.bg = e.target.value; clearPalettes(); schedule(); });

  /* ---------- tabs ---------- */

  var tabList = document.querySelector('.segmented');
  var tabs = Array.prototype.slice.call(document.querySelectorAll('.segmented button'));

  var indicator = document.querySelector('.tabIndicator');

  function moveIndicator() {
    if (!indicator) return;
    var active = null;
    for (var i = 0; i < tabs.length; i++) {
      if (tabs[i].getAttribute('aria-selected') === 'true') { active = tabs[i]; break; }
    }
    if (!active) { indicator.style.opacity = '0'; return; }
    var x = active.offsetLeft;
    var y = active.offsetTop;
    indicator.style.width = active.offsetWidth + 'px';
    indicator.style.height = active.offsetHeight + 'px';
    indicator.style.transform = 'translate(' + x + 'px,' + y + 'px)';
    indicator.style.opacity = '1';
    if (indicator.classList.contains('noanim')) {
      requestAnimationFrame(function () { indicator.classList.remove('noanim'); });
    }
  }

  function selectTab(tab, focus) {
    if (!tab) return;
    state.type = tab.dataset.type;
    tabs.forEach(function (x) {
      var on = x === tab;
      x.setAttribute('aria-selected', String(on));
      x.setAttribute('tabindex', on ? '0' : '-1');
    });
    document.querySelectorAll('.fieldset').forEach(function (fs) {
      fs.classList.toggle('is-active', fs.dataset.type === state.type);
    });
    if (focus) tab.focus();
    requestAnimationFrame(moveIndicator);
    schedule();
  }

  tabs.forEach(function (b) {
    b.addEventListener('click', function () { selectTab(b, false); });
  });
  rovingKey(tabList, function () { return tabs; }, function (el) { selectTab(el, false); });

  /* ---------- fields ---------- */

  document.querySelectorAll('.controls input, .controls textarea, .controls select').forEach(function (el) {
    el.addEventListener('input', schedule);
    el.addEventListener('change', schedule);
  });

  var passInput = $('#wifiPass');
  var passToggle = $('#passToggle');
  function syncPassToggle() {
    var shown = passInput.type === 'text';
    var label = shown ? t('hidePass') : t('showPass');
    passToggle.setAttribute('aria-label', label);
    passToggle.title = label;
    passToggle.setAttribute('aria-pressed', String(shown));
  }
  passToggle.addEventListener('click', function () {
    passInput.type = passInput.type === 'password' ? 'text' : 'password';
    syncPassToggle();
  });

  /* ---------- logo ---------- */

  function plate(img) {
    var S = 512, pad = Math.round(S * 0.05);
    var c = document.createElement('canvas');
    c.width = S;
    c.height = S;
    var x = c.getContext('2d');
    var r = Math.round(S * 0.2);
    x.fillStyle = '#ffffff';
    x.beginPath();
    if (x.roundRect) {
      x.roundRect(0, 0, S, S, r);
    } else {
      x.moveTo(r, 0);
      x.lineTo(S - r, 0);
      x.quadraticCurveTo(S, 0, S, r);
      x.lineTo(S, S - r);
      x.quadraticCurveTo(S, S, S - r, S);
      x.lineTo(r, S);
      x.quadraticCurveTo(0, S, 0, S - r);
      x.lineTo(0, r);
      x.quadraticCurveTo(0, 0, r, 0);
    }
    x.closePath();
    x.fill();
    var box = S - pad * 2;
    var k = Math.min(box / img.width, box / img.height);
    var w = img.width * k, h = img.height * k;
    x.drawImage(img, (S - w) / 2, (S - h) / 2, w, h);
    return c.toDataURL('image/png');
  }

  var logoInput = document.getElementById('logoFile');
  var logoClear = document.getElementById('logoClear');
  var logoMsg = document.getElementById('logoMsg');
  var LOGO_TYPES = ['image/png', 'image/jpeg', 'image/webp', 'image/svg+xml'];
  var LOGO_MAX = 5 * 1024 * 1024;

  function logoMessage(message) {
    if (!logoMsg) return;
    if (message) {
      logoMsg.textContent = message;
      reveal(logoMsg, true);
    } else {
      reveal(logoMsg, false);
    }
  }

  if (logoInput) {
    logoInput.addEventListener('change', function () {
      var f = logoInput.files && logoInput.files[0];
      if (!f) return;
      logoMessage('');
      if (LOGO_TYPES.indexOf(f.type) === -1) {
        logoMessage(t('logo.badtype'));
        logoInput.value = '';
        return;
      }
      if (f.size > LOGO_MAX) {
        logoMessage(t('logo.big'));
        logoInput.value = '';
        return;
      }
      var fr = new FileReader();
      fr.onload = function () {
        var img = new Image();
        img.onload = function () {
          try { state.logo = plate(img); } catch (e) { state.logo = null; }
          if (logoClear) logoClear.hidden = !state.logo;
          logoMessage(state.logo ? '' : t('logo.broken'));
          render();
        };
        img.onerror = function () {
          logoMessage(t('logo.broken'));
          logoInput.value = '';
        };
        img.src = fr.result;
      };
      fr.onerror = function () {
        logoMessage(t('logo.broken'));
        logoInput.value = '';
      };
      fr.readAsDataURL(f);
    });
  }
  if (logoClear) {
    logoClear.addEventListener('click', function () {
      state.logo = null;
      if (logoInput) logoInput.value = '';
      logoClear.hidden = true;
      render();
    });
  }

  /* ---------- downloads ---------- */

  var sizeTimer = null;
  function flashSize(label) {
    var span = dlPng.querySelector('span');
    if (!span) return;
    clearTimeout(sizeTimer);
    if (!dlPng.dataset.label) dlPng.dataset.label = span.textContent;
    span.textContent = label;
    sizeTimer = setTimeout(function () {
      span.textContent = t('dl.png');
      dlPng.dataset.label = '';
    }, 2000);
  }

  function download(ext) {
    if (dlPng.disabled) return;
    var host = document.createElement('div');
    host.style.cssText = 'position:fixed;left:-9999px;top:0';
    document.body.appendChild(host);
    try {
      var inst = new QRCodeStyling(options(2048));
      inst.append(host);
      var finish = function () {
        try {
          var canvas = composite(inst, 2048);
          var ratio = inkRatio(canvas);
          if (ratio < 0.08 || ratio > 0.72) {
            noteEl.textContent = t('err.export');
            noteEl.className = 'note warn';
            announce(t('err.export'));
            return;
          }
          if (ext === 'png') {
            saveUrl(canvas.toDataURL('image/png'), 'qraft-' + state.type + '.png');
            flashSize('2048×2048');
            return;
          }
          var mark = svgModuleMarkup(inst, 2048);
          if (mark && inst._svg) {
            var svg = '';
            try {
              svg = new XMLSerializer().serializeToString(inst._svg);
            } catch (serErr) {
              svg = inst._svg.outerHTML;
            }
            if (!/xmlns="http:\/\/www\.w3\.org\/2000\/svg"/.test(svg)) {
              svg = svg.replace(/<svg([^>]*)>/, '<svg$1 xmlns="http://www.w3.org/2000/svg">');
            }
            svg = svg.replace(/(<svg[^>]*>)/, '$1<defs>' + mark.defs + '</defs>').replace('</svg>', mark.path + '</svg>');
            saveUrl('data:image/svg+xml;charset=utf-8,' + encodeURIComponent('<?xml version="1.0" encoding="UTF-8"?>\n' + svg), 'qraft-' + state.type + '.svg');
          }
        } catch (e2) { /* nothing to save */ }
      };
      if (inst._canvasDrawingPromise && typeof inst._canvasDrawingPromise.then === 'function') {
        inst._canvasDrawingPromise.then(finish, finish);
      } else {
        setTimeout(finish, 400);
      }
    } catch (e) { /* nothing to save */ }
    setTimeout(function () { host.remove(); }, 4000);
  }
  dlPng.addEventListener('click', function () { download('png'); });
  dlSvg.addEventListener('click', function () { download('svg'); });

  /* ---------- language ---------- */

  function announce(message) {
    if (!a11y) return;
    a11y.textContent = '';
    requestAnimationFrame(function () { a11y.textContent = message; });
  }

  function applyLang(next, persist) {
    lang = next === 'ar' ? 'ar' : 'en';
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title = t('title');
    var md = document.querySelector('meta[name="description"]');
    if (md) md.setAttribute('content', t('desc'));

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      el.textContent = t(el.dataset.i18n);
    });
    document.querySelectorAll('[data-i18n-ph]').forEach(function (el) {
      el.setAttribute('placeholder', t(el.dataset.i18nPh));
    });
    document.querySelectorAll('[data-label-key]').forEach(function (el) {
      var label = t(el.dataset.labelKey);
      el.setAttribute('aria-label', label);
      el.title = label;
    });

    $('#langLabel').textContent = t('langOther');
    $('#langBtn').setAttribute('aria-label', lang === 'ar' ? 'Switch to English' : 'التبديل إلى العربية');

    syncPassToggle();
    render();
    var wp = document.getElementById('wifiPass');
    if (wp) wp.setAttribute('aria-label', t('wifiPassLabel'));

    if (persist) {
      try { localStorage.setItem('qraft-lang', lang); } catch (e) {}
      announce(t('langAnnounce'));
    }
    requestAnimationFrame(moveIndicator);
  }

  $('#langBtn').addEventListener('click', function () {
    applyLang(lang === 'ar' ? 'en' : 'ar', true);
  });

  window.addEventListener('resize', function () {
    clearTimeout(moveIndicator._t);
    moveIndicator._t = setTimeout(moveIndicator, 120);
    schedule();
  });
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(function () { requestAnimationFrame(moveIndicator); });
  }

  var saved = null;
  try { saved = localStorage.getItem('qraft-lang'); } catch (e) {}
  var start = saved || ((navigator.language || 'en').toLowerCase().indexOf('ar') === 0 ? 'ar' : 'en');
  applyLang(start, false);
})();
