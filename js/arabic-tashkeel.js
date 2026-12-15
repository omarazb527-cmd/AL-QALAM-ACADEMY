/* js/arabic-tashkeel.js — AL QALAM ACADEMY */
(function (global) {
  'use strict';

  var MARKS_RE = /[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED]/;
  var MARKS_GLOBAL_RE = /[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED]/g;
  var ARABIC_LETTER_RE = /[\u0621-\u064A\u066E-\u066F\u0671-\u06D3\u06FA-\u06FC]/;
  var TATWEEL = '\u0640';

  function escHtml(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function stripAll(text) {
    return String(text || '').replace(MARKS_GLOBAL_RE, '');
  }

  function isArabicWordToken(token) {
    return ARABIC_LETTER_RE.test(token);
  }

  function parseWord(rawToken) {
    var token = String(rawToken || '');
    var chars = Array.from(token);
    var firstAr = -1;
    var lastAr = -1;

    for (var i = 0; i < chars.length; i++) {
      if (ARABIC_LETTER_RE.test(chars[i]) || chars[i] === TATWEEL) {
        if (firstAr === -1) firstAr = i;
        lastAr = i;
      }
    }

    if (firstAr === -1) {
      return { raw: token, isWord: false, lead: token, trail: '', clusters: [], letterCount: 0 };
    }

    var endCore = lastAr + 1;
    while (endCore < chars.length && MARKS_RE.test(chars[endCore])) {
      endCore++;
    }

    var lead = chars.slice(0, firstAr).join('');
    var coreChars = chars.slice(firstAr, endCore);
    var trail = chars.slice(endCore).join('');

    var clusters = [];
    for (var j = 0; j < coreChars.length; j++) {
      var ch = coreChars[j];
      if (MARKS_RE.test(ch)) {
        if (clusters.length > 0) {
          clusters[clusters.length - 1].marks += ch;
        } else {
          lead += ch;
        }
      } else {
        clusters.push({
          base: ch,
          marks: '',
          isLetter: ARABIC_LETTER_RE.test(ch) && ch !== TATWEEL,
          isTatweel: ch === TATWEEL,
          pos: 'other'
        });
      }
    }

    var letterIdx = [];
    for (var k = 0; k < clusters.length; k++) {
      if (clusters[k].isLetter) letterIdx.push(k);
    }

    var L = letterIdx.length;
    for (var m = 0; m < L; m++) {
      var c = clusters[letterIdx[m]];
      if (L === 1 || m === 0) c.pos = 'start';
      else if (m === L - 1) c.pos = 'end';
      else c.pos = 'middle';
    }

    if (L >= 3) {
      var penult = clusters[letterIdx[L - 2]];
      var last = clusters[letterIdx[L - 1]];
      if (last.base === '\u0627' && last.marks === '' && /\u064B/.test(penult.marks)) {
        penult.pos = 'end';
      }
    }

    return {
      raw: token,
      isWord: L > 0,
      lead: lead,
      trail: trail,
      clusters: clusters,
      letterCount: L
    };
  }

  function formatWord(parsed, policy) {
    if (!parsed || !parsed.isWord) return parsed ? parsed.raw : '';
    var p = policy || { start: true, middle: true, end: true };
    var out = parsed.lead;
    for (var i = 0; i < parsed.clusters.length; i++) {
      var c = parsed.clusters[i];
      var keep = true;
      if (c.pos === 'start') keep = p.start !== false;
      else if (c.pos === 'middle') keep = p.middle !== false;
      else if (c.pos === 'end') keep = p.end !== false;
      else keep = p.middle !== false;
      out += c.base + (keep ? c.marks : '');
    }
    return out + parsed.trail;
  }

  function classifyMarkColor(marks) {
    if (!marks) return '';
    if (/\u0651/.test(marks)) return '#7c3aed';
    if (/[\u064B\u064C\u064D]/.test(marks)) return '#b45309';
    if (/\u064E/.test(marks)) return '#dc2626';
    if (/\u064F/.test(marks)) return '#2563eb';
    if (/\u0650/.test(marks)) return '#059669';
    if (/\u0652/.test(marks)) return '#475569';
    return '#9E7C3B';
  }

  function renderWordHtml(parsed, policy, colorize) {
    if (!parsed || !parsed.isWord) return escHtml(parsed ? parsed.raw : '');
    if (!colorize) {
      return escHtml(formatWord(parsed, policy));
    }
    var p = policy || { start: true, middle: true, end: true };
    var body = '';
    for (var i = 0; i < parsed.clusters.length; i++) {
      var c = parsed.clusters[i];
      var keep = true;
      if (c.pos === 'start') keep = p.start !== false;
      else if (c.pos === 'middle') keep = p.middle !== false;
      else if (c.pos === 'end') keep = p.end !== false;
      else keep = p.middle !== false;

      var marks = keep ? c.marks : '';
      var col = marks ? classifyMarkColor(marks) : '';
      if (col) {
        body += '<span style="color:' + col + '">' + escHtml(c.base + marks) + '</span>';
      } else {
        body += escHtml(c.base + marks);
      }
    }
    return escHtml(parsed.lead) + body + escHtml(parsed.trail);
  }

  function parseText(text) {
    var parts = String(text || '').split(/(\s+)/);
    var tokens = [];
    var wordIndex = 0;
    for (var i = 0; i < parts.length; i++) {
      var part = parts[i];
      if (!part) continue;
      if (/^\s+$/.test(part)) {
        tokens.push({ type: 'space', text: part });
      } else {
        var pw = parseWord(part);
        if (pw.isWord) {
          tokens.push({ type: 'word', index: wordIndex++, parsed: pw });
        } else {
          tokens.push({ type: 'other', text: part });
        }
      }
    }
    return tokens;
  }

  function applyPolicies(text, globalPolicy, wordOverrides) {
    var tokens = parseText(text);
    var overrides = wordOverrides || {};
    var out = '';
    for (var i = 0; i < tokens.length; i++) {
      var tk = tokens[i];
      if (tk.type === 'word') {
        var pol = overrides[tk.index] || globalPolicy;
        out += formatWord(tk.parsed, pol);
      } else {
        out += tk.text;
      }
    }
    return out;
  }

  function renderInteractiveHtml(text, globalPolicy, wordOverrides, selectedWordIdx, colorize) {
    var tokens = parseText(text);
    var overrides = wordOverrides || {};
    var html = '';
    for (var i = 0; i < tokens.length; i++) {
      var tk = tokens[i];
      if (tk.type === 'space') {
        html += tk.text === '\n' ? '<br>' : escHtml(tk.text).replace(/\n/g, '<br>');
      } else if (tk.type === 'other') {
        html += escHtml(tk.text);
      } else {
        var pol = overrides[tk.index] || globalPolicy;
        var hasCustom = !!overrides[tk.index];
        var isSel = Number(selectedWordIdx) === tk.index;
        var cls = 'qb-w' + (isSel ? ' is-sel' : '') + (hasCustom ? ' is-custom' : '');
        html += '<span class="' + cls + '" data-wi="' + tk.index + '" tabindex="0" role="button">' +
          renderWordHtml(tk.parsed, pol, !!colorize) + '</span>';
      }
    }
    return html;
  }

  function decomposeWord(rawWord) {
    var pw = parseWord(rawWord);
    var res = [];
    for (var i = 0; i < pw.clusters.length; i++) {
      var c = pw.clusters[i];
      if (c.isLetter) {
        res.push({ base: c.base, marks: c.marks, text: c.base + c.marks, pos: c.pos });
      }
    }
    return res;
  }

  global.QalamTashkeel = {
    MARKS_RE: MARKS_RE,
    MARKS_GLOBAL_RE: MARKS_GLOBAL_RE,
    ARABIC_LETTER_RE: ARABIC_LETTER_RE,
    stripAll: stripAll,
    isArabicWordToken: isArabicWordToken,
    parseWord: parseWord,
    formatWord: formatWord,
    parseText: parseText,
    applyPolicies: applyPolicies,
    renderInteractiveHtml: renderInteractiveHtml,
    decomposeWord: decomposeWord
  };
})(window);
