/* popup.js - J.S.T.S.Q */

'use strict';

let allSlides = [];
let currentFilter = 'all';

const main = document.getElementById('main');
const stat = document.getElementById('stat');
const filters = document.getElementById('filters');
const footer = document.getElementById('footer');
const footerTxt = document.getElementById('footer-txt');

/* -- helpers -- */
function safeTabSend(tabId, msg) {
  try {
    if (!tabId || typeof chrome === 'undefined' || !chrome.tabs?.sendMessage) return;
    chrome.tabs.sendMessage(tabId, msg, () => { void chrome.runtime?.lastError; });
  } catch { }
}

function sendRuntimeMsg(payload) {
  return new Promise((resolve) => {
    try {
      if (typeof chrome === 'undefined' || !chrome.runtime?.sendMessage) {
        resolve({ success: false, error: 'Extension runtime unavailable' });
        return;
      }
      chrome.runtime.sendMessage(payload, (res) => {
        if (chrome.runtime?.lastError) {
          resolve({ success: false, error: chrome.runtime.lastError.message });
          return;
        }
        resolve(res);
      });
    } catch (err) {
      resolve({ success: false, error: err?.message || 'Runtime messaging error' });
    }
  });
}

function esc(s) {
  return String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
    .replace(/`/g, '&#96;');
}

function isOpenEndedItem(s) {
  return Boolean(s && (s.isOpen || s.isOpenQuestion || s.slideType === 'free-text' || s.slideType === 'open-ended'));
}

function stripeClass(type) {
  if (type === 'free-text' || type === 'open-ended') return 'stripe-open';
  if (type === 'quiz-choice' || type === 'checkbox') return 'stripe-quiz';
  if (type === 'multiple-choice') return 'stripe-mc';
  if (type === 'heading' || type === 'list') return 'stripe-info';
  return '';
}

function tagClass(type) {
  if (type === 'free-text' || type === 'open-ended') return 'tag-open';
  if (type === 'quiz-choice' || type === 'checkbox') return 'tag-quiz';
  if (type === 'multiple-choice') return 'tag-mc';
  if (type === 'heading' || type === 'list') return 'tag-info';
  return '';
}

function tagLabel(type) {
  const MAP =
  {
    'quiz-choice': 'QUIZ',
    'checkbox': 'CHECKBOX',
    'multiple-choice': 'POLL',
    'heading': 'HEADING',
    'free-text': 'OPEN QUESTION',
    'list': 'LIST',
    'word-cloud': 'WORD CLOUD',
    'open-ended': 'OPEN',
    'paragraph': 'SLIDE',
    'instructions': 'INTRO',
    'leaderboard': 'BOARD'
  };
  return MAP[type] ?? (type ?? 'SLIDE').toUpperCase();
}

/* -- states -- */
function showLoading() { main.innerHTML = '<div class="state"><div class="loader"></div><p>Scanning page\u2026</p></div>'; }

function showError(msg) {
  main.innerHTML = '<div class="state"><div class="state-symbol">!</div><h2>Nothing found</h2><p>' + msg + '</p><button class="btn-scan" id="btn-retry">Try again</button></div>';
  document.getElementById('btn-retry')?.addEventListener('click', doScan);
}

function showEmpty() { main.innerHTML = '<div class="state"><div class="state-symbol">\u2014</div><h2>No slides here</h2><p>Try a different filter.</p></div>'; }

/* -- render -- */
function render(slides) {
  if (!slides.length) {
    showEmpty();
    return;
  }

  const frag = document.createDocumentFragment();
  slides.forEach
    (
      (s, i) => {
        const div = document.createElement('div');
        div.className = 'card' + (!s.isInfo ? ' open' : '');

        /* body content */
        let body = '';
        if (s.isInfo) body = '<div class="info-text">' + esc(s.content) + '</div>';
        else if (s.isOpen || s.slideType === 'free-text') {
          body = '<div class="open-q-wrap" style="padding:6px 0;"><div style="display:flex;align-items:center;gap:5px;font-size:10px;font-family:monospace;color:#D97742;text-transform:uppercase;letter-spacing:0.5px;margin-bottom:6px;"><svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg><span>Short Answer / Open Question</span></div><div class="open-answer-box" style="padding:9px 12px;background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.12);border-radius:6px;font-size:12px;color:#3ECF8E;font-weight:600;">' + (s.answerText ? esc(s.answerText) : 'Short answer text field detected on page') + '</div></div>';
        }
        else {
          let meta = '';
          if (s.countdown) meta += '<span class="meta-pill timer">' + s.countdown + 's</span>';
          if (s.scoring) meta += '<span class="meta-pill score">' + s.scoring.replace(/_/g, ' ') + '</span>';
          if (meta) body += '<div class="meta-row">' + meta + '</div>';

          s.choices.forEach
            (
              (c, idx) => {
                const letter = String.fromCharCode(65 + idx);
                body += '<div class="choice"><span class="choice-num">' + letter + '</span><span class="choice-text">' + esc(c) + '</span></div>';
              }
            );
        }

        const stripe = stripeClass(s.slideType);
        const tag = tagClass(s.slideType);
        const label = tagLabel(s.slideType);
        const q = esc(s.question || s.title || '');

        div.innerHTML =
          '<div class="card-top">' +
          '<div class="card-stripe ' + stripe + '"></div>' +
          '<div class="card-middle">' +
          '<div class="card-tag ' + tag + '">' + label + '</div>' +
          '<div class="card-q">' + q + '</div>' +
          '</div>' +
          '<i class="card-chevron">&#9660;</i>' +
          '</div>' +
          '<div class="card-body">' + body + '</div>';

        div.querySelector('.card-top').addEventListener('click', () => div.classList.toggle('open'));
        frag.appendChild(div);
      }
    );

  main.innerHTML = '';
  main.appendChild(frag);
}

function applyFilter(f) {
  currentFilter = f;
  const out = f === 'all' ? allSlides :
    f === 'quiz' ? allSlides.filter(s => !isOpenEndedItem(s) && (s.slideType === 'quiz-choice' || s.slideType === 'checkbox' || s.isMultiSelect)) :
      f === 'open' ? allSlides.filter(s => isOpenEndedItem(s)) :
        f === 'mc' ? allSlides.filter(s => s.slideType === 'multiple-choice') :
          f === 'info' ? allSlides.filter(s => s.isInfo) :
            allSlides;
  render(out);
}

/* -- EdX / Open edX blocklist -- */
function isBlockedEdxUrl(url) {
  try {
    const host = new URL(String(url || '')).hostname.toLowerCase();
    return /(?:^|\.)(?:edx\.org|openedx\.org|epam\.com)$/.test(host) || host.includes('openedx');
  } catch {
    return false;
  }
}

/* -- page extraction (runs in page context) -- */
function extractFromPage() {
  function getSlideDeck() {
    const scripts = Array.from(document.querySelectorAll('script'));
    for (const sc of scripts) {
      const txt = sc.textContent || '';
      if (!txt.includes('slideDeck')) continue;
      /* collect self.__next_f.push([1,"..."]) chunks */
      const re = /self\.__next_f\.push\(\[1,"([\s\S]*?)"\]\)/g;
      let m, combined = '';
      while ((m = re.exec(txt)) !== null) {
        try { combined += JSON.parse('"' + m[1] + '"'); }
        catch (e) { combined += m[1]; }
      }
      const start = combined.indexOf('{"slideDeck":');
      if (start === -1) continue;
      /* balanced brace walk */
      let d = 0, str = false, esc = false, end = -1;
      for (let i = start; i < combined.length; i++) {
        const c = combined[i];
        if (esc) {
          esc = false;
          continue;
        }
        if (c === '\\') {
          esc = true;
          continue;
        }
        if (c === '"') {
          str = !str;
          continue;
        }
        if (!str) {
          if (c === '{') d++;
          else if (c === '}' && --d === 0) {
            end = i + 1;
            break;
          }
        }
      }
      if (end === -1) continue;
      try { return JSON.parse(combined.slice(start, end)); }
      catch (e) { }
    }
    return null;
  }

  const raw = getSlideDeck();
  if (!raw) {
    // Universal Live Page Extraction for popup (Kahoot, Quizizz, Google Forms, Canvas, generic)
    const isGForms = window.location.hostname.includes('docs.google.com') && window.location.pathname.includes('/forms');
    const hasGFormsDom = document.querySelector('[data-item-id], .freebirdFormeditorViewFormEditor, .freebirdFormviewerViewFormCard, .geS5n, .Qr7Oae, .c2YQe');
    if (isGForms || hasGFormsDom) {
      const gQuestions = [];
      const seen = new Set();
      function getVal(node) {
        if (!node) return '';
        if (node.value !== undefined && typeof node.value === 'string' && node.value.trim()) return node.value.trim();
        return (node.innerText || node.textContent || '').trim();
      }

      // Respondent mode
      const viewItems = Array.from(document.querySelectorAll('[role="listitem"], .geS5n, .Qr7Oae'))
        .filter(el => !el.closest('header, nav, [class*="companion"], [class*="gemini"], [role="banner"]'));
      for (const item of viewItems) {
        const titleEl = item.querySelector('[role="heading"], .M7eMe');
        const qText = getVal(titleEl).replace(/\s*\*\s*$/, '').replace(/\s*\(\s*\d+\s*(?:балл[а-я]*|points?|pts?)\s*\)\s*$/i, '').trim();
        if (!qText || seen.has(qText.toLowerCase())) continue;
        const isCheckbox = !!item.querySelector('[role="checkbox"], input[type="checkbox"]');
        const choices = Array.from(item.querySelectorAll('[role="radio"], [role="checkbox"], label'))
          .map(l => (l.getAttribute('data-value') || getVal(l.querySelector('.M7eMe, span') || l)).replace(/\r?\n/g, ' ').trim())
          .filter(t => t && !t.toLowerCase().includes('добавить вариант') && !t.toLowerCase().includes('add option') && !t.toLowerCase().includes('добавить "другое"'));
        const deduped = Array.from(new Set(choices));
        if (deduped.length >= 2) {
          seen.add(qText.toLowerCase());
          gQuestions.push({ slideType: isCheckbox ? 'checkbox' : 'quiz-choice', question: qText, choices: deduped, isMultiSelect: isCheckbox });
        } else {
          const openInput = item.querySelector('input[type="text"], textarea, input.whsOnd, textarea.KHxj8b');
          if (openInput) {
            seen.add(qText.toLowerCase());
            gQuestions.push({ slideType: 'free-text', question: qText, choices: [], isOpen: true, answerText: openInput.value || null });
          }
        }
      }

      // Editor mode
      if (!gQuestions.length) {
        const editorCards = Array.from(document.querySelectorAll('[data-item-id], .c2YQe, [class*="QuestionCard"], .freebirdFormeditorViewQuestionCardView, [role="listitem"]'))
          .filter(el => !el.closest('header, nav, [class*="companion"], [class*="gemini"], [role="banner"]'));
        const dedupedCards = editorCards.filter(c => !editorCards.some(o => o !== c && c.contains(o)));

        for (const card of dedupedCards) {
          const titleInput = card.querySelector('textarea[aria-label*="Question" i], input[aria-label*="Question" i], textarea[aria-label*="Вопрос" i], input[aria-label*="Вопрос" i], textarea.exportTextarea, input.exportInput');
          const titleHeading = card.querySelector('[role="heading"], .M7eMe, [class*="QuestionTitle"], [class*="wh7Dnd"], [class*="Title"]');
          let qText = getVal(titleInput) || getVal(titleHeading);
          if (!qText) {
            const firstT = card.querySelector('div[dir="auto"], span[dir="auto"]');
            if (firstT) qText = getVal(firstT);
          }
          qText = qText.replace(/\s*\*\s*$/, '').replace(/\s*\(\s*\d+\s*(?:балл[а-я]*|points?|pts?)\s*\)\s*$/i, '').trim();
          if (!qText || qText.length < 3 || seen.has(qText.toLowerCase())) continue;
          if (card.querySelector('.freebirdFormeditorViewHeaderDescription, [aria-label*="Form description" i]')) continue;

          const isCheckbox = !!card.querySelector('[role="checkbox"], input[type="checkbox"], [aria-label*="Checkbox" i], [aria-label*="Флажки" i], [aria-label*="Флажок" i]');
          const optionInputs = Array.from(card.querySelectorAll('input[aria-label*="Option" i], input[aria-label*="Option value" i], input[aria-label*="Вариант" i], input[aria-label*="Значение варианта" i], input.exportInput'))
            .filter(inp => inp !== titleInput);

          const choices = [];
          for (const inp of optionInputs) {
            let raw = (inp.value || inp.getAttribute('value') || '').trim();
            const lower = raw.toLowerCase();
            if (!raw || lower.includes('добавить вариант') || lower.includes('add option') || lower.includes('добавить "другое"')) continue;
            if (!choices.some(c => c.toLowerCase() === lower)) choices.push(raw);
          }

          if (choices.length < 2) {
            const optionRows = Array.from(card.querySelectorAll('[class*="OptionRow"], [class*="optionRow"], [role="radio"], [role="checkbox"], .docssharedWizToggleLabeledContainer, label'));
            for (const row of optionRows) {
              const valEl = row.querySelector('input[type="text"]') || row.querySelector('.M7eMe, span, label') || row;
              let raw = getVal(valEl).replace(/\r?\n/g, ' ').trim();
              const lower = raw.toLowerCase();
              if (!raw || lower.includes('добавить вариант') || lower.includes('add option') || lower.includes('добавить "другое"')) continue;
              if (!choices.some(c => c.toLowerCase() === lower)) choices.push(raw);
            }
          }

          if (choices.length < 2) {
            const textBlocks = Array.from(card.querySelectorAll('div[dir="auto"], span[dir="auto"]'))
              .filter(b => b !== titleHeading && !titleHeading?.contains(b));
            for (const b of textBlocks) {
              let raw = getVal(b);
              const lower = raw.toLowerCase();
              if (!raw || lower === qText.toLowerCase() || lower.includes('добавить вариант') || lower.includes('add option')) continue;
              if (raw.length < 100 && !choices.some(c => c.toLowerCase() === lower)) choices.push(raw);
            }
          }

          if (choices.length >= 2) {
            seen.add(qText.toLowerCase());
            gQuestions.push({ slideType: isCheckbox ? 'checkbox' : 'quiz-choice', question: qText, choices, isMultiSelect: isCheckbox });
          } else {
            const isShortAnswer = card.querySelector('[aria-label*="Short answer" i], [aria-label*="Краткий ответ" i], [class*="shortAnswer"], [class*="paragraph"]') ||
              card.textContent.includes('Краткий ответ') || card.textContent.includes('Short answer') ||
              card.textContent.includes('Текст ответа');
            if (isShortAnswer) {
              seen.add(qText.toLowerCase());
              gQuestions.push({ slideType: 'free-text', question: qText, choices: [], isOpen: true, answerText: null });
            }
          }
        }
      }
      if (gQuestions.length) return gQuestions;
    }

    // Kahoot (deduplicated outer answer buttons + type answer)
    const kahootTitle = document.querySelector('[data-functional-selector="block-title"], [data-functional-selector="question-title"], [data-functional-selector="quiz-question-title"], h1[data-functional-selector], [class*="question-title"]');
    const kahootTypeInput = document.querySelector('input[data-functional-selector="text-answer-input"], input[data-functional-selector="open-ended-input"]');
    if (kahootTypeInput) {
      const qText = (kahootTitle?.innerText || 'Current Question').trim();
      return [{ slideType: 'free-text', question: qText, choices: [], isOpen: true }];
    }
    const rawKahootAns = Array.from(document.querySelectorAll('button[data-functional-selector^="answer-"], button[data-functional-selector^="multi-select-quiz-answer-"], button[data-functional-selector^="true-false-answer-"], [data-functional-selector^="answer-"]'));
    const kahootAnswers = rawKahootAns.filter(el => !rawKahootAns.some(other => other !== el && other.contains(el)));
    if (kahootAnswers.length >= 2) {
      const qText = (kahootTitle?.innerText || 'Current Question').trim();
      const choices = kahootAnswers.map((el, i) => (el.innerText || ('Option ' + String.fromCharCode(65 + i))).trim());
      const isMulti = Boolean(document.querySelector('[data-functional-selector="multi-select-submit-button"], [data-functional-selector^="multi-select-quiz-answer-"]'));
      return [{ slideType: isMulti ? 'checkbox' : 'quiz-choice', question: qText, choices, isMultiSelect: isMulti }];
    }

    // Quizizz / Wayground
    const quizizzTitle = document.querySelector('.question-text-color, [data-testid="question-container-text"], .question-media-text, [data-testid="question-container"], .question-text');
    const rawQzOpts = Array.from(document.querySelectorAll('button.option, .option-container, [data-testid^="option-"], .options-container [role="button"], .option'));
    const quizizzOptions = rawQzOpts.filter(el => !rawQzOpts.some(other => other !== el && other.contains(el)));
    if (quizizzOptions.length >= 2) {
      const qText = (quizizzTitle?.innerText || 'Current Question').trim();
      const choices = quizizzOptions.map((el, i) => (el.innerText || ('Option ' + String.fromCharCode(65 + i))).replace(/\r?\n/g, ' ').trim());
      const isMulti = Boolean(document.querySelector('[data-testid="submit-button"], button[data-cy="submit-button"]'));
      return [{ slideType: isMulti ? 'checkbox' : 'quiz-choice', question: qText, choices, isMultiSelect: isMulti }];
    }

    // Microsoft Forms
    const msItems = Array.from(document.querySelectorAll('[data-automation-id="questionItem"]'));
    if (msItems.length) {
      const msQuestions = [];
      for (const item of msItems) {
        const qText = (item.querySelector('[data-automation-id="questionTitle"], .text-format-content')?.innerText || '').replace(/\s*\*\s*$/, '').trim();
        if (!qText) continue;
        const rawRows = Array.from(item.querySelectorAll('[data-automation-id="choiceItem"], [role="radio"], [role="checkbox"]'));
        const rows = rawRows.filter(el => !rawRows.some(other => other !== el && other.contains(el)));
        if (rows.length >= 2) {
          const isCb = !!item.querySelector('[role="checkbox"], input[type="checkbox"]');
          const choices = rows.map(r => (r.innerText || '').replace(/\r?\n/g, ' ').trim()).filter(Boolean);
          if (choices.length >= 2) {
            msQuestions.push({ slideType: isCb ? 'checkbox' : 'quiz-choice', question: qText, choices, isMultiSelect: isCb });
            continue;
          }
        }
        const openInp = item.querySelector('[data-automation-id="textInput"] input, [data-automation-id="textInput"] textarea, input[type="text"], textarea');
        if (openInp) msQuestions.push({ slideType: 'free-text', question: qText, choices: [], isOpen: true });
      }
      if (msQuestions.length) return msQuestions;
    }

    // Moodle (.que)
    const moodleQs = Array.from(document.querySelectorAll('.que'));
    if (moodleQs.length) {
      const mOut = [];
      for (const mq of moodleQs) {
        const qText = (mq.querySelector('.qtext')?.innerText || '').trim();
        if (!qText) continue;
        const rawRows = Array.from(mq.querySelectorAll('.answer > div, .answer tr, .answer label'));
        const rows = rawRows.filter(el => !rawRows.some(other => other !== el && other.contains(el)));
        if (rows.length >= 2) {
          const isCb = !!mq.querySelector('input[type="checkbox"]');
          const choices = rows.map(r => (r.innerText || '').replace(/^[a-h]\.\s*/i, '').replace(/\r?\n/g, ' ').trim()).filter(Boolean);
          if (choices.length >= 2) { mOut.push({ slideType: isCb ? 'checkbox' : 'quiz-choice', question: qText, choices, isMultiSelect: isCb }); continue; }
        }
        if (mq.querySelector('.answer input[type="text"], .answer textarea')) mOut.push({ slideType: 'free-text', question: qText, choices: [], isOpen: true });
      }
      if (mOut.length) return mOut;
    }

    // Generic multi-question radio groups (input[type="radio"][name])
    const radiosByName = new Map();
    document.querySelectorAll('input[type="radio"]').forEach(r => {
      if (!r.name || r.closest('header, nav, [role="banner"]')) return;
      if (!radiosByName.has(r.name)) radiosByName.set(r.name, []);
      radiosByName.get(r.name).push(r);
    });
    const radioQuestions = [];
    for (const [, inputs] of radiosByName.entries()) {
      if (inputs.length < 2) continue;
      let cur = inputs[0].parentElement;
      while (cur && cur !== document.body && !inputs.every(inp => cur.contains(inp))) cur = cur.parentElement;
      if (!cur || cur === document.body) continue;
      const qEl = cur.querySelector('legend, h1, h2, h3, h4, [role="heading"], [class*="question" i], p');
      const qText = (qEl?.innerText || '').trim();
      const choices = inputs.map(inp => {
        const lbl = inp.closest('label') || (inp.id ? document.querySelector(`label[for="${CSS.escape(inp.id)}"]`) : null) || inp.parentElement;
        return (lbl?.innerText || inp.value || '').replace(/\r?\n/g, ' ').trim();
      }).filter(Boolean);
      if (qText && choices.length >= 2) radioQuestions.push({ slideType: 'quiz-choice', question: qText, choices });
    }
    if (radioQuestions.length) return radioQuestions;
    const headings = Array.from(document.querySelectorAll('h1, h2, h3, [role="heading"], [data-testid*="question"]'))
      .filter(h => !h.closest('header, nav, [role="banner"], [class*="account"], [class*="profile"], [class*="gemini"], [class*="companion"]'));
    let foundQ = '';
    const qWordRegex = /\b(?:which|what|why|when|where|who|how|choose|select|identify|define|does|is|are|can|true|false|какой|какая|какое|какие|что|где|когда|выберите|укажите)\b/i;
    for (const h of headings) {
      const t = (h.innerText || '').trim();
      const lower = t.toLowerCase();
      if (t.length >= 6 && t.length <= 400 && !lower.includes('mentimeter') && !lower.includes('google') && !lower.includes('john doe')) {
        if (t.includes('?') || qWordRegex.test(lower) || h.matches('[data-testid*="question"]')) {
          foundQ = t;
          break;
        }
      }
    }
    const buttons = Array.from(document.querySelectorAll('button, [role="button"], [role="radio"], [role="option"], label'))
      .filter(b => !b.closest('header, nav, [class*="companion"], [class*="gemini"]'))
      .filter(b => {
        const t = (b.innerText || '').trim();
        const l = t.toLowerCase();
        return t && t.length < 200 &&
          !l.includes('submit') && !l.includes('comment') && !l.includes('q&a') &&
          !l.includes('создай') && !l.includes('создать') && !l.includes('опубликовать') && !l.includes('собери ответы') &&
          !l.includes('добавить') && !l.includes('add question') && !l.includes('publish') && !l.includes('help me');
      });
    const candidateTexts = Array.from(new Set(buttons.map(b => (b.innerText || '').trim()))).slice(0, 8);
    const hasCheckbox = !!document.querySelector('[role="checkbox"], input[type="checkbox"]');
    const isMulti = hasCheckbox || /\b(select all|which of the following are|choose all|отметьте все|выберите все|все подходящие)\b/i.test(foundQ);
    if (foundQ && candidateTexts.length >= 2) {
      return [{ slideType: isMulti ? 'checkbox' : 'quiz-choice', question: foundQ, choices: candidateTexts, isMultiSelect: isMulti }];
    } else if (foundQ) {
      const openInp = document.querySelector('input[type="text"]:not([class*="search"]), textarea');
      if (openInp && !openInp.closest('header, nav, [class*="companion"], [class*="gemini"]')) {
        return [{ slideType: 'free-text', question: foundQ, choices: [], isOpen: true }];
      }
    }
    return [];
  }

  function extractText(n) {
    if (!n) return [];
    if (typeof n === 'string') return [n];
    if (Array.isArray(n)) return n.flatMap(extractText);
    if (n.type === 'text' && n.text) return [n.text];
    return Object.values(n).flatMap(extractText);
  }

  const result = [];
  const SKIP = ['Open-ended choice', 'Word cloud choice'];

  for (const slide of (raw.slideDeck?.slides ?? [])) {
    const type = slide?.staticContent?.type ?? 'unknown';
    const title = slide?.title ?? '';
    const items = slide?.interactiveContents ?? [];

    for (const item of items) {
      const choices = (item?.choices ?? []).map(c => c.title ?? '').filter(Boolean);
      if (!choices.length) continue;
      if (choices.length === 1 && SKIP.some(s => choices[0].includes(s.split(' ')[0]))) continue;
      result.push
        (
          {
            slideType: type,
            question: item.title ?? title,
            choices,
            countdown: item.countdown ?? null,
            scoring: item.scoring ?? null,
          }
        );
    }

    if (!items.length && ['heading', 'free-text', 'list'].includes(type)) {
      const sc = slide.staticContent ?? {};
      const parts = [];
      if (sc.heading) parts.push(sc.heading);
      if (sc.subheading) parts.push(sc.subheading);
      (sc.list?.items ?? []).forEach(it => parts.push('- ' + (it.content ?? '')));
      if (sc.styledColumns) parts.push(...extractText(sc.styledColumns).filter(t => t.trim()).slice(0, 4));
      if (parts.length) result.push({ slideType: type, isInfo: true, title, content: parts.join(' | ') });
    }
  }
  return result;
}

/* -- scan -- */
function doScan() {
  showLoading();
  filters.style.display = 'none';
  footer.style.display = 'none';
  stat.style.display = 'none';

  chrome.tabs.query
    (
      { active: true, currentWindow: true }, tabs => {
      const tab = tabs[0];
      if (!tab?.id) {
        showError('No active browser tab found.');
        return;
      }
      if (isBlockedEdxUrl(tab.url)) {
        showError('EdX / EPAM University is disabled in J.S.T.S.Q.<br>Use it on Google Forms, Kahoot, Mentimeter, and other supported sites.');
        return;
      }
      safeTabSend(tab.id, { type: 'SCAN_PAGE' });
      chrome.scripting.executeScript
        (
          { target: { tabId: tab.id, allFrames: true }, func: extractFromPage }, res => {
          if (chrome.runtime.lastError) {
            showError('Script error: ' + chrome.runtime.lastError.message);
            return;
          }
          const frameArrays = (res || []).map(r => r?.result).filter(arr => Array.isArray(arr) && arr.length > 0);
          let slides = [];
          if (frameArrays.length === 1) {
            slides = frameArrays[0];
          } else if (frameArrays.length > 1) {
            const childFrameSlides = (res || []).filter(r => r?.frameId > 0 && Array.isArray(r?.result) && r.result.length > 0).flatMap(r => r.result);
            slides = childFrameSlides.length > 0 ? childFrameSlides : frameArrays.flat();
          }
          if (!slides.length) {
            showError('No slide data found.<br>Make sure the page has fully loaded.');
            return;
          }
          allSlides = slides;
          const qCount = slides.filter(s => !s.isInfo).length;

          stat.textContent = qCount + ' Q / ' + slides.length + ' slides';
          stat.style.display = '';
          filters.style.display = 'flex';
          footer.style.display = 'flex';
          footerTxt.textContent = qCount + ' interactive, ' + (slides.length - qCount) + ' info';

          /* reset filter state */
          document.querySelectorAll('.f-btn').forEach(b => b.classList.remove('active'));
          document.querySelector('.f-btn[data-filter="all"]')?.classList.add('active');
          currentFilter = 'all';
          applyFilter('all');
        }
        );
    }
    );
}

/* wire filter buttons once */
document.querySelectorAll('.f-btn').forEach
  (
    btn => {
      btn.addEventListener
        (
          'click', () => {
          document.querySelectorAll('.f-btn').forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          applyFilter(btn.dataset.filter);
        }
        );
    }
  );

/* -- speed preset buttons -- */
const speedSub = document.getElementById('speed-sub');
const spBtns = document.querySelectorAll('.sp-btn');

function formatPopupMs(ms) {
  const n = Math.max(0, Number(ms) || 0);
  if (n === 0) return '0ms';
  if (n < 1) return `${parseFloat(n.toFixed(2))}ms`;
  if (n < 1000) return `${parseFloat(n.toFixed(1))}ms`;
  return `${(n / 1000).toFixed(2)}s`;
}

function updateSpeedUI(minMs, maxMs) {
  if (!speedSub) return;
  const cleanMin = Math.max(0, Number.isFinite(minMs) ? minMs : 50);
  const cleanMax = Math.max(cleanMin, Number.isFinite(maxMs) ? maxMs : cleanMin);

  let label = '';
  if (cleanMax === 0) label = '0ms (Instant)';
  else if (cleanMin === cleanMax) label = `${formatPopupMs(cleanMin)} (Exact)`;
  else if (cleanMax <= 60) label = `${formatPopupMs(cleanMin)}-${formatPopupMs(cleanMax)} (Ultra)`;
  else if (cleanMax <= 180) label = `${formatPopupMs(cleanMin)}-${formatPopupMs(cleanMax)} (Turbo)`;
  else if (cleanMax <= 450) label = `${formatPopupMs(cleanMin)}-${formatPopupMs(cleanMax)} (Fast)`;
  else label = `${formatPopupMs(cleanMin)}-${formatPopupMs(cleanMax)} (Normal)`;

  speedSub.textContent = label;
  spBtns.forEach(b => {
    const bMax = parseFloat(b.dataset.max);
    const isActive = (cleanMax === 0 && bMax === 0) ||
                     (cleanMax > 0 && cleanMax <= 60 && bMax === 50) ||
                     (cleanMax > 60 && cleanMax <= 180 && bMax === 150) ||
                     (cleanMax > 180 && cleanMax <= 450 && bMax === 400) ||
                     (cleanMax > 450 && bMax === 1200);
    b.classList.toggle('active', isActive);
  });
}

if (typeof chrome !== 'undefined' && chrome.storage?.local) {
  chrome.storage.local.get(['mc_delay_min', 'mc_delay_max'], (data) => {
    const minParsed = (data.mc_delay_min !== undefined && data.mc_delay_min !== null) ? parseFloat(data.mc_delay_min) : 50;
    const maxParsed = (data.mc_delay_max !== undefined && data.mc_delay_max !== null) ? parseFloat(data.mc_delay_max) : 50;
    const minMs = Number.isFinite(minParsed) && minParsed >= 0 ? minParsed : 50;
    const maxMs = Number.isFinite(maxParsed) && maxParsed >= 0 ? maxParsed : minMs;
    updateSpeedUI(minMs, maxMs);
  });
}

spBtns.forEach(b => {
  b.addEventListener('click', () => {
    const minMs = parseFloat(b.dataset.min);
    const maxMs = parseFloat(b.dataset.max);
    if (typeof chrome !== 'undefined' && chrome.storage?.local) {
      chrome.storage.local.set({ mc_delay_min: minMs, mc_delay_max: maxMs });
      chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
        if (tabs[0]?.id) {
          safeTabSend(tabs[0].id, { type: 'SET_SPEED_PRESET', min: minMs, max: maxMs });
        }
      });
    }
    updateSpeedUI(minMs, maxMs);
  });
});

/* -- quiz player name -- */
const inputPlayerName = document.getElementById('popup-player-name');
const btnSaveName = document.getElementById('btn-save-name');

if (typeof chrome !== 'undefined' && chrome.storage?.local) {
  chrome.storage.local.get(['mc_player_name'], (data) => {
    if (data?.mc_player_name && inputPlayerName) {
      inputPlayerName.value = data.mc_player_name;
    }
  });
}

function savePopupPlayerName() {
  if (!inputPlayerName) return;
  const name = inputPlayerName.value.trim();
  if (typeof chrome !== 'undefined' && chrome.storage?.local) {
    chrome.storage.local.set({ mc_player_name: name });
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      if (tabs[0]?.id) {
        safeTabSend(tabs[0].id, { type: 'SET_PLAYER_NAME', value: name });
      }
    });
  }
  if (btnSaveName) {
    btnSaveName.textContent = 'SAVED!';
    btnSaveName.style.color = 'var(--mint)';
    btnSaveName.style.borderColor = 'rgba(62, 207, 142, 0.45)';
    setTimeout(() => {
      if (btnSaveName) {
        btnSaveName.textContent = 'SET';
        btnSaveName.style.color = 'var(--orange)';
        btnSaveName.style.borderColor = 'rgba(217, 119, 66, 0.42)';
      }
    }, 1500);
  }
}

btnSaveName?.addEventListener('click', savePopupPlayerName);
inputPlayerName?.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') savePopupPlayerName();
});

/* -- auto-answer toggle -- */
const btnAutoToggle = document.getElementById('btn-auto-toggle');

function updatePopupAutoUI(enabled) {
  if (!btnAutoToggle) return;
  if (enabled) {
    btnAutoToggle.className = 'auto-btn on';
    btnAutoToggle.textContent = 'AUTO ON';
    btnAutoToggle.title = 'Auto-answer on presentation slide is ENABLED (exact configured delay). Click to disable';
  }
  else {
    btnAutoToggle.className = 'auto-btn off';
    btnAutoToggle.textContent = 'AUTO OFF';
    btnAutoToggle.title = 'Auto-answer on presentation slide is DISABLED. Click to enable';
  }
}

if (typeof chrome !== 'undefined' && chrome.storage?.local) {
  chrome.storage.local.get
    (
      ['mc_autosel'], (data) => {
      const isAuto = data.mc_autosel !== false;
      updatePopupAutoUI(isAuto);
    }
    );
}

btnAutoToggle?.addEventListener
  (
    'click', () => {
    if (typeof chrome !== 'undefined' && chrome.storage?.local) {
      chrome.storage.local.get
        (
          ['mc_autosel'], (data) => {
          const next = data.mc_autosel === false;
          chrome.storage.local.set({ mc_autosel: next });
          updatePopupAutoUI(next);
          chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => { if (tabs[0]?.id) safeTabSend(tabs[0].id, { type: 'SET_AUTO_SEL', value: next }); });
        }
        );
    }
  }
  );

/* -- AFK / Fullscreen Game Mode toggle -- */
const btnAfkToggle = document.getElementById('btn-afk-toggle');

function updatePopupAfkUI(enabled) {
  if (!btnAfkToggle) return;
  if (enabled) {
    btnAfkToggle.className = 'auto-btn afk-btn on';
    btnAfkToggle.textContent = 'AFK ON';
    btnAfkToggle.title = 'AFK / Fullscreen Game Mode is ENABLED (quiz stays unthrottled in background). Click to disable';
  } else {
    btnAfkToggle.className = 'auto-btn afk-btn off';
    btnAfkToggle.textContent = 'AFK OFF';
    btnAfkToggle.title = 'AFK / Fullscreen Game Mode is DISABLED. Click to enable';
  }
}

if (typeof chrome !== 'undefined' && chrome.storage?.local) {
  chrome.storage.local.get(['mc_afk_mode'], (data) => {
    const isAfk = data.mc_afk_mode !== false;
    updatePopupAfkUI(isAfk);
  });
}

btnAfkToggle?.addEventListener('click', () => {
  if (typeof chrome !== 'undefined' && chrome.storage?.local) {
    chrome.storage.local.get(['mc_afk_mode'], (data) => {
      const next = data.mc_afk_mode === false;
      chrome.storage.local.set({ mc_afk_mode: next });
      updatePopupAfkUI(next);
      chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
        if (tabs[0]?.id) {
          safeTabSend(tabs[0].id, { type: 'SET_AFK_MODE', value: next });
        }
      });
    });
  }
});

/* -- Launch J.S.T.S.Q Button -- */
const btnLaunchMain = document.getElementById('btn-launch-main');
const btnLaunchIcon = document.getElementById('btn-launch-icon');
const btnLaunchText = document.getElementById('btn-launch-text');
let isTabAQCActive = false;

function updateLaunchBtnUI(active) {
  isTabAQCActive = !!active;
  if (!btnLaunchMain || !btnLaunchText) return;
  if (isTabAQCActive) {
    btnLaunchMain.classList.add('active');
    if (btnLaunchIcon) {
      btnLaunchIcon.innerHTML = '<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="5" width="14" height="14" rx="2"/></svg>';
    }
    btnLaunchText.textContent = 'Stop J.S.T.S.Q (Active)';
    btnLaunchMain.title = 'Click to put J.S.T.S.Q into Standby (stop seeking and answering)';
  } else {
    btnLaunchMain.classList.remove('active');
    if (btnLaunchIcon) {
      btnLaunchIcon.innerHTML = '<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>';
    }
    btnLaunchText.textContent = 'Launch J.S.T.S.Q';
    btnLaunchMain.title = 'Just Solve The Stupid Quiz! Click to launch J.S.T.S.Q on this page';
  }
}

if (typeof chrome !== 'undefined' && chrome.tabs?.query) {
  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    const tab = tabs[0];
    if (tab && isBlockedEdxUrl(tab.url)) {
      updateLaunchBtnUI(false);
      if (btnLaunchMain) {
        btnLaunchMain.disabled = true;
        btnLaunchMain.title = 'Disabled on EdX / EPAM University';
      }
      if (btnLaunchText) btnLaunchText.textContent = 'Disabled on EdX / EPAM';
      showError('EdX / EPAM University is disabled in J.S.T.S.Q.<br>Use it on Google Forms, Kahoot, Mentimeter, and other supported sites.');
      return;
    }
    if (tab?.id) {
      chrome.tabs.sendMessage(tab.id, { type: 'GET_AQC_STATUS' }, (res) => {
        if (chrome.runtime.lastError) return;
        if (res && res.active !== undefined) {
          updateLaunchBtnUI(res.active);
        }
      });
    }
  });
}

btnLaunchMain?.addEventListener('click', () => {
  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    const tab = tabs[0];
    if (!tab?.id) return;
    if (isBlockedEdxUrl(tab.url)) {
      showError('EdX / EPAM University is disabled in J.S.T.S.Q.<br>Use it on Google Forms, Kahoot, Mentimeter, and other supported sites.');
      return;
    }
    const nextState = !isTabAQCActive;
    const msgType = nextState ? 'LAUNCH_AQC' : 'STOP_AQC';
    chrome.tabs.sendMessage(tab.id, { type: msgType }, (res) => {
      if (chrome.runtime.lastError) {
        console.warn('[J.S.T.S.Q] Could not message tab:', chrome.runtime.lastError);
      }
      updateLaunchBtnUI(nextState);
      if (nextState) doScan();
    });
  });
});

/* -- Theme & Persistent Local OST Sync -- */
const POPUP_THEMES = {
  postal: {
    black: '#0D0C0E', bg: '#121113', surface: '#1B181C', card: '#231F24',
    white: '#F4EDE4', muted: '#B3A497', dim: '#75685F',
    cyan: '#F2B749', mint: '#3ECF8E', orange: '#EB7B34', vine: '#C93F32',
    gradStart: '#C93F32', gradEnd: '#EB7B34',
    motto: 'Paradise, Arizona - Just Solve The Stupid Quiz!',
    logoSrc: 'icons/PostalDude.jpeg',
    logoAlt: 'Postal 2 Logo'
  },
  cyberpunk: {
    black: '#080709', bg: '#060608', surface: '#0F0D11', card: '#171319',
    white: '#EFEBE0', muted: '#B5AEA0', dim: '#6E6860',
    cyan: '#00E5FF', mint: '#00E5FF', orange: '#FF5733', vine: '#E63B28',
    gradStart: '#B81D13', gradEnd: '#FF5733',
    motto: 'SAMURAI // Never Fade Away.',
    logoSrc: 'icons/Samurai.jpg',
    logoAlt: 'Cyberpunk 2077 SAMURAI Logo'
  },
  witcher: {
    black: '#080607', bg: '#060607', surface: '#100C0E', card: '#181114',
    white: '#F0EBE5', muted: '#B5ABA6', dim: '#6E6360',
    cyan: '#D6A456', mint: '#4FD18B', orange: '#E51924', vine: '#E51924',
    gradStart: '#7A0B12', gradEnd: '#E51924',
    motto: 'Wild Hunt // A pact once struck...',
    logoSrc: 'icons/Witcher3.jpg',
    logoAlt: 'The Witcher 3 Wild Hunt Logo'
  }
};

const popupThemeBtns = document.querySelectorAll('.t-pill[data-theme]');
const btnPopupOst = document.getElementById('btn-popup-ost');
const popupMotto = document.getElementById('popup-motto');
const popupLogoMark = document.getElementById('popup-logo-mark');
const popupInitLogo = document.getElementById('popup-init-logo');

function applyPopupThemeUI(themeId) {
  const activeId = POPUP_THEMES[themeId] ? themeId : 'postal';
  const t = POPUP_THEMES[activeId];
  const rootStyle = document.documentElement.style;
  rootStyle.setProperty('--black', t.black);
  rootStyle.setProperty('--bg', t.bg);
  rootStyle.setProperty('--surface', t.surface);
  rootStyle.setProperty('--card', t.card);
  rootStyle.setProperty('--white', t.white);
  rootStyle.setProperty('--muted', t.muted);
  rootStyle.setProperty('--dim', t.dim);
  rootStyle.setProperty('--cyan', t.cyan);
  rootStyle.setProperty('--mint', t.mint);
  rootStyle.setProperty('--orange', t.orange);
  rootStyle.setProperty('--vine', t.vine);
  rootStyle.setProperty('--btn-grad-start', t.gradStart);
  rootStyle.setProperty('--btn-grad-end', t.gradEnd);
  if (popupMotto) popupMotto.textContent = t.motto;
  popupThemeBtns.forEach(b => b.classList.toggle('active', b.dataset.theme === activeId));

  const logoHtml = `<img src="${t.logoSrc}" alt="${esc(t.logoAlt)}" style="background:#000000;" />`;
  if (popupLogoMark) {
    popupLogoMark.innerHTML = logoHtml;
    popupLogoMark.style.borderColor = t.orange;
    popupLogoMark.style.background = '#000000';
  }
  if (popupInitLogo) {
    popupInitLogo.innerHTML = logoHtml;
    popupInitLogo.style.borderColor = t.orange;
    popupInitLogo.style.background = '#000000';
  }
}

function updatePopupOstUI(state) {
  if (!btnPopupOst) return;
  const playing = !!state?.playing;
  btnPopupOst.classList.toggle('playing', playing);
  btnPopupOst.textContent = playing ? 'OST ON' : 'OST OFF';
  btnPopupOst.title = playing
    ? `Playing: ${state.title || 'Theme OST'} (click to pause)`
    : 'Play theme OST (persists across tabs & page reloads)';
}

if (typeof chrome !== 'undefined' && chrome.storage?.local) {
  chrome.storage.local.get(['jstsq_theme'], (data) => {
    applyPopupThemeUI(data?.jstsq_theme || 'postal');
  });
  chrome.storage.onChanged?.addListener((changes, area) => {
    if (area !== 'local') return;
    if (changes.jstsq_theme?.newValue) applyPopupThemeUI(changes.jstsq_theme.newValue);
    if (changes.jstsq_music_enabled !== undefined) {
      chrome.runtime.sendMessage({ type: 'AUDIO_GET_STATE' }, (res) => {
        if (!chrome.runtime.lastError && res?.state) updatePopupOstUI(res.state);
      });
    }
  });
}

if (typeof chrome !== 'undefined' && chrome.runtime?.sendMessage) {
  chrome.runtime.sendMessage({ type: 'AUDIO_AUTOSTART' }, (res) => {
    if (!chrome.runtime.lastError && res?.state) updatePopupOstUI(res.state);
  });
}

popupThemeBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    const themeId = btn.dataset.theme;
    applyPopupThemeUI(themeId);
    if (typeof chrome !== 'undefined' && chrome.storage?.local) {
      chrome.storage.local.set({ jstsq_theme: themeId });
    }
    if (typeof chrome !== 'undefined' && chrome.runtime?.sendMessage) {
      chrome.runtime.sendMessage({ type: 'AUDIO_SET_THEME', themeId }, (res) => {
        if (!chrome.runtime.lastError && res?.state) updatePopupOstUI(res.state);
      });
    }
  });
});

btnPopupOst?.addEventListener('click', () => {
  if (typeof chrome !== 'undefined' && chrome.runtime?.sendMessage) {
    chrome.runtime.sendMessage({ type: 'AUDIO_TOGGLE' }, (res) => {
      if (!chrome.runtime.lastError && res?.state) updatePopupOstUI(res.state);
    });
  }
});

/* -- init -- */
document.getElementById('btn-scan')?.addEventListener('click', () => {
  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    const tab = tabs[0];
    if (tab && isBlockedEdxUrl(tab.url)) {
      doScan();
      return;
    }
    if (tab?.id) {
      safeTabSend(tab.id, { type: 'LAUNCH_AQC' });
      updateLaunchBtnUI(true);
    }
    doScan();
  });
});
document.getElementById('btn-rescan')?.addEventListener('click', doScan);

/* -- STANDALONE CREATE QUIZ BUILDER & AI VERIFIER -- */
(() => {
  const tabScanner = document.getElementById('tab-scanner');
  const tabCreateQuiz = document.getElementById('tab-create-quiz');
  const scannerView = document.getElementById('scanner-view');
  const qbView = document.getElementById('quiz-builder-view');
  if (!tabScanner || !tabCreateQuiz || !scannerView || !qbView) return;

  const qbQuestion = document.getElementById('qb-question');
  const qbContext = document.getElementById('qb-context');
  const qbSpeedPills = document.querySelectorAll('#qb-speed-pills .qb-type-pill');
  const qbDropzone = document.getElementById('qb-dropzone');
  const qbFileInput = document.getElementById('qb-file-input');
  const qbImgPreviews = document.getElementById('qb-img-previews');
  const qbTypePills = document.querySelectorAll('#qb-type-pills .qb-type-pill');
  const qbOptionsList = document.getElementById('qb-options-list');
  const qbOpenHint = document.getElementById('qb-open-hint');
  const qbAddOpt = document.getElementById('qb-add-opt');
  const qbKeyNotice = document.getElementById('qb-key-notice');
  const qbKeyProvider = document.getElementById('qb-key-provider');
  const qbKeyInput = document.getElementById('qb-key-input');
  const qbKeySave = document.getElementById('qb-key-save');
  const qbErr = document.getElementById('qb-err');
  const qbSubmit = document.getElementById('qb-submit');
  const qbClear = document.getElementById('qb-clear');
  const qbLoading = document.getElementById('qb-loading');
  const qbResult = document.getElementById('qb-result');
  const qbResVer = document.getElementById('qb-res-ver');
  const qbResModel = document.getElementById('qb-res-model');
  const qbResSummary = document.getElementById('qb-res-summary');
  const qbResOpts = document.getElementById('qb-res-opts');
  const qbResOpen = document.getElementById('qb-res-open');
  const qbResOpenText = document.getElementById('qb-res-open-text');
  const qbResCopy = document.getElementById('qb-res-copy');
  const qbResExp = document.getElementById('qb-res-exp');
  const qbResPasses = document.getElementById('qb-res-passes');

  let qbMode = 'single'; // 'single' | 'multi' | 'open'
  let qbSpeedMode = 'fast'; // 'fast' | 'verify'
  const qbAttachedImages = []; // [{ data, mimeType, previewUrl, label }]

  function switchPopupTab(mode) {
    const isQuiz = mode === 'quiz';
    tabScanner.classList.toggle('active', !isQuiz);
    tabCreateQuiz.classList.toggle('active', isQuiz);
    scannerView.style.display = isQuiz ? 'none' : 'flex';
    qbView.classList.toggle('active', isQuiz);
    if (isQuiz) {
      checkBuilderKeyPresence();
      setTimeout(() => qbQuestion?.focus(), 40);
    }
  }

  tabScanner.addEventListener('click', () => switchPopupTab('scanner'));
  tabCreateQuiz.addEventListener('click', () => switchPopupTab('quiz'));

  function showQbError(msg) {
    if (!qbErr) return;
    if (!msg) {
      qbErr.style.display = 'none';
      qbErr.textContent = '';
    } else {
      qbErr.textContent = String(msg);
      qbErr.style.display = 'block';
    }
  }

  function cleanQbKey(raw) {
    return String(raw || '')
      .trim()
      .replace(/^bearer\s+/i, '')
      .replace(/^key=/i, '')
      .replace(/^["'`]|["'`]$/g, '')
      .trim();
  }

  function readStoredProviderAndKey() {
    return new Promise((resolve) => {
      if (typeof chrome === 'undefined' || !chrome.storage?.local) {
        resolve({ provider: 'gemini', key: '', geminiKey: '' });
        return;
      }
      chrome.storage.local.get(['mc_ai_provider', 'mc_gemini_key', 'mc_nvidia_key', 'mc_key'], (res) => {
        const provider = res?.mc_ai_provider === 'nvidia' ? 'nvidia' : 'gemini';
        const geminiKey = cleanQbKey(res?.mc_gemini_key || res?.mc_key || '');
        const nvidiaKey = cleanQbKey(res?.mc_nvidia_key || '');
        const key = provider === 'nvidia' ? nvidiaKey : geminiKey;
        resolve({ provider, key, geminiKey });
      });
    });
  }

  function compressImageFileToJpeg(file) {
    return new Promise((resolve) => {
      try {
        const reader = new FileReader();
        reader.onload = () => {
          const img = new Image();
          img.onload = () => {
            try {
              const natW = img.naturalWidth || img.width || 1;
              const natH = img.naturalHeight || img.height || 1;
              const scale = Math.min(1, 1280 / Math.max(natW, natH));
              const canvas = document.createElement('canvas');
              canvas.width = Math.max(1, Math.round(natW * scale));
              canvas.height = Math.max(1, Math.round(natH * scale));
              const ctx = canvas.getContext('2d');
              ctx.fillStyle = '#FFFFFF';
              ctx.fillRect(0, 0, canvas.width, canvas.height);
              ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
              const dataUrl = canvas.toDataURL('image/jpeg', 0.82);
              const comma = dataUrl.indexOf(',');
              if (comma !== -1) {
                resolve({
                  data: dataUrl.slice(comma + 1),
                  mimeType: 'image/jpeg',
                  previewUrl: dataUrl,
                  label: file.name || `Screenshot ${qbAttachedImages.length + 1}`
                });
                return;
              }
            } catch { }
            resolve(null);
          };
          img.onerror = () => resolve(null);
          img.src = String(reader.result || '');
        };
        reader.onerror = () => resolve(null);
        reader.readAsDataURL(file);
      } catch {
        resolve(null);
      }
    });
  }

  function renderAttachedImages() {
    if (!qbImgPreviews) return;
    qbImgPreviews.innerHTML = '';
    qbAttachedImages.forEach((imgObj, idx) => {
      const box = document.createElement('div');
      box.className = 'qb-img-thumb';
      const im = document.createElement('img');
      im.src = imgObj.previewUrl;
      im.alt = imgObj.label || `Image ${idx + 1}`;
      const rm = document.createElement('button');
      rm.type = 'button';
      rm.className = 'qb-img-rm';
      rm.textContent = '\u00D7';
      rm.title = 'Remove image';
      rm.addEventListener('click', (e) => {
        e.stopPropagation();
        qbAttachedImages.splice(idx, 1);
        renderAttachedImages();
      });
      box.appendChild(im);
      box.appendChild(rm);
      qbImgPreviews.appendChild(box);
    });
    qbImgPreviews.style.display = qbAttachedImages.length > 0 ? 'flex' : 'none';
  }

  async function addImageFiles(fileList) {
    const files = Array.from(fileList || []).filter(f => f && f.type && f.type.startsWith('image/'));
    if (!files.length) return;
    showQbError('');
    for (const file of files) {
      if (qbAttachedImages.length >= 3) {
        showQbError('Maximum 3 screenshots can be attached at once.');
        break;
      }
      const compressed = await compressImageFileToJpeg(file);
      if (compressed) {
        qbAttachedImages.push(compressed);
      }
    }
    renderAttachedImages();
  }

  qbDropzone?.addEventListener('click', () => qbFileInput?.click());
  qbFileInput?.addEventListener('change', () => {
    if (qbFileInput.files?.length) addImageFiles(qbFileInput.files);
    qbFileInput.value = '';
  });
  qbDropzone?.addEventListener('dragover', (e) => {
    e.preventDefault();
    qbDropzone.classList.add('dragover');
  });
  qbDropzone?.addEventListener('dragleave', () => qbDropzone.classList.remove('dragover'));
  qbDropzone?.addEventListener('drop', (e) => {
    e.preventDefault();
    qbDropzone.classList.remove('dragover');
    if (e.dataTransfer?.files?.length) addImageFiles(e.dataTransfer.files);
  });
  document.addEventListener('paste', (e) => {
    if (!qbView.classList.contains('active')) return;
    const items = Array.from(e.clipboardData?.items || []);
    const imageFiles = items
      .filter(it => it.kind === 'file' && it.type.startsWith('image/'))
      .map(it => it.getAsFile())
      .filter(Boolean);
    if (imageFiles.length > 0) {
      e.preventDefault();
      addImageFiles(imageFiles);
    }
  });

  qbSpeedPills.forEach(pill => {
    pill.addEventListener('click', () => {
      qbSpeedMode = pill.dataset.speed === 'verify' ? 'verify' : 'fast';
      qbSpeedPills.forEach(p => p.classList.toggle('active', p === pill));
    });
  });

  async function checkBuilderKeyPresence() {
    const { provider, key } = await readStoredProviderAndKey();
    if (qbKeyProvider) qbKeyProvider.value = provider;
    if (qbKeyNotice) qbKeyNotice.style.display = key ? 'none' : 'flex';
  }

  qbKeySave?.addEventListener('click', () => {
    const prov = qbKeyProvider?.value === 'nvidia' ? 'nvidia' : 'gemini';
    const key = cleanQbKey(qbKeyInput?.value || '');
    if (!key) {
      showQbError('Please paste a valid API key first.');
      return;
    }
    const storageKey = prov === 'nvidia' ? 'mc_nvidia_key' : 'mc_gemini_key';
    if (typeof chrome !== 'undefined' && chrome.storage?.local) {
      chrome.storage.local.set({ mc_ai_provider: prov, [storageKey]: key }, () => {
        if (qbKeyNotice) qbKeyNotice.style.display = 'none';
        if (qbKeyInput) qbKeyInput.value = '';
        showQbError('');
      });
    }
  });

  function relabelOptionRows() {
    const rows = Array.from(qbOptionsList.querySelectorAll('.qb-opt-row'));
    rows.forEach((row, idx) => {
      const ltr = row.querySelector('.qb-opt-ltr');
      const inp = row.querySelector('.qb-opt-inp');
      const del = row.querySelector('.qb-opt-del');
      if (ltr) ltr.textContent = String.fromCharCode(65 + idx);
      if (inp) inp.placeholder = `Option ${idx + 1} - Type the option`;
      if (del) del.style.visibility = rows.length > 1 ? 'visible' : 'hidden';
    });
    if (qbAddOpt) {
      qbAddOpt.disabled = rows.length >= 12;
    }
  }

  function createOptionRow(initialVal = '', shouldFocus = false) {
    const rows = qbOptionsList.querySelectorAll('.qb-opt-row');
    if (rows.length >= 12) return null;

    const row = document.createElement('div');
    row.className = 'qb-opt-row';

    const ltr = document.createElement('span');
    ltr.className = 'qb-opt-ltr';

    const inp = document.createElement('input');
    inp.type = 'text';
    inp.className = 'qb-opt-inp';
    inp.value = String(initialVal || '');

    const del = document.createElement('button');
    del.type = 'button';
    del.className = 'qb-opt-del';
    del.textContent = '\u00D7';
    del.title = 'Remove option';

    del.addEventListener('click', () => {
      if (qbOptionsList.querySelectorAll('.qb-opt-row').length <= 1) return;
      row.remove();
      relabelOptionRows();
    });

    inp.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        const allRows = Array.from(qbOptionsList.querySelectorAll('.qb-opt-row'));
        if (allRows[allRows.length - 1] === row && allRows.length < 12) {
          createOptionRow('', true);
        } else {
          const nextIdx = allRows.indexOf(row) + 1;
          allRows[nextIdx]?.querySelector('.qb-opt-inp')?.focus();
        }
      }
    });

    row.appendChild(ltr);
    row.appendChild(inp);
    row.appendChild(del);
    qbOptionsList.appendChild(row);
    relabelOptionRows();
    if (shouldFocus) inp.focus();
    return row;
  }

  function resetOptionRows() {
    qbOptionsList.innerHTML = '';
    createOptionRow('', false);
    createOptionRow('', false);
  }

  function setBuilderMode(mode) {
    qbMode = mode;
    qbTypePills.forEach(p => p.classList.toggle('active', p.dataset.qtype === mode));
    const isOpenMode = mode === 'open';
    qbOptionsList.style.display = isOpenMode ? 'none' : 'flex';
    qbAddOpt.style.display = isOpenMode ? 'none' : 'flex';
    if (qbOpenHint) qbOpenHint.style.display = isOpenMode ? 'block' : 'none';
    if (!isOpenMode && qbOptionsList.querySelectorAll('.qb-opt-row').length < 2) {
      while (qbOptionsList.querySelectorAll('.qb-opt-row').length < 2) {
        createOptionRow('', false);
      }
    }
  }

  qbTypePills.forEach(pill => {
    pill.addEventListener('click', () => setBuilderMode(pill.dataset.qtype || 'single'));
  });

  qbAddOpt?.addEventListener('click', () => createOptionRow('', true));

  qbResCopy?.addEventListener('click', () => {
    const val = qbResOpenText?.textContent || '';
    if (!val) return;
    navigator.clipboard.writeText(val).then(() => {
      qbResCopy.textContent = 'Copied!';
      setTimeout(() => { qbResCopy.textContent = 'Copy'; }, 1200);
    }).catch(() => {});
  });

  qbClear?.addEventListener('click', () => {
    if (qbQuestion) qbQuestion.value = '';
    if (qbContext) qbContext.value = '';
    qbAttachedImages.length = 0;
    renderAttachedImages();
    resetOptionRows();
    setBuilderMode('single');
    showQbError('');
    if (qbResult) qbResult.style.display = 'none';
    qbQuestion?.focus();
  });

  function renderBuilderResult(res, choices, isOpen, providerLabel) {
    if (!qbResult) return;
    const verified = res?.verified === true;
    const agreement = res?.agreement || (verified ? 'FAST' : 'CHECK');
    const secStr = typeof res?.elapsedMs === 'number' ? ` - ${(res.elapsedMs / 1000).toFixed(1)}s` : '';
    qbResult.classList.toggle('is-warn', !verified);
    if (qbResVer) {
      qbResVer.textContent = verified ? `VERIFIED (${agreement})` : `CHECK RECOMMENDED (${agreement})`;
    }
    if (qbResModel) {
      const modelTxt = res?.model ? `${providerLabel}: ${res.model}` : providerLabel;
      qbResModel.textContent = `${modelTxt}${secStr}`;
    }

    if (isOpen) {
      if (qbResOpts) {
        qbResOpts.innerHTML = '';
        qbResOpts.style.display = 'none';
      }
      if (qbResSummary) qbResSummary.textContent = 'Suggested Answer:';
      if (qbResOpen && qbResOpenText) {
        qbResOpenText.textContent = res?.answerText || '(No answer returned)';
        qbResOpen.style.display = 'flex';
      }
    } else {
      if (qbResOpen) qbResOpen.style.display = 'none';
      const letters = Array.isArray(res?.letters) && res.letters.length > 0
        ? res.letters
        : (res?.letter ? [res.letter] : []);
      const letterSet = new Set(letters);
      const summaryItems = letters
        .map(l => {
          const idx = l.charCodeAt(0) - 65;
          const txt = choices[idx] || '';
          return txt ? `${l}) ${txt}` : l;
        });
      if (qbResSummary) {
        qbResSummary.textContent = summaryItems.length
          ? `Answer: ${summaryItems.join(' | ')}`
          : 'Could not map answer to an option';
      }
      if (qbResOpts) {
        qbResOpts.innerHTML = '';
        qbResOpts.style.display = 'flex';
        choices.forEach((optText, idx) => {
          const letter = String.fromCharCode(65 + idx);
          const isCorrect = letterSet.has(letter);
          const row = document.createElement('div');
          row.className = 'qb-res-opt' + (isCorrect ? ' is-correct' : '');

          const ltrSpan = document.createElement('span');
          ltrSpan.className = 'qb-opt-ltr';
          if (isCorrect) {
            ltrSpan.style.background = '#3ECF8E';
            ltrSpan.style.color = '#111214';
            ltrSpan.style.borderColor = '#3ECF8E';
          }
          ltrSpan.textContent = letter;

          const txtSpan = document.createElement('span');
          txtSpan.style.flex = '1';
          txtSpan.textContent = optText;

          row.appendChild(ltrSpan);
          row.appendChild(txtSpan);

          if (isCorrect) {
            const tag = document.createElement('span');
            tag.className = 'qb-res-opt-tag';
            tag.textContent = 'CORRECT';
            row.appendChild(tag);
          }
          qbResOpts.appendChild(row);
        });
      }
    }

    if (qbResExp) {
      qbResExp.textContent = (res?.reason && String(res.reason).trim())
        ? String(res.reason).trim()
        : 'No detailed explanation returned.';
    }
    if (qbResPasses) {
      const passes = Array.isArray(res?.passes) ? res.passes.filter(Boolean) : [];
      qbResPasses.textContent = passes.length ? `Verification passes: ${passes.join(' | ')}` : '';
      qbResPasses.style.display = passes.length ? 'block' : 'none';
    }

    qbResult.style.display = 'flex';
    setTimeout(() => qbResult.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 40);
  }

  qbSubmit?.addEventListener('click', async () => {
    showQbError('');
    const question = (qbQuestion?.value || '').trim();
    const context = (qbContext?.value || '').trim();
    const hasImages = qbAttachedImages.length > 0;

    if (!question && !hasImages) {
      showQbError('Type a question or paste/upload a screenshot first.');
      qbQuestion?.focus();
      return;
    }

    const rawOptions = Array.from(qbOptionsList.querySelectorAll('.qb-opt-inp'))
      .map(i => i.value.trim())
      .filter(Boolean);

    const isOpen = qbMode === 'open' || (rawOptions.length === 0);
    if (qbMode !== 'open' && rawOptions.length === 1) {
      showQbError('Add at least 2 options, or leave options blank / switch to Open mode.');
      return;
    }

    const { provider, key, geminiKey } = await readStoredProviderAndKey();
    if (!key && !(hasImages && provider === 'nvidia' && geminiKey)) {
      if (qbKeyNotice) qbKeyNotice.style.display = 'flex';
      showQbError(`No ${provider === 'nvidia' ? 'Nvidia' : 'Gemini'} API key found. Enter it above and click Save.`);
      qbKeyInput?.focus();
      return;
    }

    if (qbKeyNotice) qbKeyNotice.style.display = 'none';
    if (qbResult) qbResult.style.display = 'none';
    if (qbLoading) qbLoading.style.display = 'flex';
    qbSubmit.disabled = true;

    try {
      const payloadImages = qbAttachedImages.map(im => ({
        data: im.data,
        mimeType: im.mimeType,
        label: im.label
      }));
      const res = await sendRuntimeMsg({
        type: 'SOLVE_CUSTOM_QUIZ',
        key,
        fallbackGeminiKey: geminiKey,
        provider,
        speedMode: qbSpeedMode,
        question,
        choices: isOpen ? [] : rawOptions,
        isOpen,
        isMultiSelect: qbMode === 'multi',
        context,
        images: payloadImages
      });

      if (!res?.success) {
        showQbError(res?.error || 'AI could not solve this question.');
        return;
      }

      const usedProv = res.provider || provider;
      const providerLabel = (usedProv === 'nvidia' ? 'Nvidia' : 'Gemini') + (res.visionFallback ? ' (Vision)' : '');
      renderBuilderResult(res, rawOptions, isOpen, providerLabel);
    } catch (err) {
      showQbError(err?.message || 'Extension communication error.');
    } finally {
      if (qbLoading) qbLoading.style.display = 'none';
      qbSubmit.disabled = false;
    }
  });

  resetOptionRows();
  setBuilderMode('single');
})();
