/* Qraft — a quiet QR studio. Everything runs in the browser. */
(function () {
  'use strict';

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
      'ph.subject': 'Hello', 'ph.message': 'Optional message',
      dots: 'Dots', corners: 'Corners', color: 'Color',
      front: 'Front', blend: 'Blend', back: 'Back',
      'dl.png': 'Download PNG', 'dl.svg': 'SVG',
      noteGood: 'High contrast, wide quiet zone. Scans on any phone.',
      noteOk: 'Good contrast. A darker front scans faster in dim light.',
      noteLow: 'This pair is low contrast and may not scan. Try a darker front or a lighter back.',
      example: 'Example code. Type above to make it yours.',
      footer: 'Codes are made in your browser. Nothing is uploaded.',
      footerLink: 'Source on GitHub',
      langOther: 'العربية',
      'shape.rounded': 'Rounded', 'shape.soft': 'Soft', 'shape.dots': 'Dots',
      'shape.leaf': 'Leaf', 'shape.petal': 'Petal', 'shape.square': 'Square', 'shape.round': 'Round',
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
      'ph.subject': 'أهلاً', 'ph.message': 'رسالة اختيارية',
      dots: 'النقط', corners: 'الأركان', color: 'اللون',
      front: 'الأمامي', blend: 'التدرج', back: 'الخلفي',
      'dl.png': 'نزّل PNG', 'dl.svg': 'SVG',
      noteGood: 'تباين عالي ومساحة قراءة واسعة. بيتقرأ على أي موبايل.',
      noteOk: 'تباين كويس. لون أمامي أغمق بيتقرأ أسرع في الإضاءة الهادية.',
      noteLow: 'التباين ضعيف وممكن الكود ميتقراش. جرب لون أمامي أغمق أو خلفية أفتح.',
      example: 'كود مثال. اكتب فوق عشان يبقى بتاعك.',
      footer: 'الأكواد بتتعمل في المتصفح. مفيش حاجة بتترفع.',
      footerLink: 'الكود على GitHub',
      langOther: 'English',
      'shape.rounded': 'مستدير', 'shape.soft': 'ناعم', 'shape.dots': 'نقط',
      'shape.leaf': 'ورقة', 'shape.petal': 'بتلة', 'shape.square': 'مربع', 'shape.round': 'دائري',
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
    { id: 'dots', key: 'shape.dots', rx: 3.6 },
    { id: 'classy', key: 'shape.leaf', rx: 'classy' },
    { id: 'classy-rounded', key: 'shape.petal', rx: 'petal' },
    { id: 'square', key: 'shape.square', rx: 0 }
  ];

  var CORNER_SHAPES = [
    { id: 'square', key: 'shape.square', square: 'square', dot: 'square', outer: 0, inner: 0 },
    { id: 'extra-rounded', key: 'shape.soft', square: 'extra-rounded', dot: 'square', outer: 6, inner: 1 },
    { id: 'dot', key: 'shape.round', square: 'dot', dot: 'dot', outer: 10, inner: 4 }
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
    bg: '#ffffff'
  };

  var $ = function (sel) { return document.querySelector(sel); };
  var qrHost = $('#qr');
  var payloadEl = $('#payload');
  var noteEl = $('#note');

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
      d = 'SMSTO:' + n + (msg ? ':' + msg : '');
    }
    return d;
  }

  // The encoder writes each character's low byte, so hand it UTF-8 bytes as a
  // Latin-1 string. Phones then read Arabic, Chinese or emoji correctly.
  function toByteString(s) {
    if (!/[^\x00-\x7F]/.test(s)) return s;
    var bytes = new TextEncoder().encode(s);
    var out = '';
    for (var i = 0; i < bytes.length; i++) out += String.fromCharCode(bytes[i]);
    return out;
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
    var dots = { type: state.dots, color: state.fg };
    if (!solid) {
      dots.gradient = {
        type: 'linear',
        rotation: Math.PI / 4,
        colorStops: [{ offset: 0, color: state.fg }, { offset: 1, color: state.fg2 }]
      };
    }
    return {
      width: size,
      height: size,
      type: 'canvas',
      data: toByteString(currentData),
      margin: Math.round(size * 0.055),
      qrOptions: { errorCorrectionLevel: 'Q' },
      dotsOptions: dots,
      backgroundOptions: { color: state.bg },
      cornersSquareOptions: { type: corner.square, color: state.fg },
      cornersDotOptions: { type: corner.dot, color: state.fg }
    };
  }

  function paint() {
    qrHost.innerHTML = '';
    var inst = new QRCodeStyling(options(320));
    inst.append(qrHost);
  }
  paint();

  var timer = null;
  function render() {
    var data = buildData();
    currentData = data || 'https://github.com/faresdief/qraft';
    payloadEl.textContent = data ? prettyPayload(data) : t('example');
    paint();

    var ratio = Math.min(contrast(state.fg, state.bg), contrast(state.fg2, state.bg));
    var note = t('noteGood');
    var warn = false;
    if (ratio < 3) {
      note = t('noteLow');
      warn = true;
    } else if (ratio < 4.5) {
      note = t('noteOk');
    }
    noteEl.textContent = note;
    noteEl.className = warn ? 'note warn' : 'note';
  }

  function schedule() {
    clearTimeout(timer);
    timer = setTimeout(render, 110);
  }

  /* ---------- controls ---------- */

  function miniDots(shape) {
    var cells = [[3, 3], [13.5, 3], [3, 13.5], [13.5, 13.5]];
    var rx = shape.rx;
    return cells.map(function (c, i) {
      var r = rx === 'classy' ? (i % 3 === 0 ? 4 : 0) : rx === 'petal' ? (i % 2 ? 0 : 3.6) : rx;
      return '<rect class="mini" x="' + c[0] + '" y="' + c[1] + '" width="7.5" height="7.5" rx="' + r + '"/>';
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
      b.type = 'button';
      b.className = 'chip';
      b.setAttribute('role', 'radio');
      b.setAttribute('aria-checked', String(state[key] === item.id));
      b.dataset.labelKey = item.key;
      b.setAttribute('aria-label', t(item.key));
      b.title = t(item.key);
      b.innerHTML = '<svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">' + draw(item) + '</svg>';
      b.addEventListener('click', function () {
        state[key] = item.id;
        Array.prototype.forEach.call(host.children, function (c) {
          c.setAttribute('aria-checked', String(c === b));
        });
        schedule();
      });
      host.appendChild(b);
    });
  }

  buildChips($('#dotShapes'), DOT_SHAPES, 'dots', miniDots);
  buildChips($('#cornerShapes'), CORNER_SHAPES, 'corners', miniCorners);

  var palHost = $('#palettes');
  PALETTES.forEach(function (p) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'pal';
    b.setAttribute('role', 'radio');
    b.dataset.labelKey = 'pal.' + p.key;
    b.setAttribute('aria-label', t('pal.' + p.key));
    b.title = t('pal.' + p.key);
    b.setAttribute('aria-checked', String(p.fg === state.fg && p.bg === state.bg && p.fg2 === state.fg2));
    b.style.background = p.fg === p.fg2
      ? p.fg
      : 'linear-gradient(135deg,' + p.fg + ',' + p.fg2 + ')';
    b.addEventListener('click', function () {
      state.fg = p.fg; state.fg2 = p.fg2; state.bg = p.bg;
      $('#fg').value = p.fg; $('#fg2').value = p.fg2; $('#bg').value = p.bg;
      Array.prototype.forEach.call(palHost.children, function (c) {
        c.setAttribute('aria-checked', String(c === b));
      });
      schedule();
    });
    palHost.appendChild(b);
  });

  function clearPalettes() {
    Array.prototype.forEach.call(palHost.children, function (c) {
      c.setAttribute('aria-checked', 'false');
    });
  }

  $('#fg').addEventListener('input', function (e) { state.fg = e.target.value; clearPalettes(); schedule(); });
  $('#fg2').addEventListener('input', function (e) { state.fg2 = e.target.value; clearPalettes(); schedule(); });
  $('#bg').addEventListener('input', function (e) { state.bg = e.target.value; clearPalettes(); schedule(); });

  document.querySelectorAll('.segmented button').forEach(function (b) {
    b.addEventListener('click', function () {
      state.type = b.dataset.type;
      document.querySelectorAll('.segmented button').forEach(function (x) {
        x.setAttribute('aria-selected', String(x === b));
      });
      document.querySelectorAll('.fieldset').forEach(function (fs) {
        fs.classList.toggle('is-active', fs.dataset.type === state.type);
      });
      schedule();
    });
  });

  document.querySelectorAll('.controls input, .controls textarea, .controls select').forEach(function (el) {
    el.addEventListener('input', schedule);
    el.addEventListener('change', schedule);
  });

  function download(ext) {
    var inst = new QRCodeStyling(options(1024));
    inst.download({ name: 'qraft-' + state.type, extension: ext });
  }
  $('#dlPng').addEventListener('click', function () { download('png'); });
  $('#dlSvg').addEventListener('click', function () { download('svg'); });

  /* ---------- language ---------- */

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

    if (persist) {
      try { localStorage.setItem('qraft-lang', lang); } catch (e) {}
    }
    render();
  }

  $('#langBtn').addEventListener('click', function () {
    applyLang(lang === 'ar' ? 'en' : 'ar', true);
  });

  var saved = null;
  try { saved = localStorage.getItem('qraft-lang'); } catch (e) {}
  var start = saved || ((navigator.language || 'en').toLowerCase().indexOf('ar') === 0 ? 'ar' : 'en');
  applyLang(start, false);
})();
