/* ================================================
   🥑 Bơ Ôn Tập - Tin học Đại cương
   ================================================ */
(function () {
  'use strict';

  const DATA = window.QUIZ_DATA || [];
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => document.querySelectorAll(s);
  const LETTERS = ['A', 'B', 'C', 'D', 'E', 'F'];
  const TOPIC_STYLE = [
    { icon: '🧠', color: '#3b82f6' },
    { icon: '🔤', color: '#f59e0b' },
    { icon: '📊', color: '#ec4899' },
    { icon: '🧮', color: '#10b981' },
    { icon: '🪟', color: '#8b5cf6' },
    { icon: '📝', color: '#ef4444' },
  ];
  const ALL_STYLE = { icon: '🌈', color: '#ff7a1a' };

  const PRAISE = [
    ['Giỏi quá! 🎉', 'Em Bơ thông minh ghê luôn!'],
    ['Chính xác! 🌟', 'Tuyệt vời, thưởng em 1 ngôi sao!'],
    ['Đúng rồi! 🥳', 'Em Bơ siêu đỉnh!'],
    ['Xuất sắc! 🏅', 'Cứ thế phát huy nha em!'],
    ['Hoan hô! 👏', 'Em làm đúng rồi đó!'],
  ];
  const PRAISE_MASCOT = ['🥳', '🤩', '😻', '🦄', '🐥', '🌟'];
  const ENCOURAGE = [
    ['Ôi, chưa đúng rồi! 🙈', 'Không sao đâu, lần sau em sẽ làm được!'],
    ['Tiếc quá! 😅', 'Cố lên em Bơ ơi, mình xem đáp án đúng nhé!'],
    ['Hụt mất rồi! 🐣', 'Sai là để học thêm mà, cố lên nào!'],
  ];
  const ENCOURAGE_MASCOT = ['🤗', '🐼', '🐻', '🐨'];

  // ---------- Lưu trữ ----------
  const store = {
    get(k, d) { try { const v = localStorage.getItem('bo_' + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem('bo_' + k, JSON.stringify(v)); } catch (e) { } },
  };

  // ---------- Trạng thái ----------
  let selectedTopic = null; // index hoặc 'all'
  let quiz = null;
  let timerId = null;
  let autoTimer = null;
  let soundOn = store.get('sound', true);
  let fontSize = store.get('font', 17);

  // ---------- Tiện ích ----------
  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }
  function fmt(s) {
    let h = escapeHtml(s);
    h = h.replace(/`([^`]+)`/g, '<code>$1</code>');
    h = h.replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>');
    return h;
  }
  function shuffle(a) {
    a = a.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  }
  const pick = (a) => a[Math.floor(Math.random() * a.length)];
  function fmtTime(sec) {
    const h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), s = sec % 60;
    return [h, m, s].map((x) => String(x).padStart(2, '0')).join(':');
  }
  function fmtShort(sec) {
    const m = Math.floor(sec / 60), s = sec % 60;
    return m ? `${m}p${String(s).padStart(2, '0')}` : `${s}s`;
  }
  function toast(msg) {
    const t = $('#toast');
    t.textContent = msg; t.classList.add('show');
    clearTimeout(t._t); t._t = setTimeout(() => t.classList.remove('show'), 1800);
  }
  function topicName(key) { return key === 'all' ? 'Tổng hợp tất cả chuyên đề' : DATA[key].title; }
  function topicStyle(key) { return key === 'all' ? ALL_STYLE : TOPIC_STYLE[key % TOPIC_STYLE.length]; }
  function topicCode(key) { return key === 'all' ? 'BO-ALL' : 'BO0' + (key + 1); }

  // ---------- Âm thanh (WebAudio, không cần file) ----------
  let actx = null;
  function tone(freq, start, dur, type = 'sine', vol = 0.18) {
    if (!soundOn) return;
    try {
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      const o = actx.createOscillator(), g = actx.createGain();
      o.type = type; o.frequency.value = freq;
      const t0 = actx.currentTime + start;
      g.gain.setValueAtTime(0, t0);
      g.gain.linearRampToValueAtTime(vol, t0 + 0.02);
      g.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
      o.connect(g); g.connect(actx.destination);
      o.start(t0); o.stop(t0 + dur + 0.05);
    } catch (e) { }
  }
  const sfx = {
    click: () => tone(660, 0, 0.08, 'triangle', 0.12),
    correct: () => { tone(523, 0, 0.15); tone(659, 0.1, 0.15); tone(784, 0.2, 0.3); },
    wrong: () => { tone(300, 0, 0.2, 'sawtooth', 0.08); tone(220, 0.15, 0.35, 'sawtooth', 0.08); },
    win: () => [523, 659, 784, 1047, 784, 1047].forEach((f, i) => tone(f, i * 0.13, 0.25, 'triangle')),
  };

  // ---------- Pháo giấy ----------
  const cvs = $('#confetti'), ctx = cvs.getContext('2d');
  let parts = [], rafId = null;
  function confetti(n = 80) {
    cvs.width = innerWidth; cvs.height = innerHeight;
    const colors = ['#ff7a1a', '#ffd23f', '#22c55e', '#3b82f6', '#ec4899', '#8b5cf6'];
    for (let i = 0; i < n; i++) {
      parts.push({
        x: innerWidth / 2 + (Math.random() - .5) * 200, y: innerHeight * .55,
        vx: (Math.random() - .5) * 16, vy: -Math.random() * 16 - 6,
        s: Math.random() * 8 + 5, c: pick(colors), r: Math.random() * 6, vr: (Math.random() - .5) * .3, life: 0,
      });
    }
    if (!rafId) loop();
  }
  function loop() {
    ctx.clearRect(0, 0, cvs.width, cvs.height);
    parts.forEach((p) => {
      p.vy += 0.45; p.x += p.vx; p.y += p.vy; p.vx *= 0.99; p.r += p.vr; p.life++;
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.fillStyle = p.c;
      ctx.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2); ctx.restore();
    });
    parts = parts.filter((p) => p.y < cvs.height + 40 && p.life < 300);
    if (parts.length) rafId = requestAnimationFrame(loop);
    else { rafId = null; ctx.clearRect(0, 0, cvs.width, cvs.height); }
  }

  // ---------- Điều hướng ----------
  function showScreen(id) {
    $$('.screen').forEach((s) => s.classList.remove('active'));
    $('#' + id).classList.add('active');
  }
  function showView(id, title) {
    showScreen('screen-home');
    $$('.view').forEach((v) => v.classList.remove('active'));
    $('#view-' + id).classList.add('active');
    $$('.nav-item').forEach((n) => n.classList.toggle('active', n.dataset.nav === (id === 'info' ? 'home' : id === 'topics' ? 'home' : id)));
    $('#btn-home-back').classList.toggle('hidden', id === 'topics');
    $('#topbar-title').textContent = title || 'Bơ Ôn Tập ✨';
    $('#total-stars').textContent = store.get('stars', 0);
    $('.main-panel').scrollTop = 0;
  }

  // ---------- Trang chủ ----------
  function renderTopics() {
    const stats = store.get('stats', {});
    const keys = DATA.map((_, i) => i).concat(['all']);
    $('#topic-grid').innerHTML = keys.map((k) => {
      const st = topicStyle(k);
      const count = k === 'all' ? DATA.reduce((a, t) => a + t.questions.length, 0) : DATA[k].questions.length;
      const s = stats[k] || {};
      const best = s.best != null ? `<span class="chip best">🏆 ${s.best}/10</span>` : '';
      return `<button class="topic-card" data-topic="${k}" style="--c:${st.color}">
        <div class="topic-icon">${st.icon}</div>
        <div class="topic-num">${k === 'all' ? '⭐ Thử thách lớn' : 'Chuyên đề ' + (k + 1)}</div>
        <div class="topic-title">${escapeHtml(topicName(k))}</div>
        <div class="topic-meta"><span class="chip">❓ ${count} câu</span><span class="chip">👥 ${s.plays || 0} lượt</span>${best}</div>
        <div class="progress-mini"><i style="width:${(s.best || 0) * 10}%"></i></div>
      </button>`;
    }).join('');
    $$('.topic-card').forEach((c) => c.addEventListener('click', () => {
      sfx.click();
      const k = c.dataset.topic;
      openInfo(k === 'all' ? 'all' : Number(k));
    }));
  }

  function openInfo(key) {
    selectedTopic = key;
    const stats = store.get('stats', {})[key] || {};
    const count = key === 'all' ? DATA.reduce((a, t) => a + t.questions.length, 0) : DATA[key].questions.length;
    $('#info-emoji').textContent = topicStyle(key).icon;
    $('#info-title').textContent = topicName(key);
    $('#info-code').textContent = topicCode(key);
    $('#info-count').textContent = count;
    $('#info-plays').textContent = (stats.plays || 0) + ' lượt';
    $('#info-best').textContent = stats.best != null ? stats.best + '/10 điểm 🏆' : 'Chưa có';
    const opts = store.get('opts', {});
    if (opts.sq != null) $('#opt-shuffle-q').checked = opts.sq;
    if (opts.sa != null) $('#opt-shuffle-a').checked = opts.sa;
    if (opts.auto != null) $('#opt-auto').checked = opts.auto;
    showView('info', 'Chuẩn bị luyện tập 🎒');
  }

  // ---------- Bắt đầu làm bài ----------
  function buildQuestions(key) {
    const list = [];
    const topics = key === 'all' ? DATA.map((_, i) => i) : [key];
    topics.forEach((ti) => DATA[ti].questions.forEach((q, qi) => list.push({ ...q, topic: ti, id: ti + '-' + qi })));
    return list;
  }

  function startQuiz(questions, opts) {
    opts = opts || {
      sq: $('#opt-shuffle-q').checked,
      sa: $('#opt-shuffle-a').checked,
      auto: $('#opt-auto').checked,
    };
    store.set('opts', opts);
    let qs = opts.sq ? shuffle(questions) : questions.slice();
    qs = qs.map((q) => {
      let order = q.options.map((_, i) => i);
      if (opts.sa) order = shuffle(order);
      return { ...q, order, picked: null, status: null, flag: false };
    });
    quiz = { key: selectedTopic, source: questions, qs, idx: 0, opts, start: Date.now(), checked: false, streak: 0, best: 0 };
    showScreen('screen-quiz');
    renderDots();
    renderQuestion();
    clearInterval(timerId);
    timerId = setInterval(() => { $('#timer').textContent = fmtTime(Math.floor((Date.now() - quiz.start) / 1000)); }, 1000);
    $('#timer').textContent = '00:00:00';
    updateStreak();
  }

  function renderDots() {
    $('#dots').innerHTML = quiz.qs.map((_, i) => `<button class="dot" data-i="${i}" title="Câu ${i + 1}"></button>`).join('');
    $$('#dots .dot').forEach((d) => d.addEventListener('click', () => goTo(Number(d.dataset.i))));
    $('#q-total').textContent = quiz.qs.length;
  }
  function updateDots() {
    $$('#dots .dot').forEach((d, i) => {
      const q = quiz.qs[i];
      d.className = 'dot' + (i === quiz.idx ? ' current' : '') + (q.status ? ' ' + q.status : '') + (q.flag ? ' flag' : '');
    });
    const cur = $('#dots .dot.current');
    if (cur) cur.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
  }

  function renderQuestion() {
    clearTimeout(autoTimer);
    const q = quiz.qs[quiz.idx];
    quiz.checked = !!q.status;
    const card = $('#question-card');
    card.classList.remove('out', 'shake');
    void card.offsetWidth;
    card.style.animation = 'none'; void card.offsetWidth; card.style.animation = '';

    $('#q-number').textContent = 'Câu ' + (quiz.idx + 1);
    $('#q-topic').textContent = topicStyle(q.topic).icon + ' ' + DATA[q.topic].title;
    $('#q-flag').classList.toggle('hidden', !q.flag);
    $('#btn-flag').classList.toggle('on', q.flag);
    $('#q-text').innerHTML = fmt(q.question);
    $('#answers').innerHTML = q.order.map((oi, pos) =>
      `<button class="answer" data-pos="${pos}"><span class="letter">${LETTERS[pos]}</span><span class="text">${fmt(q.options[oi])}</span></button>`
    ).join('');
    $$('#answers .answer').forEach((b) => b.addEventListener('click', () => selectAnswer(Number(b.dataset.pos))));
    $('#feedback').classList.add('hidden');
    $('#q-current').textContent = quiz.idx + 1;

    if (q.status) showResultState(q, false);
    else {
      if (q.picked != null) markSelected(q.picked);
      setCheckBtn();
    }
    updateDots();
    $('#quiz-body').scrollTop = 0;
  }

  function markSelected(pos) {
    $$('#answers .answer').forEach((b, i) => b.classList.toggle('selected', i === pos));
  }

  function selectAnswer(pos) {
    const q = quiz.qs[quiz.idx];
    if (quiz.checked || pos >= q.order.length) return;
    q.picked = pos;
    sfx.click();
    markSelected(pos);
    setCheckBtn();
  }

  function setCheckBtn() {
    const q = quiz.qs[quiz.idx];
    const btn = $('#btn-check');
    const last = quiz.idx === quiz.qs.length - 1;
    if (quiz.checked) {
      btn.disabled = false;
      btn.classList.add('next');
      btn.textContent = allDone() ? 'Xem kết quả 🏆' : (last ? 'Câu chưa làm ›' : 'Câu tiếp theo ›');
    } else {
      btn.classList.remove('next');
      btn.textContent = 'Kiểm tra';
      btn.disabled = q.picked == null;
    }
  }

  const allDone = () => quiz.qs.every((q) => q.status);

  function check() {
    const q = quiz.qs[quiz.idx];
    if (quiz.checked || q.picked == null) return;
    const ok = q.order[q.picked] === q.answer;
    q.status = ok ? 'ok' : 'bad';
    if (ok) {
      quiz.streak++; quiz.best = Math.max(quiz.best, quiz.streak);
      store.set('stars', store.get('stars', 0) + 1);
      sfx.correct();
      confetti(quiz.streak % 5 === 0 ? 160 : 60);
      if (quiz.streak % 5 === 0) toast(`🔥 Wow! ${quiz.streak} câu đúng liên tiếp!`);
    } else {
      quiz.streak = 0;
      sfx.wrong();
      $('#question-card').classList.add('shake');
    }
    updateStreak();
    showResultState(q, true);
  }

  function skip() {
    const q = quiz.qs[quiz.idx];
    if (quiz.checked) { next(); return; }
    q.status = 'skip'; q.picked = null;
    quiz.streak = 0; updateStreak();
    showResultState(q, true);
  }

  function showResultState(q, fresh) {
    quiz.checked = true;
    const correctPos = q.order.indexOf(q.answer);
    $$('#answers .answer').forEach((b, i) => {
      b.disabled = true;
      b.classList.remove('selected');
      if (i === correctPos) b.classList.add('correct');
      else if (i === q.picked) b.classList.add('wrong');
      else b.classList.add('dim');
    });
    const fb = $('#feedback');
    fb.classList.remove('hidden', 'ok', 'bad', 'skip');
    let title, msg, mascot;
    if (q.status === 'ok') {
      [title, msg] = pick(PRAISE); mascot = pick(PRAISE_MASCOT); fb.classList.add('ok');
    } else if (q.status === 'bad') {
      [title, msg] = pick(ENCOURAGE); mascot = pick(ENCOURAGE_MASCOT); fb.classList.add('bad');
      msg += ` Đáp án đúng là <b>${LETTERS[correctPos]}</b>.`;
    } else {
      title = 'Đã bỏ qua ⏭️'; msg = `Đáp án đúng là <b>${LETTERS[correctPos]}</b>. Em nhớ nhé!`; mascot = '🦉'; fb.classList.add('skip');
    }
    $('#fb-title').textContent = title;
    $('#fb-msg').innerHTML = msg;
    $('#fb-mascot').textContent = mascot;
    const note = $('#fb-note');
    if (q.note) { note.innerHTML = '💡 ' + fmt(q.note); note.classList.remove('hidden'); } else note.classList.add('hidden');
    setCheckBtn();
    updateDots();

    const bar = $('#auto-bar');
    bar.classList.add('hidden'); bar.classList.remove('run');
    if (fresh && quiz.opts.auto) {
      const dur = q.status === 'ok' ? 1800 : (q.note ? 5000 : 3500);
      bar.style.setProperty('--dur', dur + 'ms');
      bar.classList.remove('hidden'); void bar.offsetWidth; bar.classList.add('run');
      autoTimer = setTimeout(next, dur);
    }
    setTimeout(() => fb.scrollIntoView({ block: 'nearest', behavior: 'smooth' }), 50);
  }

  function next() {
    clearTimeout(autoTimer);
    if (allDone()) { finish(); return; }
    // tìm câu chưa làm tiếp theo
    let i = quiz.idx;
    for (let s = 1; s <= quiz.qs.length; s++) {
      const j = (quiz.idx + s) % quiz.qs.length;
      if (!quiz.qs[j].status) { i = j; break; }
    }
    goTo(i, true);
  }

  function goTo(i, animate) {
    if (i < 0 || i >= quiz.qs.length) return;
    clearTimeout(autoTimer);
    if (animate) {
      $('#question-card').classList.add('out');
      setTimeout(() => { quiz.idx = i; renderQuestion(); }, 220);
    } else { quiz.idx = i; renderQuestion(); }
  }

  function updateStreak() {
    const el = $('#streak');
    el.textContent = '🔥 ' + quiz.streak;
    el.classList.remove('hot'); void el.offsetWidth;
    if (quiz.streak > 0) el.classList.add('hot');
  }

  // ---------- Kết thúc ----------
  function finish() {
    clearInterval(timerId); clearTimeout(autoTimer);
    const total = quiz.qs.length;
    const correct = quiz.qs.filter((q) => q.status === 'ok').length;
    const wrong = quiz.qs.filter((q) => q.status === 'bad').length;
    const skipped = quiz.qs.filter((q) => q.status === 'skip').length;
    const secs = Math.floor((Date.now() - quiz.start) / 1000);
    const score = Math.round((correct / total) * 100) / 10;

    // thống kê
    const stats = store.get('stats', {});
    const s = stats[quiz.key] || { plays: 0, best: null };
    s.plays++;
    if (quiz.source.length === buildQuestions(quiz.key).length) s.best = s.best == null ? score : Math.max(s.best, score);
    stats[quiz.key] = s; store.set('stats', stats);
    const hist = store.get('history', []);
    hist.unshift({ key: quiz.key, title: topicName(quiz.key), score, correct, total, secs, at: Date.now() });
    store.set('history', hist.slice(0, 50));

    const starN = score >= 9 ? 3 : score >= 7 ? 2 : score >= 5 ? 1 : 0;
    const msgs = [
      ['💪', 'Cố gắng thêm chút nữa nhé em Bơ!'],
      ['🙂', 'Khá lắm em Bơ ơi!'],
      ['😄', 'Giỏi lắm em Bơ!'],
      ['🏆', 'Xuất sắc! Em Bơ là siêu sao!'],
    ];
    $('#result-mascot').textContent = msgs[starN][0];
    $('#result-title').textContent = msgs[starN][1];
    $('#result-stars').innerHTML = [0, 1, 2].map((i) => `<span class="${i < starN ? '' : 'off'}" style="animation-delay:${0.2 + i * 0.25}s">⭐</span>`).join('');
    $('#result-score').textContent = score;
    $('#r-correct').textContent = correct;
    $('#r-wrong').textContent = wrong;
    $('#r-skip').textContent = skipped;
    $('#r-time').textContent = fmtShort(secs);
    const wrongs = quiz.qs.filter((q) => q.status !== 'ok');
    $('#btn-retry-wrong').classList.toggle('hidden', !wrongs.length);
    $('#review-box').classList.toggle('hidden', !wrongs.length);
    $('#review-box').open = false;
    $('#review-list').innerHTML = wrongs.map((q) => {
      const you = q.picked != null ? q.options[q.order[q.picked]] : '(bỏ qua)';
      return `<div class="review-item"><div class="rq">${fmt(q.question)}</div>
        <div class="ra you">❌ Em chọn: ${fmt(you)}</div>
        <div class="ra right">✅ Đáp án đúng: ${fmt(q.options[q.answer])}</div></div>`;
    }).join('');

    showScreen('screen-result');
    if (starN >= 1) { sfx.win(); confetti(220); setTimeout(() => confetti(150), 600); }
  }

  // ---------- Lịch sử ----------
  function renderHistory() {
    const hist = store.get('history', []);
    $('#history-list').innerHTML = hist.length ? hist.map((h) => {
      const d = new Date(h.at);
      return `<div class="history-item"><div class="h-score">${h.score}</div>
        <div class="h-info"><div class="h-title">${topicStyle(h.key).icon} ${escapeHtml(h.title)}</div>
        <div class="h-sub">✅ ${h.correct}/${h.total} câu · ⏱️ ${fmtShort(h.secs)} · 📅 ${d.toLocaleString('vi-VN')}</div></div></div>`;
    }).join('') : '<div class="empty">🐣 Em Bơ chưa làm bài nào. Bắt đầu thôi nào!</div>';
    showView('history', 'Lịch sử làm bài 📋');
  }

  // ---------- Sự kiện ----------
  $$('.nav-item').forEach((n) => n.addEventListener('click', () => {
    sfx.click();
    if (n.dataset.nav === 'home') { renderTopics(); showView('topics'); }
    if (n.dataset.nav === 'history') renderHistory();
    if (n.dataset.nav === 'help') showView('help', 'Hướng dẫn 📖');
  }));
  $('#btn-home-back').addEventListener('click', () => { renderTopics(); showView('topics'); });
  $('#btn-start').addEventListener('click', () => { sfx.click(); startQuiz(buildQuestions(selectedTopic)); });
  $('#btn-info-history').addEventListener('click', renderHistory);
  $('#btn-clear-history').addEventListener('click', () => {
    if (confirm('Em có chắc muốn xoá hết lịch sử không?')) { store.set('history', []); store.set('stats', {}); renderHistory(); }
  });

  $('#btn-check').addEventListener('click', () => (quiz.checked ? next() : check()));
  $('#btn-quiz-back').addEventListener('click', () => {
    const done = quiz.qs.filter((q) => q.status).length;
    if (done && !allDone() && !confirm('Em Bơ muốn dừng lại và nộp bài chứ?\n(Bấm "Huỷ" để làm tiếp)')) return;
    if (done) finish(); else { clearInterval(timerId); clearTimeout(autoTimer); openInfo(selectedTopic); }
  });
  $('#btn-restart').addEventListener('click', () => {
    if (confirm('Làm lại từ đầu nhé?')) startQuiz(quiz.source, quiz.opts);
  });
  $('#btn-flag').addEventListener('click', () => {
    const q = quiz.qs[quiz.idx]; q.flag = !q.flag;
    $('#q-flag').classList.toggle('hidden', !q.flag);
    $('#btn-flag').classList.toggle('on', q.flag);
    updateDots();
  });
  function applyFont() { document.documentElement.style.setProperty('--font-size', fontSize + 'px'); store.set('font', fontSize); }
  $('#btn-zoom-in').addEventListener('click', () => { fontSize = Math.min(26, fontSize + 1); applyFont(); });
  $('#btn-zoom-out').addEventListener('click', () => { fontSize = Math.max(13, fontSize - 1); applyFont(); });
  function applySound() { $('#btn-sound').textContent = soundOn ? '🔊' : '🔇'; store.set('sound', soundOn); }
  $('#btn-sound').addEventListener('click', () => { soundOn = !soundOn; applySound(); });
  $('#btn-full').addEventListener('click', () => {
    if (!document.fullscreenElement) document.documentElement.requestFullscreen && document.documentElement.requestFullscreen();
    else document.exitFullscreen && document.exitFullscreen();
  });
  $('#btn-close-shortcuts').addEventListener('click', () => { $('#shortcuts').classList.add('hidden'); store.set('hideSc', true); });
  if (store.get('hideSc', false)) $('#shortcuts').classList.add('hidden');

  $('#btn-retry-wrong').addEventListener('click', () => {
    const wrongs = quiz.qs.filter((q) => q.status !== 'ok').map(({ order, picked, status, flag, ...q }) => q);
    startQuiz(wrongs, quiz.opts);
  });
  $('#btn-retry-all').addEventListener('click', () => startQuiz(buildQuestions(quiz.key), quiz.opts));
  $('#btn-result-home').addEventListener('click', () => { renderTopics(); showView('topics'); });

  document.addEventListener('keydown', (e) => {
    if (!$('#screen-quiz').classList.contains('active') || !quiz) return;
    if (e.ctrlKey || e.altKey || e.metaKey) return;
    const k = e.key;
    if (k >= '1' && k <= '4') selectAnswer(Number(k) - 1);
    else if ('aAbBcCdD'.includes(k) && k.length === 1) selectAnswer('abcd'.indexOf(k.toLowerCase()));
    else if (k === 'Enter') { e.preventDefault(); quiz.checked ? next() : check(); }
    else if (k === 'Escape') skip();
    else if (k === 'ArrowRight') goTo(quiz.idx + 1);
    else if (k === 'ArrowLeft') goTo(quiz.idx - 1);
  });

  // ---------- Khởi động ----------
  applyFont(); applySound();
  if (!DATA.length) {
    $('#topic-grid').innerHTML = '<div class="empty">😢 Không tìm thấy dữ liệu câu hỏi (js/questions.js).</div>';
  }
  renderTopics();
  showView('topics');
})();
