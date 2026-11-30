/* ===== Tiện ích ===== */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const el = (tag, cls, text) => {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text !== undefined) e.textContent = text;
  return e;
};
const store = {
  get(k, d) { try { const v = JSON.parse(localStorage.getItem(k)); return v === null ? d : v; } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* bỏ qua nếu bị chặn */ } }
};
let lastError = '';

/* ===== Chuyển tab ===== */
function showTab(id) {
  $$('.tab').forEach(t => t.classList.toggle('active', t.id === id));
  $$('#nav button').forEach(b => b.classList.toggle('active', b.dataset.tab === id));
  if (id === 'home') renderProgress();
  window.scrollTo(0, 0);
}
$$('#nav button').forEach(b => b.onclick = () => showTab(b.dataset.tab));
$$('[data-go]').forEach(b => b.onclick = () => showTab(b.dataset.go));

/* ===== Chạy Python bằng Pyodide (tải khi cần dùng lần đầu) ===== */
let pyReady = null;
function getPy() {
  if (!pyReady) {
    pyReady = new Promise((resolve, reject) => {
      const s = document.createElement('script');
      s.src = 'https://cdn.jsdelivr.net/pyodide/v0.26.4/full/pyodide.js';
      s.onload = () => loadPyodide().then(resolve, reject);
      s.onerror = () => { pyReady = null; reject(new Error('Không tải được Python (Pyodide). Hãy kiểm tra kết nối mạng.')); };
      document.head.appendChild(s);
    });
  }
  return pyReady;
}
function cleanError(msg) {
  return msg.trim().split('\n').slice(-4).join('\n');
}
async function runPython(code) {
  const py = await getPy();
  const out = [];
  py.setStdout({ batched: m => out.push(m) });
  py.setStderr({ batched: m => out.push(m) });
  try {
    await py.runPythonAsync(code);
    return { ok: true, output: out.join('\n') };
  } catch (e) {
    return { ok: false, output: out.join('\n'), error: cleanError(e.message) };
  }
}
function makeEditor(code, rows) {
  const ta = el('textarea', 'code');
  ta.value = code; ta.rows = rows || 6; ta.spellcheck = false;
  ta.addEventListener('keydown', e => {
    if (e.key === 'Tab') { e.preventDefault(); ta.setRangeText('    ', ta.selectionStart, ta.selectionEnd, 'end'); }
  });
  return ta;
}
function outputBox() { return el('pre', 'out', '(kết quả sẽ hiện ở đây)'); }
async function runInto(code, box) {
  box.className = 'out';
  box.textContent = 'Đang chạy… (lần đầu cần vài giây để tải Python)';
  let r;
  try { r = await runPython(code); }
  catch (e) { r = { ok: false, output: '', error: e.message }; }
  lastError = r.ok ? '' : r.error;
  if (r.ok) box.textContent = r.output || '(chạy xong, không có gì được in ra)';
  else { box.textContent = (r.output ? r.output + '\n' : '') + r.error; box.classList.add('err'); }
  return r;
}

/* ===== Bài giảng ===== */
function renderLessonList() {
  const done = store.get('lessonsDone', []);
  const box = $('#lessonList'); box.innerHTML = '';
  Object.entries(LEVELS).forEach(([key, label]) => {
    const items = LESSONS.filter(l => l.level === key);
    if (!items.length) return;
    box.appendChild(el('h4', '', label));
    items.forEach(l => {
      const b = el('button', 'item', (done.includes(l.id) ? '✓ ' : '') + l.title);
      b.onclick = () => openLesson(l.id);
      box.appendChild(b);
    });
  });
}
function openLesson(id) {
  const l = LESSONS.find(x => x.id === id);
  if (!l) return;
  showTab('lessons');
  const v = $('#lessonView');
  v.innerHTML = '<h2>' + l.title + '</h2>' + l.html;
  $$('.try', v).forEach(d => {
    const code = l.examples[+d.dataset.i];
    const ta = makeEditor(code, code.split('\n').length + 1);
    const out = outputBox();
    const btn = el('button', 'btn', '▶ Chạy thử');
    btn.onclick = () => runInto(ta.value, out);
    d.append(ta, btn, out);
  });
  const isDone = store.get('lessonsDone', []).includes(id);
  const mark = el('button', 'btn primary', isDone ? '✓ Đã học' : 'Đánh dấu đã học');
  mark.onclick = () => {
    const d = store.get('lessonsDone', []);
    if (!d.includes(id)) d.push(id);
    store.set('lessonsDone', d);
    mark.textContent = '✓ Đã học';
    renderLessonList();
  };
  v.appendChild(mark);
}

/* ===== Thực hành ===== */
let curEx = null;
function renderExList() {
  const done = store.get('exDone', []);
  const box = $('#exList'); box.innerHTML = '';
  Object.entries(LEVELS).forEach(([key, label]) => {
    const items = EXERCISES.filter(x => x.level === key);
    if (!items.length) return;
    box.appendChild(el('h4', '', label));
    items.forEach(x => {
      const b = el('button', 'item', (done.includes(x.id) ? '✓ ' : '') + x.title);
      b.onclick = () => openExercise(x.id);
      box.appendChild(b);
    });
  });
}
function openExercise(id) {
  curEx = EXERCISES.find(x => x.id === id);
  const v = $('#exView'); v.innerHTML = '';
  v.append(el('h2', '', curEx.title), el('span', 'tag', LEVELS[curEx.level]), el('p', '', curEx.description));
  const ta = makeEditor(store.get('draft:' + id, curEx.starter), 10);
  ta.oninput = () => store.set('draft:' + id, ta.value);
  const row = el('div', 'row');
  const run = el('button', 'btn', '▶ Chạy');
  const grade = el('button', 'btn primary', '✔ Chấm bài');
  const hint = el('button', 'btn', '💡 Gợi ý');
  const sol = el('button', 'btn', 'Xem lời giải');
  const ask = el('button', 'btn', '🤖 Hỏi trợ lý');
  row.append(run, grade, hint, sol, ask);
  const out = outputBox(), res = el('div', 'results'), extra = el('div');
  run.onclick = () => runInto(ta.value, out);
  grade.onclick = () => gradeExercise(ta.value, res);
  hint.onclick = () => { extra.textContent = '💡 ' + curEx.hint; };
  sol.onclick = () => {
    if (!confirm('Bạn đã thử hết sức chưa? Xem lời giải nhé?')) return;
    extra.innerHTML = '';
    extra.append(el('b', '', 'Lời giải tham khảo:'), el('pre', 'out', curEx.solution));
  };
  ask.onclick = () => askAssistant('Mình đang làm bài "' + curEx.title + '", nhờ trợ lý xem giúp.', { code: ta.value, error: lastError });
  v.append(ta, row, out, res, extra);
}
async function gradeExercise(code, res) {
  res.textContent = 'Đang chấm… (lần đầu cần vài giây để tải Python)';
  let py;
  try { py = await getPy(); } catch (e) { res.textContent = e.message; return; }
  const ns = py.globals.get('dict')();
  py.setStdout({ batched: () => {} });
  try {
    await py.runPythonAsync(code, { globals: ns });
  } catch (e) {
    lastError = cleanError(e.message);
    res.innerHTML = '';
    res.append(el('b', '', '❌ Code của bạn bị lỗi:'), el('pre', 'out err', lastError));
    ns.destroy();
    return;
  }
  let pass = 0;
  const list = el('ul');
  for (const t of curEx.tests) {
    let got, ok = false;
    try { got = py.runPython('repr(' + t.call + ')', { globals: ns }); ok = (got === t.expected); }
    catch (e) { got = 'Lỗi: ' + cleanError(e.message).split('\n').pop(); lastError = cleanError(e.message); }
    if (ok) pass++;
    list.append(el('li', '', (ok ? '✅ ' : '❌ ') + t.call + ' → ' + got + (ok ? '' : '   (mong đợi: ' + t.expected + ')')));
  }
  ns.destroy();
  res.innerHTML = '';
  res.append(el('b', '', 'Đạt ' + pass + '/' + curEx.tests.length + ' test'), list);
  if (pass === curEx.tests.length) {
    const d = store.get('exDone', []);
    if (!d.includes(curEx.id)) { d.push(curEx.id); store.set('exDone', d); }
    renderExList();
    res.append(el('p', '', '🎉 Hoàn thành bài tập!'));
  }
}

/* ===== Ôn tập ===== */
let quiz = { list: [], i: 0, score: 0, full: false };
function renderReview(mode) {
  $$('#reviewTabs button').forEach(b => b.classList.toggle('active', b.dataset.mode === mode));
  const body = $('#reviewBody'); body.innerHTML = '';
  if (mode === 'quiz') startQuiz(QUIZ, true);
  if (mode === 'flash') renderFlash();
  if (mode === 'wrong') {
    const w = store.get('wrongQ', []);
    const list = QUIZ.filter(q => w.includes(q.id));
    if (!list.length) body.appendChild(el('p', 'muted', 'Chưa có câu sai nào – tuyệt vời! 🎉'));
    else startQuiz(list, false);
  }
}
$$('#reviewTabs button').forEach(b => b.onclick = () => renderReview(b.dataset.mode));
function startQuiz(list, full) {
  quiz = { list: [...list].sort(() => Math.random() - 0.5), i: 0, score: 0, full };
  showQ();
}
function showQ() {
  const body = $('#reviewBody'); body.innerHTML = '';
  if (quiz.i >= quiz.list.length) {
    const total = quiz.list.length, pct = Math.round(quiz.score / total * 100);
    if (quiz.full && pct > store.get('quizBest', 0)) store.set('quizBest', pct);
    body.append(el('h3', '', 'Kết quả: ' + quiz.score + '/' + total + ' (' + pct + '%)'));
    const again = el('button', 'btn primary', 'Làm lại');
    again.onclick = () => renderReview('quiz');
    body.append(again);
    return;
  }
  const q = quiz.list[quiz.i];
  body.append(el('div', 'muted', 'Câu ' + (quiz.i + 1) + '/' + quiz.list.length), el('h3', '', q.q));
  const opts = el('div', 'opts'), fb = el('div', 'feedback');
  q.opts.forEach((o, idx) => {
    const b = el('button', 'opt', o);
    b.onclick = () => {
      $$('.opt', opts).forEach(x => x.disabled = true);
      const w = store.get('wrongQ', []);
      if (idx === q.ans) {
        b.classList.add('right'); quiz.score++;
        store.set('wrongQ', w.filter(x => x !== q.id));
        fb.textContent = '✅ Chính xác! ' + q.exp;
      } else {
        b.classList.add('wrong'); opts.children[q.ans].classList.add('right');
        if (!w.includes(q.id)) w.push(q.id);
        store.set('wrongQ', w);
        fb.textContent = '❌ Chưa đúng. ' + q.exp;
      }
      const next = el('button', 'btn primary', quiz.i + 1 >= quiz.list.length ? 'Xem kết quả' : 'Tiếp →');
      next.onclick = () => { quiz.i++; showQ(); };
      body.append(next);
    };
    opts.appendChild(b);
  });
  body.append(opts, fb);
}
let fi = 0, flipped = false;
function renderFlash() {
  const body = $('#reviewBody'); body.innerHTML = '';
  const c = FLASH[fi];
  const card = el('div', 'flash', flipped ? c.a : c.q);
  card.onclick = () => { flipped = !flipped; renderFlash(); };
  const nav = el('div', 'row');
  const p = el('button', 'btn', '← Trước');
  const n = el('button', 'btn', 'Sau →');
  p.onclick = () => { fi = (fi - 1 + FLASH.length) % FLASH.length; flipped = false; renderFlash(); };
  n.onclick = () => { fi = (fi + 1) % FLASH.length; flipped = false; renderFlash(); };
  nav.append(p, el('span', 'muted', (fi + 1) + '/' + FLASH.length + ' – bấm vào thẻ để lật'), n);
  body.append(card, nav);
}

/* ===== Tiến độ ===== */
function renderProgress() {
  const l = store.get('lessonsDone', []).length;
  const e = store.get('exDone', []).length;
  const q = store.get('quizBest', 0);
  const bar = (label, text, pct) =>
    '<div><b>' + label + '</b> <span class="muted">' + text + '</span></div><div class="bar"><div style="width:' + pct + '%"></div></div>';
  $('#progress').innerHTML =
    bar('Bài giảng', l + '/' + LESSONS.length, Math.round(l / LESSONS.length * 100)) +
    bar('Bài tập', e + '/' + EXERCISES.length, Math.round(e / EXERCISES.length * 100)) +
    bar('Điểm trắc nghiệm cao nhất', q + '%', q);
}

/* ===== Khởi động ===== */
renderLessonList();
renderExList();
renderReview('quiz');
renderProgress();
