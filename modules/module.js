/* ============================================
   IEG Claude Academy — Module Page Script
   Quiz-Engine, Fortschritts-Tracking, Dynamic Content
   ============================================ */

// Diese Konstante wird in jeder Modul-Seite überschrieben
// MODULE_ID = 0; // wird in der Modul-HTML gesetzt
// MODULE_QUIZ = [...]; // wird in der Modul-HTML gesetzt
// MODULE_TITLE = "..."; // wird in der Modul-HTML gesetzt

const STORAGE_KEY = 'ieg-academy-progress-v1';
// PASS_THRESHOLD wird aus content.js geladen (Wert: 70)

// Supabase-Verbindungsdaten (identisch mit login.html / supabase-config.js)
const _SB_URL = 'https://hojkbskyhwocsknucvos.supabase.co';
const _SB_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imhvamtic2t5aHdvY3NrbnVjdm9zIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODE1MzI4NzYsImV4cCI6MjA5NzEwODg3Nn0.A2jd2EPn9bSBHiUh-CQDbx-zUnGart4iU688gXypT3c';

function loadState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) return JSON.parse(saved);
  } catch (e) {}
  return { completed: [], finalPassed: false, userName: '', completionDate: '' };
}

function saveState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {}
}

// ===== LANGUAGE =====
function getLang() { return localStorage.getItem('ieg-lang') || 'de'; }

function setModuleLang(l) {
  localStorage.setItem('ieg-lang', l);
  updateModuleLangToggle();
  applyModuleLang();
}

function updateModuleLangToggle() {
  const btn = document.getElementById('langToggleBtn');
  if (btn) btn.textContent = getLang() === 'en' ? 'DE' : 'EN';
}

function injectModuleLangToggle() {
  if (document.getElementById('langToggleBtn')) return;
  const navInner = document.querySelector('.nav-inner') || document.querySelector('.navbar');
  if (!navInner) return;
  const btn = document.createElement('button');
  btn.id = 'langToggleBtn';
  btn.className = 'lang-toggle-btn';
  btn.textContent = getLang() === 'en' ? 'DE' : 'EN';
  btn.onclick = function() { setModuleLang(getLang() === 'en' ? 'de' : 'en'); };
  navInner.appendChild(btn);
}

// i18n shorthand
function mt(de, en) { return getLang() === 'en' ? en : de; }

function getActiveCurriculum() {
  if (getLang() === 'en' && typeof CURRICULUM_EN !== 'undefined') return CURRICULUM_EN;
  return CURRICULUM;
}

function getModuleQuiz() {
  const cur = getActiveCurriculum();
  const mod = cur.find(m => m.id === MODULE_ID);
  return mod ? mod.quiz : (typeof MODULE_QUIZ !== 'undefined' ? MODULE_QUIZ : []);
}

// ===== APPLY LANGUAGE TO MODULE PAGE =====
// Called on load and on lang switch. Updates hero, dynamic content, and DE HTML visibility.
function applyModuleLang() {
  updateModuleHero();
  renderDynamicContent();
  toggleGermanStaticContent();
}

function updateModuleHero() {
  const mod = getActiveCurriculum().find(m => m.id === MODULE_ID);
  if (!mod) return;
  const titleEl = document.querySelector('.module-hero-title');
  const ledeEl  = document.querySelector('.module-hero-lede');
  if (titleEl && mod.title) titleEl.textContent = mod.title;
  if (ledeEl  && mod.desc)  ledeEl.textContent  = mod.desc;
}

// Hides or shows the static German HTML nodes inside main.module-content.
// "Static" = everything that is not #dynamicContent, .exercise-section, .quiz-section, or a script.
function toggleGermanStaticContent() {
  const main = document.querySelector('main.module-content');
  if (!main) return;
  const hide = getLang() === 'en';
  Array.from(main.children).forEach(function(el) {
    if (el.id === 'dynamicContent') return;
    if (el.classList.contains('exercise-section')) return;
    if (el.classList.contains('quiz-section')) return;
    if (el.tagName === 'SCRIPT') return;
    el.style.display = hide ? 'none' : '';
  });
}

// Supabase-Client lazy laden
let _sbClientPromise = null;
function getSupabaseClient() {
  if (window.sb) return Promise.resolve(window.sb);
  if (_sbClientPromise) return _sbClientPromise;
  _sbClientPromise = new Promise((resolve) => {
    if (window.supabase) {
      window.sb = window.supabase.createClient(_SB_URL, _SB_KEY);
      return resolve(window.sb);
    }
    const s = document.createElement('script');
    s.src = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.min.js';
    s.onload = () => { window.sb = window.supabase.createClient(_SB_URL, _SB_KEY); resolve(window.sb); };
    s.onerror = () => resolve(null);
    document.head.appendChild(s);
  });
  return _sbClientPromise;
}

// Save progress to Supabase (upsert über user_id)
async function saveProgressToSupabase(state) {
  try {
    const sb = await getSupabaseClient();
    if (!sb) return;
    const sess = await sb.auth.getSession();
    const session = sess && sess.data ? sess.data.session : null;
    if (!session || !session.user) return;

    await sb.from('user_progress').upsert({
      user_id:           session.user.id,
      completed_modules: state.completed || [],
      final_passed:      state.finalPassed || false,
      final_score:       state.finalScore  || 0,
      completion_date:   state.completionDate || null
    }, { onConflict: 'user_id' });
  } catch (e) {
    console.warn('Supabase save error (module):', e.message);
  }
}

// Library vorab laden
document.addEventListener('DOMContentLoaded', getSupabaseClient);

// ---------- DYNAMIC CONTENT FROM content.js / content-en.js ----------
function renderDynamicContent() {
  const cur = getActiveCurriculum();
  const mod = cur.find(m => m.id === MODULE_ID);
  if (!mod) return;

  const container = document.getElementById('dynamicContent');
  if (!container) return;

  let html = '';

  // 1. VIDEOS
  if (mod.videos && mod.videos.length > 0) {
    mod.videos.forEach(video => {
      const ytMatch = (video.url || '').match(/(?:embed\/|v=|youtu\.be\/)([A-Za-z0-9_-]{11})/);
      const watchUrl = video.watchUrl || (ytMatch ? `https://www.youtube.com/watch?v=${ytMatch[1]}` : null);
      const thumbUrl = ytMatch ? `https://img.youtube.com/vi/${ytMatch[1]}/hqdefault.jpg` : null;

      if (thumbUrl && watchUrl) {
        html += `
          <div class="video-embed video-link-wrapper">
            <a href="${watchUrl}" target="_blank" rel="noopener" class="video-thumb-link" aria-label="${video.title || 'Video ansehen'}">
              <img src="${thumbUrl}" alt="${video.title || ''}" class="video-thumb">
              <div class="video-play-btn"><svg viewBox="0 0 24 24" width="48" height="48" fill="white"><polygon points="5,3 19,12 5,21"/></svg></div>
            </a>
          </div>`;
      } else {
        html += `
          <div class="video-embed">
            <iframe
              src="${video.url}"
              title="${video.title || ''}"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowfullscreen></iframe>
          </div>`;
      }
      if (video.caption) {
        html += `<div class="video-caption">${video.caption}</div>`;
      }
    });
  }

  // 2. IMAGES
  if (mod.images && mod.images.length > 0) {
    mod.images.forEach(image => {
      html += `<img src="${image.src}" alt="${image.alt || ''}" class="module-image">`;
      if (image.caption) {
        html += `<div class="image-caption">${image.caption}</div>`;
      }
    });
  }

  // 3. EN: inject translated content HTML (hides DE static HTML via toggleGermanStaticContent)
  if (getLang() === 'en' && mod.content && mod.content.trim()) {
    html += mod.content;
  }
  // DE: inject longContent (optional supplemental text)
  else if (getLang() !== 'en' && mod.longContent && mod.longContent.trim() && !mod.longContent.includes('<!-- Hier kannst du')) {
    html += mod.longContent;
  }

  container.innerHTML = html;
}

// Beim Laden der Seite: Sprache anwenden
document.addEventListener('DOMContentLoaded', function() {
  injectModuleLangToggle();
  applyModuleLang();
});

// ---------- QUIZ ENGINE ----------
let currentQuiz = null;

const QUIZ_PROGRESS_KEY = 'ieg-academy-quiz-progress-v1';

function loadQuizProgress() {
  try {
    const saved = localStorage.getItem(QUIZ_PROGRESS_KEY);
    if (saved) return JSON.parse(saved);
  } catch (e) {}
  return {};
}

function saveQuizProgress() {
  if (!currentQuiz) return;
  try {
    const all = loadQuizProgress();
    all[MODULE_ID] = {
      currentIndex: currentQuiz.currentIndex,
      answers: currentQuiz.answers
    };
    localStorage.setItem(QUIZ_PROGRESS_KEY, JSON.stringify(all));
  } catch (e) {}
}

function clearQuizProgress() {
  try {
    const all = loadQuizProgress();
    delete all[MODULE_ID];
    localStorage.setItem(QUIZ_PROGRESS_KEY, JSON.stringify(all));
  } catch (e) {}
}

function startQuiz() {
  const quiz = getModuleQuiz();
  const saved = loadQuizProgress()[MODULE_ID];
  const validSaved = saved
    && Array.isArray(saved.answers)
    && saved.answers.length === quiz.length;

  currentQuiz = {
    moduleId: MODULE_ID,
    questions: quiz,
    currentIndex: validSaved ? saved.currentIndex : 0,
    answers: validSaved ? saved.answers.slice() : new Array(quiz.length).fill(null)
  };

  document.getElementById('quizModal').classList.add('active');
  document.body.style.overflow = 'hidden';
  renderQuizQuestion();
}

function renderQuizQuestion() {
  const q = currentQuiz.questions[currentQuiz.currentIndex];
  const idx = currentQuiz.currentIndex;
  const total = currentQuiz.questions.length;
  const userAnswer = currentQuiz.answers[idx];
  const answered = userAnswer !== null;

  const dotsHtml = currentQuiz.questions.map((_, i) => {
    let cls = 'quiz-dot';
    if (i === idx) cls += ' active';
    else if (currentQuiz.answers[i] !== null) cls += ' done';
    return `<div class="${cls}"></div>`;
  }).join('');

  const optionsHtml = q.options.map((opt, i) => {
    let cls = 'quiz-option';
    if (answered) {
      if (i === q.correct) cls += ' correct';
      else if (i === userAnswer) cls += ' wrong';
    }
    const marker = String.fromCharCode(65 + i);
    return `
      <button class="${cls}" ${answered ? 'disabled' : ''} onclick="answerQuestion(${i})">
        <span class="quiz-option-marker">${marker}</span>
        <span>${opt}</span>
      </button>
    `;
  }).join('');

  const explanationHtml = answered ? `
    <div class="quiz-explanation">
      <strong>${userAnswer === q.correct ? mt('✓ Richtig.', '✓ Correct.') : mt('✗ Nicht ganz.', '✗ Not quite.')}</strong> ${q.explanation}
    </div>
  ` : '';

  const isLast = idx === total - 1;
  const allAnswered = currentQuiz.answers.every(a => a !== null);

  const navHtml = `
    <div class="quiz-nav">
      <button class="btn btn-ghost" onclick="prevQuestion()" ${idx === 0 ? 'disabled style="opacity:0.3"' : ''}>
        ← ${mt('Zurück', 'Back')}
      </button>
      ${answered
        ? (isLast && allAnswered
            ? `<button class="btn btn-primary" onclick="finishQuiz()">${mt('Quiz auswerten →', 'Evaluate quiz →')}</button>`
            : `<button class="btn btn-primary" onclick="nextQuestion()" ${idx === total - 1 ? 'disabled style="opacity:0.5"' : ''}>${mt('Nächste Frage →', 'Next question →')}</button>`)
        : `<span style="color:var(--text-faint);font-size:13px;align-self:center;">${mt('Wählen Sie eine Antwort', 'Select an answer')}</span>`
      }
    </div>
  `;

  document.getElementById('quizModalBody').innerHTML = `
    <div class="quiz-header">
      <div class="quiz-modal-eyebrow">${mt('Modul', 'Module')} ${String(MODULE_ID).padStart(2, '0')} · Quiz</div>
      <div class="quiz-title">${mt('Frage', 'Question')} ${idx + 1} ${mt('von', 'of')} ${total}</div>
      <div class="quiz-subtitle">${total} ${mt('Fragen', 'Questions')} · Pass-Threshold ${PASS_THRESHOLD}%</div>
    </div>
    <div class="quiz-progress">${dotsHtml}</div>
    <div class="quiz-question">${q.q}</div>
    <div class="quiz-options">${optionsHtml}</div>
    ${explanationHtml}
    ${navHtml}
  `;
}

function answerQuestion(optionIndex) {
  currentQuiz.answers[currentQuiz.currentIndex] = optionIndex;
  saveQuizProgress();
  renderQuizQuestion();
}

function nextQuestion() {
  if (currentQuiz.currentIndex < currentQuiz.questions.length - 1) {
    currentQuiz.currentIndex++;
    saveQuizProgress();
    renderQuizQuestion();
  }
}

function prevQuestion() {
  if (currentQuiz.currentIndex > 0) {
    currentQuiz.currentIndex--;
    saveQuizProgress();
    renderQuizQuestion();
  }
}

function finishQuiz() {
  const total = currentQuiz.questions.length;
  let correct = 0;
  currentQuiz.questions.forEach((q, i) => {
    if (currentQuiz.answers[i] === q.correct) correct++;
  });
  const percent = Math.round((correct / total) * 100);
  const passed = percent >= PASS_THRESHOLD;

  clearQuizProgress();

  if (passed) {
    const state = loadState();
    if (!state.completed.includes(MODULE_ID)) state.completed.push(MODULE_ID);
    saveState(state);
    saveProgressToSupabase(state);
  }

  updateNextModuleLock();

  const title = passed ? mt('Modul abgeschlossen', 'Module completed') : mt('Knapp daneben', 'Not quite');
  const msg = passed
    ? mt(
        `Sie haben Modul ${String(MODULE_ID).padStart(2, '0')} erfolgreich abgeschlossen. Das nächste Kapitel ist nun freigeschaltet.`,
        `You have successfully completed Module ${String(MODULE_ID).padStart(2, '0')}. The next chapter is now unlocked.`
      )
    : mt(
        `Sie benötigen mindestens ${PASS_THRESHOLD}% zum Bestehen. Sehen Sie sich das Material noch einmal an und versuchen Sie es erneut.`,
        `You need at least ${PASS_THRESHOLD}% to pass. Review the material and try again.`
      );

  const nextModuleId = MODULE_ID + 1;
  const hasNext = nextModuleId <= 6;

  const actions = passed
    ? (hasNext
        ? `<a href="modul-${String(nextModuleId).padStart(2, '0')}.html" class="btn btn-primary">${mt('Zu Modul', 'Go to Module')} ${String(nextModuleId).padStart(2, '0')} →</a>
           <a href="../index.html#curriculum" class="btn btn-ghost">${mt('Zur Übersicht', 'Overview')}</a>`
        : `<a href="../index.html#certificate" class="btn btn-primary">${mt('Zum Final Examination →', 'To Final Examination →')}</a>
           <a href="../index.html#curriculum" class="btn btn-ghost">${mt('Zur Übersicht', 'Overview')}</a>`)
    : `<button class="btn btn-primary" onclick="restartQuiz()">${mt('Quiz erneut versuchen', 'Try quiz again')}</button>
       <button class="btn btn-ghost" onclick="closeQuiz()">${mt('Material erneut lesen', 'Review material')}</button>`;

  document.getElementById('quizModalBody').innerHTML = `
    <div class="quiz-result">
      <div class="quiz-result-icon ${passed ? 'pass' : 'fail'}">${passed ? '✓' : '!'}</div>
      <div class="quiz-result-title">${title}</div>
      <div class="quiz-result-score">${correct} / ${total} ${mt('richtig', 'correct')} · ${percent}%</div>
      <div class="quiz-result-msg">${msg}</div>
      <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap;">${actions}</div>
    </div>
  `;
}

function restartQuiz() { clearQuizProgress(); startQuiz(); }

function closeQuiz() {
  document.getElementById('quizModal').classList.remove('active');
  document.body.style.overflow = '';
  currentQuiz = null;
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && document.getElementById('quizModal').classList.contains('active')) {
    closeQuiz();
  }
});

// ---------- NÄCHSTES MODUL ERST NACH BESTANDENEM QUIZ FREISCHALTEN ----------
function isCurrentModuleCompleted() {
  const s = loadState();
  return Array.isArray(s.completed) && s.completed.indexOf(MODULE_ID) !== -1;
}

function updateNextModuleLock() {
  const card = document.querySelector('.nav-card-next');
  if (!card) return;
  const threshold = (typeof PASS_THRESHOLD !== 'undefined') ? PASS_THRESHOLD : 70;

  if (isCurrentModuleCompleted()) {
    card.classList.remove('nav-card-locked');
    if (card.dataset.lockedHref) { card.setAttribute('href', card.dataset.lockedHref); delete card.dataset.lockedHref; }
    card.removeAttribute('aria-disabled');
    const hint = card.querySelector('.nav-card-lock-hint');
    if (hint) hint.remove();
  } else {
    card.classList.add('nav-card-locked');
    card.setAttribute('aria-disabled', 'true');
    const href = card.getAttribute('href');
    if (href) { card.dataset.lockedHref = href; card.removeAttribute('href'); }
    if (!card.querySelector('.nav-card-lock-hint')) {
      const hint = document.createElement('div');
      hint.className = 'nav-card-lock-hint';
      hint.textContent = mt(
        '🔒 Erst nach bestandenem Quiz (≥ ' + threshold + ' %)',
        '🔒 Complete the quiz first (≥ ' + threshold + '%)'
      );
      card.appendChild(hint);
    }
  }
}

document.addEventListener('DOMContentLoaded', updateNextModuleLock);

// ---------- EXERCISE SOLUTION TOGGLE ----------
function toggleSolution(btn) {
  btn.classList.toggle('open');
  var sol = btn.nextElementSibling;
  sol.classList.toggle('visible');
  var isOpen = sol.classList.contains('visible');
  var label = btn.getAttribute('data-label-open') || mt('Musterlösung ausblenden', 'Hide solution');
  var labelClosed = btn.getAttribute('data-label-closed') || mt('Musterlösung anzeigen', 'Show solution');
  btn.firstChild.textContent = isOpen ? label + ' ' : labelClosed + ' ';
}
