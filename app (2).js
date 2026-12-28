/* Qraft — a quiet QR studio. Everything runs in the browser. */
(function () {
  'use strict';

  var DOT_SHAPES = [
    { id: 'rounded', label: 'Rounded', rx: 1.6 },
    { id: 'extra-rounded', label: 'Soft', rx: 3.2 },
    { id: 'dots', label: 'Dots', rx: 3.6 },
    { id: 'classy', label: 'Leaf', rx: 'classy' },
    { id: 'classy-rounded', label: 'Petal', rx: 'petal' },
    { id: 'square', label: 'Square', rx: 0 }
  ];

  var CORNER_SHAPES = [
    { id: 'square', label: 'Square', square: 'square', dot: 'square', outer: 0, inner: 0 },
    { id: 'extra-rounded', label: 'Soft', square: 'extra-rounded', dot: 'square', outer: 6, inner: 1 },
    { id: 'dot', label: 'Round', square: 'dot', dot: 'dot', outer: 10, inner: 4 }
  ];

  var PALETTES = [
    { name: 'Ink', fg: '#0b1220', fg2: '#0b1220', bg: '#ffffff' },
    { name: 'Blue', fg: '#0a84ff', fg2: '#0a84ff', bg: '#ffffff' },
    { name: 'Indigo', fg: '#4f46e5', fg2: '#4f46e5', bg: '#ffffff' },
    { name: 'Teal', fg: '#0f766e', fg2: '#0f766e', bg: '#f7fbfb' },
    { name: 'Slate', fg: '#334155', fg2: '#334155', bg: '#f1f5f9' },
    { name: 'Violet sky', fg: '#6366f1', fg2: '#0284c7', bg: '#ffffff' },
    { name: 'Ocean', fg: '#0369a1', fg2: '#0f766e', bg: '#ffffff' },
    { name: 'Deep', fg: '#1e293b', fg2: '#4f46e5', bg: '#eef2f8' },
    { name: 'Mist', fg: '#5b6b8c', fg2: '#5b6b8c', bg: '#f8fafc' }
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

  function prettyPayload(d) {
    if (!d) return 'Nothing to encode yet.';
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
      data: currentData,
      margin: Math.round(size * 0.055),
      qrOptions: { errorCorrectionLevel: 'Q' },
      dotsOptions: dots,
      backgroundOptions: { color: state.bg },
      cornersSquareOptions: { type: corner.square, color: state.fg },
      cornersDotOptions: { type: corner.dot, color: state.fg }
    };
  }

  var currentData = '';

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
    payloadEl.textContent = data ? prettyPayload(data) : 'Example code. Type above to make it yours.';
    paint();

    var ratio = Math.min(contrast(state.fg, state.bg), contrast(state.fg2, state.bg));
    var note = 'High contrast, wide quiet zone. Scans on any phone.';
    var warn = false;
    if (ratio < 3) {
      note = 'This pair is low contrast and may not scan. Try a darker front or a lighter back.';
      warn = true;
    } else if (ratio < 4.5) {
      note = 'Good contrast. A darker front scans faster in dim light.';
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
      b.setAttribute('aria-label', item.label);
      b.title = item.label;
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
    b.setAttribute('aria-label', p.name);
    b.title = p.name;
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
    var name = 'qraft-' + state.type;
    inst.download({ name: name, extension: ext });
  }
  $('#dlPng').addEventListener('click', function () { download('png'); });
  $('#dlSvg').addEventListener('click', function () { download('svg'); });

  render();
})();
