/* ============================================
   IEG Claude Academy — App Logic v6.0
   ============================================ */

// Login-Check läuft in <head> von index.html

// ===== STATE =====
var STORAGE_KEY = 'ieg-academy-progress-v1';
var state = loadLocalState();
var currentUser = { name: localStorage.getItem('ieg_user_name') || 'User' };
var currentUserId = null;   // Supabase Auth user.id, gesetzt beim App-Start

function loadLocalState() {
  try {
    var s = localStorage.getItem(STORAGE_KEY);
    if (s) return JSON.parse(s);
  } catch (e) {}
  return { completed: [], finalPassed: false, finalScore: 0, userName: '', completionDate: '' };
}

function saveState() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) {}
}

function logout() {
  if (window.sb) { try { window.sb.auth.signOut(); } catch (e) {} } // Supabase-Session beenden
  localStorage.removeItem('ieg_logged_in');
  localStorage.removeItem('ieg_user_name');
  window.location.replace('login.html');
}

function resetProgress() {
  if (!confirm(getLang() === 'en' ? 'Reset all learning progress?' : 'Gesamten Lernfortschritt zurücksetzen?')) return;
  state = { completed: [], finalPassed: false, finalScore: 0, userName: '', completionDate: '' };
  saveState();
  saveProgressToSupabase();   // Reset auch in Supabase persistieren
  renderEverything();
  document.getElementById('curriculum').scrollIntoView({ behavior: 'smooth' });
}

// ===== LANGUAGE =====
var lang = localStorage.getItem('ieg-lang') || 'de';

function getLang() { return lang; }

function setLang(l) {
  lang = l;
  localStorage.setItem('ieg-lang', l);
  renderEverything();
  updateLangToggle();
}

function getCurriculum() {
  return (lang === 'en' && typeof CURRICULUM_EN !== 'undefined') ? CURRICULUM_EN : CURRICULUM;
}

function getFinalExam() {
  return (lang === 'en' && typeof FINAL_EXAM_EN !== 'undefined') ? FINAL_EXAM_EN : FINAL_EXAM;
}

function updateLangToggle() {
  var btn = document.getElementById('langToggleBtn');
  if (btn) btn.textContent = lang === 'en' ? 'DE' : 'EN';
}

function injectLangToggle() {
  if (document.getElementById('langToggleBtn')) return;
  var navRight = document.querySelector('.nav-right');
  if (!navRight) return;
  var btn = document.createElement('button');
  btn.id = 'langToggleBtn';
  btn.className = 'lang-toggle-btn';
  btn.textContent = lang === 'en' ? 'DE' : 'EN';
  btn.onclick = function() { setLang(lang === 'en' ? 'de' : 'en'); };
  navRight.insertBefore(btn, navRight.firstChild);
}

// i18n shorthand: t(german, english)
function t(de, en) { return lang === 'en' ? en : de; }

// ===== LOCKING =====
function isModuleUnlocked(id) {
  if (id === 0) return true;
  return state.completed.indexOf(id - 1) !== -1;
}
function isFinalUnlocked() {
  var cur = getCurriculum();
  for (var i = 0; i < cur.length; i++) {
    if (state.completed.indexOf(cur[i].id) === -1) return false;
  }
  return true;
}
function isModuleCompleted(id) { return state.completed.indexOf(id) !== -1; }

// ===== RENDER MODULES =====
function renderModules() {
  var grid = document.getElementById('modulesGrid');
  if (!grid) return;
  grid.innerHTML = '';

  getCurriculum().forEach(function(mod) {
    var unlocked = isModuleUnlocked(mod.id);
    var completed = isModuleCompleted(mod.id);
    var cls = completed ? 'completed' : (unlocked ? 'unlocked' : 'locked');
    var isNext = unlocked && !completed;

    var icon = completed
      ? '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 13l4 4L19 7"/></svg>'
      : unlocked
        ? '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M13 5l7 7-7 7"/></svg>'
        : '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="11" width="16" height="10" rx="1"/><path d="M8 11V7a4 4 0 1 1 8 0v4"/></svg>';

    var status = completed
      ? t('Abgeschlossen', 'Completed')
      : unlocked
        ? (isNext ? t('▶ Jetzt verfügbar', '▶ Now available') : t('Verfügbar', 'Available'))
        : t('Erst nach Modul ', 'After Module ') + String(mod.id - 1).padStart(2, '0');

    var card = document.createElement('div');
    card.className = 'module-card ' + cls + (isNext ? ' module-next' : '');
    card.innerHTML =
      '<div class="module-header"><div class="module-number">' + mod.number + '</div><div class="module-status-icon ' + cls + '">' + icon + '</div></div>' +
      '<div class="module-meta">' + mod.meta + ' · ' + mod.duration + '</div>' +
      '<div class="module-title">' + mod.title + '</div>' +
      '<div class="module-desc">' + mod.desc + '</div>' +
      '<div class="module-status-bar"><div class="module-status-fill" style="width:' + (completed ? 100 : 0) + '%"></div></div>' +
      '<div class="module-footer"><span class="module-status">' + status + '</span>' +
      (unlocked
        ? '<span class="module-action">' + (completed ? t('Wiederholen', 'Review') : t('Jetzt starten', 'Start now')) + ' <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M13 5l7 7-7 7"/></svg></span>'
        : '<span class="module-action" style="color:var(--text-faint);">🔒 ' + t('Gesperrt', 'Locked') + '</span>') +
      '</div>';

    if (unlocked) (function(mid) { card.onclick = function() { openModule(mid); }; })(mod.id);
    grid.appendChild(card);
  });

  // Final Exam
  var fu = isFinalUnlocked(), fp = state.finalPassed;
  var fc = fp ? 'completed unlocked' : fu ? 'unlocked' : 'locked';
  var fi = fp ? '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 13l4 4L19 7"/></svg>'
    : fu ? '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2L15 9 22 9 17 14 19 21 12 17 5 21 7 14 2 9 9 9Z"/></svg>'
    : '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="11" width="16" height="10" rx="1"/><path d="M8 11V7a4 4 0 1 1 8 0v4"/></svg>';

  var fcard = document.createElement('div');
  fcard.className = 'module-card final-exam ' + fc;
  fcard.innerHTML =
    '<div class="module-header"><div class="module-number">08</div><div class="module-status-icon ' + fc + '">' + fi + '</div></div>' +
    '<div class="module-meta">' + t('Abschlussprüfung · 40 Fragen', 'Final Examination · 40 Questions') + '</div>' +
    '<div class="module-title">' + t('IEG Claude Academy — Abschlussprüfung', 'IEG Claude Academy — Final Examination') + '</div>' +
    '<div class="module-desc">' + t('Das Abschluss-Examen über alle Module. Pass-Threshold: 70 %.', 'The final exam covering all modules. Pass threshold: 70%.') + '</div>' +
    '<div class="module-footer"><span class="module-status">' + (fp ? t('Bestanden', 'Passed') : fu ? t('Verfügbar', 'Available') : t('Alle Module abschließen', 'Complete all modules')) + '</span>' +
    (fu ? '<span class="module-action">' + (fp ? t('Wiederholen', 'Review') : t('Prüfung starten', 'Start exam')) + ' <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M13 5l7 7-7 7"/></svg></span>'
      : '<span class="module-action" style="color:rgba(255,255,255,0.4);">🔒 ' + t('Gesperrt', 'Locked') + '</span>') +
    '</div>';
  if (fu) fcard.onclick = startFinalExam;
  grid.appendChild(fcard);
}

function renderProgress() {
  var cur = getCurriculum();
  var tot = cur.length, c = Math.min(state.completed.length, tot), p = Math.min(Math.round(c / tot * 100), 100);
  var el;
  if ((el = document.getElementById('progressFill'))) el.style.width = p + '%';
  if ((el = document.getElementById('progressText'))) el.textContent = c + t(' von ', ' of ') + tot + t(' Modulen abgeschlossen', ' modules completed');
  if ((el = document.getElementById('progressPercent'))) el.textContent = p + '%';
  if ((el = document.getElementById('navProgress'))) el.textContent = c + '/' + tot;
}

// ===== MODULE =====
function openModule(id) { window.location.href = 'modules/modul-' + String(id).padStart(2, '0') + '.html'; }
function closeModule() { var m = document.getElementById('moduleModal'); if (m) { m.style.display = 'none'; document.body.style.overflow = ''; } }

// ===== QUIZ =====
var currentQuiz = null;

function startQuiz(moduleId, isFinal) {
  var qs = isFinal ? getFinalExam() : getCurriculum().find(function(m) { return m.id === moduleId; }).quiz;
  currentQuiz = {
    moduleId: moduleId, isFinal: !!isFinal, questions: qs, currentIndex: 0,
    answers: new Array(qs.length).fill(null),
    title: isFinal ? t('Abschlussprüfung', 'Final Examination') : t('Modul ', 'Module ') + String(moduleId).padStart(2,'0') + ' · Quiz',
    subtitle: qs.length + t(' Fragen · ', ' Questions · ') + PASS_THRESHOLD + '%'
  };
  var m = document.getElementById('quizModal');
  if (m) { m.style.display = 'flex'; document.body.style.overflow = 'hidden'; }
  renderQuizQuestion();
}

function renderQuizQuestion() {
  var q = currentQuiz.questions[currentQuiz.currentIndex], i = currentQuiz.currentIndex, n = currentQuiz.questions.length;
  var ua = currentQuiz.answers[i], done = ua !== null;

  var dots = currentQuiz.questions.map(function(_, j) {
    return '<div class="quiz-dot' + (j === i ? ' active' : currentQuiz.answers[j] !== null ? ' done' : '') + '"></div>';
  }).join('');

  var opts = q.options.map(function(o, j) {
    var c = 'quiz-option' + (done ? (j === q.correct ? ' correct' : j === ua ? ' wrong' : '') : '');
    return '<button class="' + c + '" ' + (done ? 'disabled' : '') + ' onclick="answerQuestion(' + j + ')"><span class="quiz-option-marker">' + String.fromCharCode(65+j) + '</span><span>' + o + '</span></button>';
  }).join('');

  var expl = done ? '<div class="quiz-explanation"><strong>' + (ua === q.correct ? t('✓ Richtig.', '✓ Correct.') : t('✗ Nicht ganz.', '✗ Not quite.')) + '</strong> ' + q.explanation + '</div>' : '';
  var last = i === n - 1, all = currentQuiz.answers.every(function(a) { return a !== null; });
  var nav = '<div class="quiz-nav"><button class="btn btn-ghost" onclick="prevQuestion()" style="color:var(--text);border:1px solid var(--bone-soft);' + (i === 0 ? 'opacity:.3' : '') + '" ' + (i === 0 ? 'disabled' : '') + '>' + t('← Zurück', '← Back') + '</button>' +
    (done ? (last && all ? '<button class="btn btn-primary" onclick="finishQuiz()">' + t('Auswerten →', 'Evaluate →') + '</button>' : '<button class="btn btn-primary" onclick="nextQuestion()">' + t('Nächste →', 'Next →') + '</button>') : '<span style="color:var(--text-faint);font-size:13px;">' + t('Antwort wählen', 'Select answer') + '</span>') + '</div>';

  var b = document.getElementById('quizModalBody');
  if (b) b.innerHTML = '<div class="quiz-header"><div class="quiz-eyebrow">' + currentQuiz.title + '</div><div class="quiz-title">' + t('Frage ', 'Question ') + (i+1) + t(' von ', ' of ') + n + '</div><div class="quiz-subtitle">' + currentQuiz.subtitle + '</div></div><div class="quiz-progress">' + dots + '</div><div class="quiz-question">' + q.q + '</div><div class="quiz-options">' + opts + '</div>' + expl + nav;
}

function answerQuestion(j) { currentQuiz.answers[currentQuiz.currentIndex] = j; renderQuizQuestion(); }
function nextQuestion() { if (currentQuiz.currentIndex < currentQuiz.questions.length - 1) { currentQuiz.currentIndex++; renderQuizQuestion(); } }
function prevQuestion() { if (currentQuiz.currentIndex > 0) { currentQuiz.currentIndex--; renderQuizQuestion(); } }

function finishQuiz() {
  var tot = currentQuiz.questions.length, c = 0;
  currentQuiz.questions.forEach(function(q, i) { if (currentQuiz.answers[i] === q.correct) c++; });
  var pct = Math.round(c / tot * 100), pass = pct >= PASS_THRESHOLD;

  if (pass) {
    if (currentQuiz.isFinal) {
      state.finalPassed = true;
      state.finalScore = pct;
      // completion_date nur beim ERSTEN bestandenen Final-Quiz setzen
      if (!state.completionDate) state.completionDate = new Date().toISOString();
    }
    else if (state.completed.indexOf(currentQuiz.moduleId) === -1) state.completed.push(currentQuiz.moduleId);
    saveState();
    saveProgressToSupabase();   // Save progress to Supabase (Modul bestanden / Final bestanden)
  }

  var b = document.getElementById('quizModalBody');
  if (b) b.innerHTML = '<div class="quiz-result"><div class="quiz-result-icon ' + (pass ? 'pass' : 'fail') + '">' + (pass ? '✓' : '!') + '</div>' +
    '<div class="quiz-result-title">' + (pass ? (currentQuiz.isFinal ? t('Bestanden!', 'Passed!') : t('Modul abgeschlossen', 'Module completed')) : t('Knapp daneben', 'Not quite')) + '</div>' +
    '<div class="quiz-result-score">' + c + '/' + tot + ' · ' + pct + '%</div>' +
    '<div class="quiz-result-msg">' + (pass ? (currentQuiz.isFinal ? t('Ihr Zertifikat wartet.', 'Your certificate awaits.') : t('Nächstes Kapitel freigeschaltet.', 'Next chapter unlocked.')) : t('Mindestens ', 'Minimum ') + PASS_THRESHOLD + t('% nötig.', '% required.')) + '</div>' +
    '<div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap;">' +
    (pass ? (currentQuiz.isFinal ? '<button class="btn btn-primary" onclick="closeQuiz();showCertificate();">' + t('Zum Zertifikat →', 'To certificate →') + '</button>' : '<button class="btn btn-primary" onclick="closeQuiz();renderEverything();">' + t('Weiter →', 'Continue →') + '</button>')
      : '<button class="btn btn-primary" onclick="restartQuiz()">' + t('Nochmal', 'Try again') + '</button>') + '</div></div>';
}

function restartQuiz() { startQuiz(currentQuiz.moduleId, currentQuiz.isFinal); }
function closeQuiz() {
  // Laufende, noch nicht abgegebene Abschlussprüfung: Stand sichern statt verwerfen
  if (currentQuiz && currentQuiz.isFinal && !currentQuiz.submitted) saveExamState();
  clearExamTimer();
  var m = document.getElementById('quizModal'); if (m) { m.style.display = 'none'; document.body.style.overflow = ''; }
  currentQuiz = null; renderEverything();
}

// ============================================
//  FINAL EXAM — Professioneller Prüfungsmodus
//  Persistenter Zustand, Timer, Frage-Palette,
//  Markierungen, Bestätigung & Auto-Speicherung.
// ============================================

var EXAM_STORAGE_KEY = 'ieg-academy-final-exam-v1';
var FINAL_EXAM_DURATION_SEC = 40 * 60;   // 40 Minuten für 40 Fragen
var examTimerId = null;

// ----- Persistenz -----
function saveExamState() {
  if (!currentQuiz || !currentQuiz.isFinal) return;
  try {
    localStorage.setItem(EXAM_STORAGE_KEY, JSON.stringify({
      started: currentQuiz.started,
      submitted: currentQuiz.submitted,
      currentIndex: currentQuiz.currentIndex,
      answers: currentQuiz.answers,
      flagged: currentQuiz.flagged,
      endsAt: currentQuiz.endsAt,
      durationSec: currentQuiz.durationSec,
      startedAt: currentQuiz.startedAt,
      timeLeft: Math.max(0, Math.round((currentQuiz.endsAt - Date.now()) / 1000)),
      savedAt: Date.now()
    }));
  } catch (e) {}
}
function loadExamState() {
  try { var s = localStorage.getItem(EXAM_STORAGE_KEY); if (s) return JSON.parse(s); } catch (e) {}
  return null;
}
function clearExamState() {
  try { localStorage.removeItem(EXAM_STORAGE_KEY); } catch (e) {}
}

// Bringt ein (ggf. veraltetes) Array auf die korrekte Länge des aktuellen Fragensatzes.
function normalizeExamArray(arr, len, fill) {
  var out = new Array(len);
  for (var i = 0; i < len; i++) {
    out[i] = (arr && i < arr.length && arr[i] !== undefined && arr[i] !== null) ? arr[i] : fill;
  }
  return out;
}

// ----- Timer -----
function clearExamTimer() { if (examTimerId) { clearInterval(examTimerId); examTimerId = null; } }
function startExamTimer() {
  clearExamTimer();                 // verhindert doppelte Intervalle
  examTimerId = setInterval(tickExamTimer, 1000);
  tickExamTimer();
}
function examRemainingSec() {
  if (!currentQuiz) return 0;
  return Math.max(0, Math.round((currentQuiz.endsAt - Date.now()) / 1000));
}
function tickExamTimer() {
  if (!currentQuiz || !currentQuiz.isFinal || currentQuiz.submitted) { clearExamTimer(); return; }
  var remaining = examRemainingSec();
  updateTimerDisplay(remaining);
  if (remaining <= 0) { clearExamTimer(); finishExam(true); }
}
function updateTimerDisplay(sec) {
  var el = document.getElementById('examTimer');
  if (el) el.textContent = formatExamTime(sec);
  var pill = document.getElementById('examTimerPill');
  if (pill) pill.classList.toggle('warn', sec <= 300);   // letzte 5 Minuten hervorheben
}
function formatExamTime(sec) {
  var m = Math.floor(sec / 60), s = sec % 60;
  return (m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s;
}

// ----- Modal-Helfer -----
function openExamModal() {
  var m = document.getElementById('quizModal');
  if (m) { m.style.display = 'flex'; document.body.style.overflow = 'hidden'; }
}

// ----- Einstieg -----
function startFinalExam() {
  if (!isFinalUnlocked()) return;
  if (!state.userName) { state.userName = currentUser.name; saveState(); }
  var saved = loadExamState();
  if (saved && saved.started && !saved.submitted) { resumeExam(saved, false); return; }
  openExamModal();
  renderExamIntro();
}

// Vom Namens-Dialog (optional genutzt) — startet eine frische Prüfung.
function submitName() {
  var inp = document.getElementById('userNameInput'), n = inp ? inp.value.trim() : '';
  if (n.length < 2) { if (inp) inp.style.borderColor = 'var(--rust)'; return; }
  state.userName = n; saveState();
  var nm = document.getElementById('nameModal'); if (nm) { nm.style.display = 'none'; document.body.style.overflow = ''; }
  beginExam();
}

// Frische Prüfung initialisieren
function beginExam() {
  clearExamTimer();
  var exam = getFinalExam();
  var n = exam.length;
  currentQuiz = {
    isFinal: true, started: true, submitted: false,
    questions: exam,
    currentIndex: 0,
    answers: new Array(n).fill(null),
    flagged: new Array(n).fill(false),
    durationSec: FINAL_EXAM_DURATION_SEC,
    startedAt: Date.now(),
    endsAt: Date.now() + FINAL_EXAM_DURATION_SEC * 1000,
    restored: false
  };
  saveExamState();
  openExamModal();
  startExamTimer();
  renderExamQuestion();
}

// Gespeicherten Stand wieder aufnehmen. showBanner=true blendet den Hinweis ein.
function resumeExam(saved, showBanner) {
  clearExamTimer();
  var exam = getFinalExam();
  var n = exam.length;
  currentQuiz = {
    isFinal: true, started: true, submitted: false,
    questions: exam,
    currentIndex: Math.min(Math.max(saved.currentIndex || 0, 0), n - 1),
    answers: normalizeExamArray(saved.answers, n, null),
    flagged: normalizeExamArray(saved.flagged, n, false),
    durationSec: saved.durationSec || FINAL_EXAM_DURATION_SEC,
    startedAt: saved.startedAt || Date.now(),
    endsAt: saved.endsAt || (Date.now() + (saved.timeLeft || FINAL_EXAM_DURATION_SEC) * 1000),
    restored: !!showBanner
  };
  openExamModal();
  if (examRemainingSec() <= 0) { finishExam(true); return; }
  startExamTimer();
  renderExamQuestion();
}

// Beim Laden der Seite: gibt es eine laufende, nicht abgegebene Prüfung? → fortsetzen.
function restoreExamUI() {
  var exam = getFinalExam();
  if (!exam || !exam.length) return;
  var saved = loadExamState();
  if (!saved || !saved.started || saved.submitted) return;
  resumeExam(saved, true);
}

// ----- Interaktionen -----
function selectExamAnswer(j) {
  if (!currentQuiz || currentQuiz.submitted) return;
  currentQuiz.answers[currentQuiz.currentIndex] = j;
  saveExamState();
  renderExamQuestion();
}
function toggleExamFlag() {
  if (!currentQuiz) return;
  var i = currentQuiz.currentIndex;
  currentQuiz.flagged[i] = !currentQuiz.flagged[i];
  saveExamState();
  renderExamQuestion();
}
function examGoto(i) {
  if (!currentQuiz || i < 0 || i >= currentQuiz.questions.length) return;
  currentQuiz.currentIndex = i;
  saveExamState();
  renderExamQuestion();
}
function examNext() { examGoto(currentQuiz.currentIndex + 1); }
function examPrev() { examGoto(currentQuiz.currentIndex - 1); }

// ----- Abgabe -----
function confirmExamSubmit() { renderExamConfirm(); }
function cancelExamSubmit() { renderExamQuestion(); }

function finishExam(auto) {
  clearExamTimer();
  if (!currentQuiz || currentQuiz.submitted) return;
  currentQuiz.submitted = true;

  var tot = currentQuiz.questions.length, c = 0;
  currentQuiz.questions.forEach(function(q, i) { if (currentQuiz.answers[i] === q.correct) c++; });
  var pct = Math.round(c / tot * 100), pass = pct >= PASS_THRESHOLD;

  if (pass) {
    state.finalPassed = true;
    state.finalScore = pct;
    if (!state.completionDate) state.completionDate = new Date().toISOString();
    saveState();
    saveProgressToSupabase();
  } else if (pct > (state.finalScore || 0)) {
    state.finalScore = pct;        // besten Versuch behalten
    saveState();
    saveProgressToSupabase();
  }

  // Abgabe ist abgeschlossen → persistenten Prüfungsstand entfernen
  clearExamState();
  renderExamResult(c, tot, pct, pass, !!auto);
}

function retryExam() { clearExamState(); beginExam(); }

// ----- Rendering -----
function renderExamHtml(html) {
  var b = document.getElementById('quizModalBody');
  if (b) b.innerHTML = html;
}

function renderExamIntro() {
  var exam = getFinalExam();
  var n = exam.length;
  var mins = Math.round(FINAL_EXAM_DURATION_SEC / 60);
  renderExamHtml(
    '<div class="exam-intro">' +
      '<div class="quiz-eyebrow">' + t('Abschlussprüfung', 'Final Examination') + '</div>' +
      '<h2 class="quiz-title" style="text-align:center;">' + t('IEG Claude Academy — Abschlussprüfung', 'IEG Claude Academy — Final Examination') + '</h2>' +
      '<div class="exam-intro-meta">' +
        '<span><strong>' + n + '</strong> ' + t('Fragen', 'Questions') + '</span>' +
        '<span><strong>' + PASS_THRESHOLD + '%</strong> ' + t('zum Bestehen', 'to pass') + '</span>' +
        '<span><strong>' + mins + ' ' + t('Min.', 'min.') + '</strong> ' + t('Bearbeitungszeit', 'Time limit') + '</span>' +
      '</div>' +
      '<div class="exam-intro-rules">' +
        examRule(t('Die Zeit läuft ab dem Start. Bei Ablauf wird die Prüfung automatisch abgegeben.', 'Time starts when you begin. The exam is automatically submitted when time runs out.')) +
        examRule(t('Ihr Fortschritt wird automatisch gespeichert — Sie können die Prüfung jederzeit fortsetzen.', 'Your progress is saved automatically — you can resume the exam at any time.')) +
        examRule(t('Sie können Fragen frei wählen, beantworten, ändern und zur Überprüfung markieren.', 'You can freely navigate questions, change answers, and flag them for review.')) +
        examRule(t('Die Auswertung erfolgt erst nach der endgültigen Abgabe.', 'Results are only shown after final submission.')) +
      '</div>' +
      '<div style="text-align:center;">' +
        '<button class="btn btn-primary" onclick="beginExam()">' + t('Prüfung starten ', 'Start exam ') +
        '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M13 5l7 7-7 7"/></svg></button>' +
      '</div>' +
    '</div>'
  );
}
function examRule(text) {
  return '<div class="exam-intro-rule">' +
    '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" style="flex-shrink:0;color:var(--ieg-blue);margin-top:1px;"><path d="M20 6L9 17l-5-5"/></svg>' +
    '<span>' + text + '</span></div>';
}

function renderExamQuestion() {
  if (!currentQuiz) return;
  var i = currentQuiz.currentIndex, n = currentQuiz.questions.length, q = currentQuiz.questions[i];
  var answeredCount = currentQuiz.answers.filter(function(a) { return a !== null; }).length;
  var remaining = examRemainingSec();
  var pctDone = Math.round(answeredCount / n * 100);

  var head =
    '<div class="exam-head">' +
      '<div class="exam-head-row">' +
        '<div class="exam-head-left">' +
          '<div class="exam-eyebrow">' + t('Abschlussprüfung', 'Final Examination') + '</div>' +
          '<div class="exam-qnum">' + t('Frage ', 'Question ') + '<strong>' + (i + 1) + '</strong> ' + t('von ', 'of ') + n + '</div>' +
        '</div>' +
        '<div class="exam-head-right">' +
          '<div class="exam-answered"><span>' + t('Beantwortet', 'Answered') + '</span><strong>' + answeredCount + ' / ' + n + '</strong></div>' +
          '<div class="exam-timer-pill' + (remaining <= 300 ? ' warn' : '') + '" id="examTimerPill">' +
            '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>' +
            '<span id="examTimer">' + formatExamTime(remaining) + '</span>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div class="exam-progress-line"><div class="exam-progress-line-fill" style="width:' + pctDone + '%"></div></div>' +
    '</div>';

  var banner = currentQuiz.restored
    ? '<div class="exam-restored-banner">' +
        '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" style="flex-shrink:0;"><path d="M21 12a9 9 0 1 1-3-6.7L21 8"/><path d="M21 3v5h-5"/></svg>' +
        '<span>' + t('Dein Prüfungsfortschritt wurde automatisch gespeichert und wiederhergestellt.', 'Your exam progress was automatically saved and restored.') + '</span>' +
      '</div>'
    : '';

  var ua = currentQuiz.answers[i];
  var opts = q.options.map(function(o, j) {
    var cls = 'quiz-option' + (j === ua ? ' selected' : '');
    return '<button class="' + cls + '" onclick="selectExamAnswer(' + j + ')">' +
      '<span class="quiz-option-marker">' + String.fromCharCode(65 + j) + '</span><span>' + o + '</span></button>';
  }).join('');

  var flagged = currentQuiz.flagged[i];
  var flagBtn = '<button class="exam-flag-btn' + (flagged ? ' active' : '') + '" onclick="toggleExamFlag()">' +
    '<svg viewBox="0 0 24 24" width="15" height="15" fill="' + (flagged ? 'currentColor' : 'none') + '" stroke="currentColor" stroke-width="2"><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" y1="22" x2="4" y2="15"/></svg>' +
    (flagged ? t('Markierung entfernen', 'Remove flag') : t('Zur Überprüfung markieren', 'Flag for review')) + '</button>';

  var actions =
    '<div class="exam-actions">' +
      '<button class="btn btn-secondary"' + (i === 0 ? ' disabled' : '') + ' onclick="examPrev()">← ' + t('Zurück', 'Back') + '</button>' +
      '<div class="exam-actions-right">' +
        '<button class="btn btn-secondary"' + (i === n - 1 ? ' disabled' : '') + ' onclick="examNext()">' + t('Weiter', 'Next') + ' →</button>' +
        '<button class="btn btn-primary" onclick="confirmExamSubmit()">' + t('Prüfung abgeben', 'Submit exam') + '</button>' +
      '</div>' +
    '</div>';

  renderExamHtml(
    head + banner +
    '<div class="quiz-question">' + q.q + '</div>' +
    '<div class="quiz-options">' + opts + '</div>' +
    '<div class="exam-flag-row">' + flagBtn + '</div>' +
    actions
  );

  currentQuiz.restored = false;   // Banner nur einmalig zeigen
}

function renderExamConfirm() {
  if (!currentQuiz) return;
  var n = currentQuiz.questions.length;
  var answered = currentQuiz.answers.filter(function(a) { return a !== null; }).length;
  var unanswered = n - answered;
  var flaggedCount = currentQuiz.flagged.filter(Boolean).length;

  var warn = (unanswered > 0 || flaggedCount > 0)
    ? '<div class="exam-confirm-summary">' +
        (unanswered > 0 ? '<div class="exam-confirm-row warn"><strong>' + unanswered + '</strong> ' + (unanswered === 1 ? t('Frage noch unbeantwortet', 'question unanswered') : t('Fragen noch unbeantwortet', 'questions unanswered')) + '</div>' : '') +
        (flaggedCount > 0 ? '<div class="exam-confirm-row"><strong>' + flaggedCount + '</strong> ' + (flaggedCount === 1 ? t('Frage zur Überprüfung markiert', 'question flagged for review') : t('Fragen zur Überprüfung markiert', 'questions flagged for review')) + '</div>' : '') +
      '</div>'
    : '<div class="exam-confirm-summary"><div class="exam-confirm-row ok">' + t('Alle ', 'All ') + n + t(' Fragen beantwortet.', ' questions answered.') + '</div></div>';

  renderExamHtml(
    '<div class="exam-confirm">' +
      '<div class="quiz-eyebrow">' + t('Bestätigung', 'Confirmation') + '</div>' +
      '<h2 class="quiz-title" style="text-align:center;">' + t('Prüfung endgültig abgeben?', 'Submit exam for final grading?') + '</h2>' +
      '<p class="exam-confirm-lede">' + t('Nach der Abgabe kann die Prüfung nicht mehr bearbeitet werden. Die Auswertung erfolgt sofort.', 'After submission the exam cannot be edited. Results will be shown immediately.') + '</p>' +
      warn +
      '<div class="exam-confirm-actions">' +
        '<button class="btn btn-secondary" onclick="cancelExamSubmit()">← ' + t('Zurück zur Prüfung', 'Back to exam') + '</button>' +
        '<button class="btn btn-danger" onclick="finishExam(false)">' + t('Endgültig abgeben', 'Submit final answer') + '</button>' +
      '</div>' +
    '</div>'
  );
}

function renderExamResult(c, tot, pct, pass, auto) {
  renderExamHtml(
    '<div class="quiz-result">' +
      '<div class="quiz-result-icon ' + (pass ? 'pass' : 'fail') + '">' + (pass ? '✓' : '!') + '</div>' +
      '<div class="quiz-result-title">' + (pass ? t('Bestanden!', 'Passed!') : t('Nicht bestanden', 'Not passed')) + '</div>' +
      '<div class="quiz-result-score">' + c + '/' + tot + ' · ' + pct + '%</div>' +
      (auto ? '<div class="exam-result-auto">' + t('Die Bearbeitungszeit ist abgelaufen — die Prüfung wurde automatisch abgegeben.', 'Time ran out — the exam was automatically submitted.') + '</div>' : '') +
      '<div class="quiz-result-msg">' + (pass ? t('Ihr Zertifikat wartet.', 'Your certificate awaits.') : t('Mindestens ', 'Minimum ') + PASS_THRESHOLD + t('% nötig. Sie können die Prüfung erneut versuchen.', '% required. You can retake the exam.')) + '</div>' +
      '<div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap;">' +
        (pass
          ? '<button class="btn btn-primary" onclick="closeQuiz();showCertificate();">' + t('Zum Zertifikat →', 'To certificate →') + '</button>'
          : '<button class="btn btn-primary" onclick="retryExam()">' + t('Erneut versuchen', 'Retry') + '</button>' +
            '<button class="btn btn-secondary" onclick="closeQuiz()">' + t('Schließen', 'Close') + '</button>') +
      '</div>' +
    '</div>'
  );
}

// Warnung beim Verlassen, solange die Prüfung läuft und nicht abgegeben wurde.
function examBeforeUnload(e) {
  if (currentQuiz && currentQuiz.isFinal && currentQuiz.started && !currentQuiz.submitted) {
    saveExamState();          // Stand unmittelbar vor dem Verlassen sichern
    e.preventDefault();
    e.returnValue = '';
    return '';
  }
}
window.addEventListener('beforeunload', examBeforeUnload);

// ===== CERTIFICATE =====
function showCertificate() { var el = document.getElementById('certificate'); if (el) el.scrollIntoView({behavior:'smooth'}); renderCertificate(); }

function renderCertificate() {
  var lo = document.getElementById('certLockedState'), un = document.getElementById('certUnlockedState');
  if (!lo || !un) return;
  if (!state.finalPassed) {
    lo.style.display = 'block'; un.style.display = 'none';
    var s = document.getElementById('certStatus');
    if (s) s.textContent = isFinalUnlocked() ? t('Status: Prüfung verfügbar', 'Status: Exam available') : t('Status: ', 'Status: ') + state.completed.length + '/8 ' + t('Module', 'modules');
    return;
  }
  lo.style.display = 'none'; un.style.display = 'block';
  var d = new Date(state.completionDate || Date.now());
  var ds = d.toLocaleDateString('de-DE', {year:'numeric',month:'long',day:'numeric'});

  // Stable credential ID: generate once, store in state
  if (!state.credentialId) {
    state.credentialId = 'IEG-' + d.getFullYear() + String(d.getMonth()+1).padStart(2,'0') + String(d.getDate()).padStart(2,'0') + '-' + Math.random().toString(36).substr(2,6).toUpperCase();
    saveState(state);
  }
  var cid = state.credentialId;
  // verifyUrl intentionally removed — no public verification endpoint exists

  un.innerHTML =
    '<div class="section-eyebrow">/ Certificate</div>' +
    '<h2 class="section-title">' + t('Ihr Zertifikat', 'Your Certificate') + '</h2>' +
    '<p class="section-lede" style="margin-bottom:48px">' + t('Herzlichen Glückwunsch — laden Sie Ihr persönliches Zertifikat als PDF herunter.', 'Congratulations — download your personal certificate as a PDF.') + '</p>' +
    '<div class="certificate" id="certDoc">' +
      '<div class="cert-corner cert-corner-tl"></div><div class="cert-corner cert-corner-tr"></div>' +
      '<div class="cert-corner cert-corner-bl"></div><div class="cert-corner cert-corner-br"></div>' +
      '<img src="assets/ieg-logo.png" alt="IEG" class="cert-logo-img">' +
      '<div class="cert-issuing-line">IEG Investment Banking Group · Internal Training</div>' +
      '<div class="cert-this-certifies">Hiermit wird bestätigt, dass</div>' +
      '<div class="cert-name">' + esc(state.userName) + '</div>' +
      '<div class="cert-completed">den folgenden Kurs erfolgreich abgeschlossen hat:</div>' +
      '<div class="cert-program">IEG Claude Academy</div>' +
      '<div class="cert-program-sub">Künstliche Intelligenz im Investment Banking · 7 Module · Final Examination</div>' +
      '<div class="cert-meta">' +
        '<div class="cert-meta-item"><div class="cert-meta-label">Abschlussdatum</div><div class="cert-meta-value">' + ds + '</div></div>' +
        '<div class="cert-meta-item"><div class="cert-meta-label">Credential ID</div><div class="cert-meta-value cert-meta-mono">' + cid + '</div></div>' +
        '<div class="cert-meta-item"><div class="cert-meta-label">Ausgestellt von</div><div class="cert-meta-value cert-signature">Stefan Heilmann</div><div class="cert-meta-role">Group CEO, IEG</div></div>' +
      '</div>' +
      '<div class="cert-verify">Credential ID: <span class="cert-meta-mono">' + cid + '</span></div>' +
    '</div>' +
    '<div class="cert-actions">' +
      '<button class="btn btn-primary" onclick="printCertificate()">' +
        '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>' +
        t('Als PDF speichern', 'Save as PDF') +
      '</button>' +
    '</div>';
}

function printCertificate() {
  var cert = document.getElementById('certDoc');
  if (!cert) return;
  var html = cert.outerHTML;
  var win = window.open('', '_blank', 'width=1200,height=800');
  win.document.write('<!DOCTYPE html><html lang="de"><head><meta charset="UTF-8">');
  win.document.write('<base href="' + window.location.origin + window.location.pathname.replace(/\/[^/]*$/, '/') + '">');
  win.document.write('<link rel="preconnect" href="https://fonts.googleapis.com">');
  win.document.write('<link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,300;9..144,400;9..144,500;9..144,600;9..144,700&family=Inter+Tight:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">');
  win.document.write('<link rel="stylesheet" href="styles.css">');
  win.document.write('<style>@page{size:A4 landscape;margin:0}body{margin:0;padding:40px;background:white;display:flex;align-items:center;justify-content:center;min-height:100vh;box-sizing:border-box}.certificate{box-shadow:none!important;border:2px solid #0A1A33;max-width:900px;width:100%}</style>');
  win.document.write('</head><body>' + html + '</body></html>');
  win.document.close();
  win.onload = function() { win.focus(); win.print(); };
}

function esc(s) { return String(s).replace(/[&<>"']/g, function(c) { return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]; }); }

// ===== USER DISPLAY =====
function updateUserDisplay() {
  var el = document.getElementById('userDisplayName');
  if (el) el.textContent = currentUser.name;
  if (!state.userName) { state.userName = currentUser.name; saveState(); }
}

// ===== NAV =====
function setupNavObserver() {
  var secs = ['home','curriculum','team','certificate'];
  var links = document.querySelectorAll('.nav-link');
  var obs = new IntersectionObserver(function(es) {
    es.forEach(function(e) { if (e.isIntersecting) links.forEach(function(l) { l.classList.toggle('active', l.dataset.nav === e.target.id); }); });
  }, { threshold: 0.3, rootMargin: '-80px 0px 0px 0px' });
  secs.forEach(function(id) { var el = document.getElementById(id); if (el) obs.observe(el); });
}

document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape') { var q = document.getElementById('quizModal'); if (q && q.style.display === 'flex') closeQuiz(); }
});

// ===== RENDER =====
function renderEverything() { updateUserDisplay(); renderModules(); renderProgress(); renderCertificate(); updateLangToggle(); }

// ===== SUPABASE PROGRESS SYNC =====
async function loadProgressFromSupabase() {
  if (!window.sb || !currentUserId) return;

  var localCompleted   = Array.isArray(state.completed) ? state.completed.slice() : [];
  var localFinalPassed = !!state.finalPassed;
  var localScore       = state.finalScore || 0;
  var localDate        = state.completionDate || '';

  var res = await window.sb.from('user_progress')
    .select('completed_modules, final_passed, final_score, completion_date')
    .eq('user_id', currentUserId)
    .maybeSingle();

  if (res.error) { console.warn('Supabase load error:', res.error.message); return; }

  var remoteCompleted = [], remoteFinalPassed = false, remoteScore = 0, remoteDate = '';
  if (res.data) {
    remoteCompleted   = Array.isArray(res.data.completed_modules) ? res.data.completed_modules : [];
    remoteFinalPassed = !!res.data.final_passed;
    remoteScore       = res.data.final_score || 0;
    remoteDate        = res.data.completion_date || '';
  }

  var mergedSet = {};
  localCompleted.concat(remoteCompleted).forEach(function(id) { mergedSet[id] = true; });
  var merged = Object.keys(mergedSet).map(Number).sort(function(a, b) { return a - b; });

  state.completed      = merged;
  state.finalPassed    = localFinalPassed || remoteFinalPassed;
  state.finalScore     = Math.max(localScore, remoteScore);
  state.completionDate = remoteDate || localDate || '';
  saveState();

  var localAhead = !res.data
    || merged.length > remoteCompleted.length
    || (state.finalPassed && !remoteFinalPassed)
    || (state.finalScore > remoteScore);
  if (localAhead) await saveProgressToSupabase();
}

async function saveProgressToSupabase() {
  if (!window.sb || !currentUserId) return;
  var res = await window.sb.from('user_progress').upsert({
    user_id: currentUserId,
    completed_modules: state.completed,
    final_passed: state.finalPassed,
    final_score: state.finalScore || 0,
    completion_date: state.completionDate || null
  }, { onConflict: 'user_id' });
  if (res.error) console.warn('Supabase save error:', res.error.message);
}

// ===== START =====
async function initApp() {
  injectLangToggle();           // DE/EN toggle in navbar einsetzen
  renderEverything();           // sofortiges Rendern aus lokalem Cache (schneller First Paint)
  setupNavObserver();
  restoreExamUI();              // laufende Abschlussprüfung nach Reload/Schließen fortsetzen

  if (!window.sb) return;       // kein Supabase verfügbar → reiner localStorage-Modus

  var ures = await window.sb.auth.getUser();
  var user = ures && ures.data ? ures.data.user : null;

  if (user) {
    currentUserId = user.id;
    if (user.user_metadata && user.user_metadata.full_name) {
      currentUser.name = user.user_metadata.full_name;
    }
    await loadProgressFromSupabase();   // Supabase = Source of Truth
    renderEverything();                 // UI mit echten Daten neu rendern
  }
}

initApp();
