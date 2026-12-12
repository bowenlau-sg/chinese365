// Chinese365 Advanced Controller
(function () {
  const ADV_STORAGE_KEY = 'chinese365_adv_progress_v1';
  const advState = {
    themeFilter: 'all',
    searchQuery: '',
    completedEps: [],
    favoriteEps: [],
    currentEpId: null,
    epData: null,
    activeTab: 'notes',
    blindMode: false,
    speechRate: 1.0,
    quizIndex: 0,
    quizScore: 0,
    quizAnswered: false,
    mouthSide: 'left',
    mouthTimer: null,
    selectedPhraseId: null,
    isRecording: false,
    userAudioUrl: null,
    recSeconds: 0,
    activeStoryId: 'st_playlist'
  };

  let activeAudio = null;
  let mediaRecorder = null;
  let audioChunks = [];
  let audioStream = null;
  let timerInterval = null;

  function loadAdvProgress() {
    try {
      const raw = localStorage.getItem(ADV_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        advState.completedEps = Array.isArray(parsed.completedEps) ? parsed.completedEps : [];
        advState.favoriteEps = Array.isArray(parsed.favoriteEps) ? parsed.favoriteEps : [];
      }
    } catch (e) {}
  }

  function saveAdvProgress() {
    try {
      localStorage.setItem(ADV_STORAGE_KEY, JSON.stringify({
        completedEps: advState.completedEps,
        favoriteEps: advState.favoriteEps
      }));
    } catch (e) {}
  }

  function playAdvAudio(src, fallbackText, onEnd = null) {
    if (activeAudio) {
      activeAudio.pause();
      activeAudio = null;
    }
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();

    if (src && src.trim() !== '') {
      const audio = new Audio(src);
      audio.playbackRate = advState.speechRate;
      activeAudio = audio;
      if (onEnd) audio.onended = onEnd;
      audio.onerror = () => speakFallback(fallbackText, onEnd);
      audio.play().catch(() => speakFallback(fallbackText, onEnd));
      return;
    }
    speakFallback(fallbackText, onEnd);
  }

  function speakFallback(text, onEnd = null) {
    if (!('speechSynthesis' in window) || !text) {
      if (onEnd) onEnd();
      return;
    }
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'zh-CN';
    u.rate = advState.speechRate;
    const voices = window.speechSynthesis.getVoices();
    const v = voices.find(x => x.lang.toLowerCase().includes('zh-cn')) ||
              voices.find(x => x.lang.toLowerCase().startsWith('zh') && !x.lang.toLowerCase().includes('hk'));
    if (v) u.voice = v;
    if (onEnd) u.onend = onEnd;
    u.onerror = () => { if (onEnd) onEnd(); };
    window.speechSynthesis.speak(u);
  }

  function stopAdvMouthAnim() {
    if (advState.mouthTimer) {
      clearInterval(advState.mouthTimer);
      advState.mouthTimer = null;
    }
  }

  function enterAdvancedMode() {
    if (typeof stopMouthAnimation === 'function') stopMouthAnimation();
    document.getElementById('dashboard-view').classList.add('hidden');
    document.getElementById('lesson-view').classList.add('hidden');
    document.getElementById('advanced-view').classList.remove('hidden');
    showAdvDashboard();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function exitAdvancedMode() {
    stopAdvMouthAnim();
    document.getElementById('advanced-view').classList.add('hidden');
    document.getElementById('lesson-view').classList.add('hidden');
    document.getElementById('dashboard-view').classList.remove('hidden');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function showAdvDashboard() {
    stopAdvMouthAnim();
    document.getElementById('adv-player-wrap').classList.add('hidden');
    document.getElementById('adv-dash-wrap').classList.remove('hidden');
    renderAdvDashboard();
  }

  function renderAdvDashboard() {
    const manifest = window.CHINESE365_ADV_MANIFEST || [];
    const themes = window.CHINESE365_ADV_THEMES || [];
    const total = manifest.length || 12;
    const done = advState.completedEps.length;
    const pct = Math.round((done / total) * 100);

    document.getElementById('adv-progress-text').textContent = `${done} / ${total} 集 (${pct}%)`;
    document.getElementById('adv-progress-bar').style.width = `${pct}%`;
    document.getElementById('adv-fav-count').textContent = `⭐ 已收藏：${advState.favoriteEps.length} 集`;

    const tabsEl = document.getElementById('adv-theme-tabs');
    const allTabs = [...themes, { id: 'stories', label: '🎧 聽故事學普通話（YouTube）' }];
    tabsEl.innerHTML = allTabs.map(t => {
      const active = t.id === advState.themeFilter;
      const cls = t.id === 'stories'
        ? (active ? 'bg-rose-600 text-white shadow-sm' : 'bg-rose-50 text-rose-700 hover:bg-rose-100 border border-rose-200')
        : (active ? 'bg-amber-600 text-white shadow-sm' : 'bg-slate-100 text-slate-600 hover:bg-slate-200');
      return `<button type="button" data-theme="${t.id}" class="adv-theme-btn px-3 py-1.5 rounded-xl text-xs font-semibold transition ${cls}">${t.label}</button>`;
    }).join('');

    tabsEl.querySelectorAll('.adv-theme-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        advState.themeFilter = btn.dataset.theme;
        renderAdvDashboard();
      });
    });

    const gridWrap = document.getElementById('adv-episodes-grid');
    const storiesWrap = document.getElementById('adv-stories-wrap');

    if (advState.themeFilter === 'stories') {
      gridWrap.classList.add('hidden');
      storiesWrap.classList.remove('hidden');
      renderStoriesTheater();
      return;
    }

    storiesWrap.classList.add('hidden');
    gridWrap.classList.remove('hidden');

    const q = advState.searchQuery.trim().toLowerCase();
    const filtered = manifest.filter(m => {
      if (advState.themeFilter !== 'all' && m.theme !== advState.themeFilter) return false;
      if (q) {
        const hay = `${m.ep} ${m.title} ${m.focus}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (filtered.length === 0) {
      gridWrap.innerHTML = `<div class="col-span-full text-center py-10 bg-white rounded-2xl border border-slate-200 text-slate-500 text-sm">沒有符合搜尋的進階集數，試下清除關鍵字！</div>`;
      return;
    }

    gridWrap.innerHTML = filtered.map(m => {
      const isDone = advState.completedEps.includes(m.id);
      const isFav = advState.favoriteEps.includes(m.id);
      return `
        <div class="bg-white rounded-2xl border ${isDone ? 'border-emerald-200 bg-emerald-50/20' : 'border-amber-100'} p-4 shadow-sm hover:shadow-md transition flex flex-col justify-between gap-3">
          <div>
            <div class="flex items-center justify-between gap-2 mb-2">
              <div class="flex items-center gap-1.5">
                <span class="px-2 py-0.5 rounded-lg bg-amber-100 text-amber-800 text-xs font-bold">${m.ep}</span>
                <span class="text-[11px] font-medium px-2 py-0.5 rounded-md bg-slate-100 text-slate-600">⏱️ ${m.duration}</span>
              </div>
              <div class="flex items-center gap-1">
                <button type="button" data-fav="${m.id}" class="adv-fav-btn p-1.5 rounded-lg hover:bg-amber-50 transition ${isFav ? 'text-amber-500' : 'text-slate-300 hover:text-amber-400'}">
                  <i data-lucide="star" class="w-4 h-4 ${isFav ? 'fill-amber-400' : ''}"></i>
                </button>
                <button type="button" data-done="${m.id}" class="adv-done-btn p-1.5 rounded-lg hover:bg-emerald-50 transition ${isDone ? 'text-emerald-600' : 'text-slate-300 hover:text-emerald-500'}">
                  <i data-lucide="check-circle-2" class="w-4 h-4"></i>
                </button>
              </div>
            </div>
            <h3 class="font-bold text-slate-900 text-sm sm:text-base">${m.title}</h3>
            <p class="text-xs text-slate-500 mt-1 line-clamp-2">${m.focus}</p>
          </div>
          <button type="button" data-open="${m.id}" class="adv-open-btn w-full py-2 px-3 rounded-xl bg-slate-900 hover:bg-amber-600 text-white text-xs font-semibold transition flex items-center justify-center gap-1.5">
            <span>${isDone ? '重溫本集' : '進入本集訓練'}</span>
            <i data-lucide="arrow-right" class="w-3.5 h-3.5"></i>
          </button>
        </div>
      `;
    }).join('');

    gridWrap.querySelectorAll('.adv-fav-btn').forEach(b => {
      b.addEventListener('click', () => {
        const id = b.dataset.fav;
        advState.favoriteEps = advState.favoriteEps.includes(id)
          ? advState.favoriteEps.filter(x => x !== id)
          : [...advState.favoriteEps, id];
        saveAdvProgress();
        renderAdvDashboard();
      });
    });

    gridWrap.querySelectorAll('.adv-done-btn').forEach(b => {
      b.addEventListener('click', () => toggleAdvComplete(b.dataset.done));
    });

    gridWrap.querySelectorAll('.adv-open-btn').forEach(b => {
      b.addEventListener('click', () => openAdvEpisode(b.dataset.open));
    });

    if (window.lucide) lucide.createIcons();
  }

  function renderStoriesTheater() {
    const stories = window.CHINESE365_ADV_STORIES || [];
    const active = stories.find(s => s.id === advState.activeStoryId) || stories[0];
    if (!active) return;

    document.getElementById('adv-story-iframe').src = active.embedUrl;
    document.getElementById('adv-story-title').textContent = active.title;
    document.getElementById('adv-story-desc').textContent = active.desc;
    document.getElementById('adv-story-ytlink').href = active.watchUrl;

    const listEl = document.getElementById('adv-story-list');
    listEl.innerHTML = stories.map(s => {
      const isCur = s.id === active.id;
      return `
        <button type="button" data-story="${s.id}" class="adv-story-pick w-full text-left p-3.5 rounded-xl border-2 transition ${isCur ? 'border-rose-500 bg-rose-50/70' : 'border-slate-200 bg-white hover:border-rose-300'}">
          <span class="text-[11px] font-semibold px-2 py-0.5 rounded bg-rose-100 text-rose-700">${s.badge}</span>
          <div class="font-bold text-sm text-slate-900 mt-1.5">${s.title}</div>
          <div class="text-xs text-slate-500 mt-0.5 line-clamp-1">${s.desc}</div>
        </button>
      `;
    }).join('');

    listEl.querySelectorAll('.adv-story-pick').forEach(btn => {
      btn.addEventListener('click', () => {
        advState.activeStoryId = btn.dataset.story;
        renderStoriesTheater();
      });
    });
  }

  function toggleAdvComplete(epId) {
    if (advState.completedEps.includes(epId)) {
      advState.completedEps = advState.completedEps.filter(x => x !== epId);
    } else {
      advState.completedEps.push(epId);
      if (typeof confetti === 'function') confetti({ particleCount: 55, spread: 60, origin: { y: 0.7 } });
    }
    saveAdvProgress();
    if (!document.getElementById('adv-dash-wrap').classList.contains('hidden')) {
      renderAdvDashboard();
    } else {
      updateAdvCompleteBtn();
    }
  }

  function updateAdvCompleteBtn() {
    const btn = document.getElementById('advEpCompleteBtn');
    const isDone = advState.completedEps.includes(advState.currentEpId);
    if (isDone) {
      btn.textContent = '✅ 已完成';
      btn.className = 'px-3 py-1.5 rounded-lg border border-emerald-300 bg-emerald-50 text-emerald-700 text-xs font-semibold transition';
    } else {
      btn.textContent = '標記完成';
      btn.className = 'px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold transition';
    }
  }

  function openAdvEpisode(epId) {
    const manifest = window.CHINESE365_ADV_MANIFEST || [];
    const meta = manifest.find(m => m.id === epId);
    if (!meta) return;

    const applyEp = () => {
      const data = (window.CHINESE365_ADV_EPISODES || {})[epId];
      if (!data) return;
      advState.currentEpId = epId;
      advState.epData = data;
      advState.quizIndex = 0;
      advState.quizScore = 0;
      advState.quizAnswered = false;
      advState.mouthSide = 'left';
      advState.selectedPhraseId = data.practicePhrases[0]?.id || null;

      document.getElementById('adv-dash-wrap').classList.add('hidden');
      document.getElementById('adv-player-wrap').classList.remove('hidden');

      document.getElementById('advEpBadge').textContent = data.ep;
      document.getElementById('advEpTitle').textContent = data.title;
      document.getElementById('advEpDuration').textContent = `⏱️ ${data.duration}`;
      document.getElementById('advEpSummary').textContent = data.summary;
      const ytEl = document.getElementById('advEpYtLink');
      ytEl.href = data.ytUrl;
      ytEl.textContent = `📺 原片參考：${data.ytTitle}`;

      updateAdvCompleteBtn();
      switchAdvTab('notes');
      renderAdvNotes();
      renderAdvQuiz();
      renderAdvMouth('left');
      renderAdvPhrases();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    if (window.CHINESE365_ADV_EPISODES && window.CHINESE365_ADV_EPISODES[epId]) {
      applyEp();
    } else {
      const s = document.createElement('script');
      s.src = meta.file;
      s.onload = applyEp;
      document.body.appendChild(s);
    }
  }

  function switchAdvTab(tab) {
    advState.activeTab = tab;
    const map = {
      notes: { btn: 'advTabNotes', panel: 'advPanelNotes' },
      quiz: { btn: 'advTabQuiz', panel: 'advPanelQuiz' },
      mouth: { btn: 'advTabMouth', panel: 'advPanelMouth' },
      record: { btn: 'advTabRecord', panel: 'advPanelRecord' }
    };
    Object.keys(map).forEach(k => {
      const btn = document.getElementById(map[k].btn);
      const panel = document.getElementById(map[k].panel);
      if (k === tab) {
        btn.className = 'tab-btn-active flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium whitespace-nowrap transition';
        panel.classList.remove('hidden');
      } else {
        btn.className = 'flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium text-slate-600 bg-slate-100 hover:bg-slate-200 whitespace-nowrap transition';
        panel.classList.add('hidden');
      }
    });
    if (tab === 'mouth' && advState.epData) startAdvMouthAnim();
    else stopAdvMouthAnim();
  }

  function renderAdvNotes() {
    const data = advState.epData;
    const blindBtn = document.getElementById('advBlindToggleBtn');
    blindBtn.textContent = advState.blindMode ? '👁️ 顯示全部漢字' : '🙈 遮住漢字・只讀拼音';
    blindBtn.className = advState.blindMode
      ? 'px-3.5 py-2 rounded-xl bg-amber-600 text-white text-xs font-semibold shadow-sm transition'
      : 'px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-amber-600 text-white text-xs font-semibold shadow-sm transition';

    const container = document.getElementById('advNotesList');
    container.innerHTML = data.keyPoints.map((kp, kIdx) => `
      <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-3">
        <div class="flex items-center justify-between gap-2">
          <h3 class="font-bold text-slate-900 text-base">${kp.title}</h3>
          <span class="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800">${kp.badge}</span>
        </div>
        <div class="text-sm text-slate-700 leading-relaxed space-y-2">
          ${kp.body.split('\n').filter(Boolean).map(p => `<p>${p}</p>`).join('')}
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
          ${kp.examples.map((ex, eIdx) => `
            <div class="p-3 rounded-xl border border-slate-200 bg-slate-50/70 flex items-center justify-between gap-2">
              <div class="min-w-0">
                <div class="text-sm font-bold text-indigo-700">${ex.pinyin}</div>
                <div class="adv-hanzi-text text-base font-bold text-slate-900 mt-0.5 cursor-pointer select-none ${advState.blindMode ? 'blur-sm hover:blur-none bg-slate-200/60 rounded px-1 inline-block' : ''}" title="點擊或懸停顯示漢字">${ex.hanzi}</div>
                <div class="text-[11px] text-slate-500 mt-0.5">${ex.cantoneseTip}</div>
              </div>
              <div class="flex flex-col sm:flex-row gap-1.5 shrink-0">
                <button type="button" data-k="${kIdx}" data-e="${eIdx}" data-slot="1" class="adv-ex-play inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-white border border-slate-300 hover:bg-indigo-50 text-indigo-600 text-xs font-semibold shadow-sm transition">
                  <i data-lucide="volume-2" class="w-3.5 h-3.5"></i>
                  ${ex.audio2 ? `<span>${ex.label1 || ex.hanzi.split('/')[0].trim()}</span>` : ''}
                </button>
                ${ex.audio2 ? `
                <button type="button" data-k="${kIdx}" data-e="${eIdx}" data-slot="2" class="adv-ex-play inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-white border border-slate-300 hover:bg-rose-50 text-rose-600 text-xs font-semibold shadow-sm transition">
                  <i data-lucide="volume-2" class="w-3.5 h-3.5"></i>
                  <span>${ex.label2 || ex.hanzi.split('/')[1]?.trim() || '對比音'}</span>
                </button>` : ''}
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `).join('');

    container.querySelectorAll('.adv-ex-play').forEach(btn => {
      btn.addEventListener('click', () => {
        const ex = data.keyPoints[Number(btn.dataset.k)].examples[Number(btn.dataset.e)];
        const isSecond = btn.dataset.slot === '2';
        playAdvAudio(isSecond ? ex.audio2 : ex.audio, isSecond ? (ex.label2 || ex.hanzi) : (ex.label1 || ex.hanzi));
      });
    });

    container.querySelectorAll('.adv-hanzi-text').forEach(el => {
      el.addEventListener('click', () => {
        el.classList.remove('blur-sm', 'bg-slate-200/60');
      });
    });

    if (window.lucide) lucide.createIcons();
  }

  function renderAdvQuiz() {
    const questions = advState.epData.exercises;
    const q = questions[advState.quizIndex];
    advState.quizAnswered = false;

    document.getElementById('advQuizProgress').textContent = `${advState.quizIndex + 1} / ${questions.length}`;
    document.getElementById('advQuizScore').textContent = advState.quizScore;
    document.getElementById('advQuizPrompt').textContent = q.prompt;
    document.getElementById('advQuizFeedback').classList.add('hidden');
    document.getElementById('advQuizSummary').classList.add('hidden');

    const playBtn = document.getElementById('advQuizPlayBtn');
    if (q.audio) playBtn.classList.remove('hidden');
    else playBtn.classList.add('hidden');

    const optsEl = document.getElementById('advQuizOptions');
    optsEl.innerHTML = q.options.map((opt, idx) => `
      <button type="button" data-idx="${idx}" class="adv-quiz-opt text-left p-4 rounded-xl border-2 border-slate-200 hover:border-amber-400 hover:bg-amber-50/40 font-semibold text-sm text-slate-800 transition">
        ${opt}
      </button>
    `).join('');

    optsEl.querySelectorAll('.adv-quiz-opt').forEach(btn => {
      btn.addEventListener('click', () => handleAdvQuizAnswer(Number(btn.dataset.idx)));
    });
  }

  function handleAdvQuizAnswer(choiceIdx) {
    if (advState.quizAnswered) return;
    advState.quizAnswered = true;
    const q = advState.epData.exercises[advState.quizIndex];
    const isRight = choiceIdx === q.answerIdx;
    if (isRight) advState.quizScore += 1;
    document.getElementById('advQuizScore').textContent = advState.quizScore;

    document.querySelectorAll('.adv-quiz-opt').forEach((btn, idx) => {
      btn.disabled = true;
      if (idx === q.answerIdx) {
        btn.className = 'adv-quiz-opt text-left p-4 rounded-xl border-2 border-emerald-500 bg-emerald-50 font-semibold text-sm text-emerald-900';
      } else if (idx === choiceIdx && !isRight) {
        btn.className = 'adv-quiz-opt text-left p-4 rounded-xl border-2 border-rose-400 bg-rose-50 font-semibold text-sm text-rose-900';
      }
    });

    const fb = document.getElementById('advQuizFeedback');
    fb.className = `mt-4 rounded-xl p-4 border ${isRight ? 'bg-emerald-50 border-emerald-200 text-emerald-900' : 'bg-rose-50 border-rose-200 text-rose-900'}`;
    document.getElementById('advQuizFbTitle').textContent = isRight ? '答對了！' : '再留意下細節：';
    document.getElementById('advQuizFbExplain').textContent = q.explain;
    document.getElementById('advQuizNextBtn').textContent = advState.quizIndex < advState.epData.exercises.length - 1 ? '下一題 →' : '查看成績';
    fb.classList.remove('hidden');

    if (q.audio) playAdvAudio(q.audio, '');
  }

  // Mouth SVG animation
  const REST_PATH = 'M 88 228 Q 120 194 172 192 Q 214 190 242 204 L 242 232 Z';
  function applyAdvMouthPhase(isTarget) {
    if (!advState.epData) return;
    const d = advState.epData.mouthGuide[advState.mouthSide];
    const tongue = document.getElementById('advTonguePath');
    const dot = document.getElementById('advContactDot');
    const uLip = document.getElementById('advUpperLip');
    const lLip = document.getElementById('advLowerLip');
    if (isTarget) {
      tongue.setAttribute('d', d.tonguePath);
      dot.setAttribute('cx', d.contactDot.cx);
      dot.setAttribute('cy', d.contactDot.cy);
      dot.setAttribute('opacity', '1');
      uLip.setAttribute('rx', d.lipRound ? '9' : '6');
      lLip.setAttribute('rx', d.lipRound ? '9' : '6');
    } else {
      tongue.setAttribute('d', REST_PATH);
      dot.setAttribute('opacity', '0.25');
      uLip.setAttribute('rx', '6');
      lLip.setAttribute('rx', '6');
    }
  }

  function startAdvMouthAnim() {
    stopAdvMouthAnim();
    let phase = true;
    applyAdvMouthPhase(true);
    advState.mouthTimer = setInterval(() => {
      phase = !phase;
      applyAdvMouthPhase(phase);
    }, 1350);
  }

  function renderAdvMouth(side) {
    advState.mouthSide = side;
    const mg = advState.epData.mouthGuide;
    const d = mg[side];
    document.getElementById('advMouthLeftBtn').textContent = mg.left.btnLabel;
    document.getElementById('advMouthRightBtn').textContent = mg.right.btnLabel;
    document.getElementById('advMouthLeftBtn').className = side === 'left'
      ? 'px-3.5 py-1.5 text-xs sm:text-sm font-semibold rounded-lg bg-white text-sky-700 shadow-sm transition'
      : 'px-3.5 py-1.5 text-xs sm:text-sm font-semibold rounded-lg text-slate-600 hover:text-slate-900 transition';
    document.getElementById('advMouthRightBtn').className = side === 'right'
      ? 'px-3.5 py-1.5 text-xs sm:text-sm font-semibold rounded-lg bg-white text-rose-700 shadow-sm transition'
      : 'px-3.5 py-1.5 text-xs sm:text-sm font-semibold rounded-lg text-slate-600 hover:text-slate-900 transition';

    const dot = document.getElementById('advContactDot');
    dot.setAttribute('fill', d.contactDot.fill);
    const lbl = document.getElementById('advContactLabel');
    lbl.setAttribute('x', d.contactLabel.x);
    lbl.setAttribute('y', d.contactLabel.y);
    lbl.setAttribute('fill', d.contactLabel.fill);
    lbl.textContent = d.contactLabel.text;
    document.getElementById('advPalateHighlight').setAttribute('opacity', d.palateOpacity);

    document.getElementById('advMouthTitle').textContent = d.title;
    document.getElementById('advMouthBadge').textContent = d.badge;
    document.getElementById('advMouthList').innerHTML = d.items.map(i => `<li>${i}</li>`).join('');
    document.getElementById('advMouthTip').textContent = d.tip;

    const sylEl = document.getElementById('advMouthSyllables');
    sylEl.innerHTML = d.syllables.map((s, idx) => `
      <button type="button" data-idx="${idx}" class="adv-syl-btn flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-sm font-bold text-slate-800 shadow-sm transition">
        <i data-lucide="volume-2" class="w-4 h-4 text-amber-600"></i>
        <span>${s.label}</span>
      </button>
    `).join('');
    sylEl.querySelectorAll('.adv-syl-btn').forEach(b => {
      b.addEventListener('click', () => {
        const s = d.syllables[Number(b.dataset.idx)];
        applyAdvMouthPhase(false);
        setTimeout(() => applyAdvMouthPhase(true), 120);
        playAdvAudio(s.audio, s.speak);
      });
    });

    if (advState.activeTab === 'mouth') startAdvMouthAnim();
    if (window.lucide) lucide.createIcons();
  }

  function renderAdvPhrases() {
    const list = advState.epData.practicePhrases;
    const selEl = document.getElementById('advPhraseSelector');
    selEl.innerHTML = list.map(p => {
      const act = p.id === advState.selectedPhraseId;
      return `
        <button type="button" data-id="${p.id}" class="adv-phrase-btn text-left p-3.5 rounded-xl border-2 transition ${act ? 'border-amber-600 bg-amber-50/70' : 'border-slate-200 bg-white hover:border-slate-300'}">
          <span class="text-[11px] font-semibold px-2 py-0.5 rounded bg-slate-100 text-slate-600">${p.tag}</span>
          <div class="font-bold text-sm text-slate-900 mt-1.5">${p.hanzi}</div>
        </button>
      `;
    }).join('');
    selEl.querySelectorAll('.adv-phrase-btn').forEach(b => {
      b.addEventListener('click', () => {
        advState.selectedPhraseId = b.dataset.id;
        renderAdvPhrases();
        updateAdvActivePhrase();
      });
    });
    updateAdvActivePhrase();
  }

  function updateAdvActivePhrase() {
    const p = advState.epData.practicePhrases.find(x => x.id === advState.selectedPhraseId);
    if (!p) return;
    document.getElementById('advActivePinyin').textContent = p.pinyin;
    document.getElementById('advActiveHanzi').textContent = p.hanzi;
    document.getElementById('advActiveNote').textContent = p.note;
  }

  async function toggleAdvRecording() {
    if (advState.isRecording) {
      if (mediaRecorder && mediaRecorder.state === 'recording') mediaRecorder.stop();
      advState.isRecording = false;
      clearInterval(timerInterval);
      document.getElementById('advRecToggleBtn').className = 'inline-flex items-center gap-2 px-6 py-3 rounded-full bg-rose-600 hover:bg-rose-700 text-white font-semibold shadow-md transition';
      document.getElementById('advRecBtnLabel').textContent = '重新錄音';
      if (audioStream) {
        audioStream.getTracks().forEach(t => t.stop());
        audioStream = null;
      }
      return;
    }

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      alert('此瀏覽器不支援麥克風錄音，請用 HTTPS 開啟網頁。');
      return;
    }

    try {
      audioStream = await navigator.mediaDevices.getUserMedia({ audio: true });
      audioChunks = [];
      mediaRecorder = new MediaRecorder(audioStream);
      mediaRecorder.ondataavailable = e => { if (e.data.size > 0) audioChunks.push(e.data); };
      mediaRecorder.onstop = () => {
        const blob = new Blob(audioChunks, { type: mediaRecorder.mimeType || 'audio/webm' });
        if (advState.userAudioUrl) URL.revokeObjectURL(advState.userAudioUrl);
        advState.userAudioUrl = URL.createObjectURL(blob);
        document.getElementById('advUserAudioEl').src = advState.userAudioUrl;
        document.getElementById('advAbPlayUserBtn').disabled = false;
        document.getElementById('advAbAutoBtn').disabled = false;
        document.getElementById('advRecStatus').textContent = '錄音完成！可點擊下方「自動 A → B 連播」對比差異。';
      };

      advState.isRecording = true;
      advState.recSeconds = 0;
      document.getElementById('advRecTimer').textContent = '00:00';
      document.getElementById('advRecToggleBtn').className = 'pulse-ring inline-flex items-center gap-2 px-6 py-3 rounded-full bg-slate-900 text-white font-semibold shadow-md transition';
      document.getElementById('advRecBtnLabel').textContent = '停止錄音';
      document.getElementById('advRecStatus').textContent = '正在錄音中... 請朗讀上方練習句子';
      mediaRecorder.start();

      timerInterval = setInterval(() => {
        advState.recSeconds += 1;
        document.getElementById('advRecTimer').textContent = `00:${String(advState.recSeconds).padStart(2, '0')}`;
        if (advState.recSeconds >= 15) toggleAdvRecording();
      }, 1000);
    } catch (e) {
      alert('無法存取麥克風，請檢查瀏覽器權限。');
    }
  }

  window.addEventListener('DOMContentLoaded', () => {
    loadAdvProgress();

    document.getElementById('enterAdvBtn')?.addEventListener('click', enterAdvancedMode);
    document.getElementById('exitAdvBtn')?.addEventListener('click', exitAdvancedMode);
    document.getElementById('advBackToDashBtn')?.addEventListener('click', showAdvDashboard);
    document.getElementById('advSearchInput')?.addEventListener('input', e => {
      advState.searchQuery = e.target.value;
      renderAdvDashboard();
    });

    document.getElementById('advEpCompleteBtn')?.addEventListener('click', () => {
      if (advState.currentEpId) toggleAdvComplete(advState.currentEpId);
    });

    document.getElementById('advSpeedSlowBtn')?.addEventListener('click', () => {
      advState.speechRate = 0.7;
      document.getElementById('advSpeedSlowBtn').className = 'px-2.5 py-1 text-xs font-medium rounded-md bg-white text-slate-900 shadow-sm';
      document.getElementById('advSpeedNormBtn').className = 'px-2.5 py-1 text-xs font-medium rounded-md text-slate-600';
    });
    document.getElementById('advSpeedNormBtn')?.addEventListener('click', () => {
      advState.speechRate = 1.0;
      document.getElementById('advSpeedNormBtn').className = 'px-2.5 py-1 text-xs font-medium rounded-md bg-white text-slate-900 shadow-sm';
      document.getElementById('advSpeedSlowBtn').className = 'px-2.5 py-1 text-xs font-medium rounded-md text-slate-600';
    });

    document.getElementById('advTabNotes')?.addEventListener('click', () => switchAdvTab('notes'));
    document.getElementById('advTabQuiz')?.addEventListener('click', () => switchAdvTab('quiz'));
    document.getElementById('advTabMouth')?.addEventListener('click', () => switchAdvTab('mouth'));
    document.getElementById('advTabRecord')?.addEventListener('click', () => switchAdvTab('record'));

    document.getElementById('advBlindToggleBtn')?.addEventListener('click', () => {
      advState.blindMode = !advState.blindMode;
      renderAdvNotes();
    });

    document.getElementById('advQuizPlayBtn')?.addEventListener('click', () => {
      const q = advState.epData.exercises[advState.quizIndex];
      if (q && q.audio) playAdvAudio(q.audio, '');
    });
    document.getElementById('advQuizNextBtn')?.addEventListener('click', () => {
      if (advState.quizIndex < advState.epData.exercises.length - 1) {
        advState.quizIndex += 1;
        renderAdvQuiz();
      } else {
        document.getElementById('advQuizFeedback').classList.add('hidden');
        document.getElementById('advQuizSummaryText').textContent =
          `本集 ${advState.epData.exercises.length} 題實戰測驗中，你答對了 ${advState.quizScore} 題！`;
        document.getElementById('advQuizSummary').classList.remove('hidden');
      }
    });
    document.getElementById('advQuizRestartBtn')?.addEventListener('click', () => {
      advState.quizIndex = 0;
      advState.quizScore = 0;
      renderAdvQuiz();
    });

    document.getElementById('advMouthLeftBtn')?.addEventListener('click', () => renderAdvMouth('left'));
    document.getElementById('advMouthRightBtn')?.addEventListener('click', () => renderAdvMouth('right'));

    document.getElementById('advRecPlayStdBtn')?.addEventListener('click', () => {
      const p = advState.epData.practicePhrases.find(x => x.id === advState.selectedPhraseId);
      if (p) playAdvAudio(p.audio, p.hanzi);
    });
    document.getElementById('advAbPlayStdBtn')?.addEventListener('click', () => {
      const p = advState.epData.practicePhrases.find(x => x.id === advState.selectedPhraseId);
      if (p) playAdvAudio(p.audio, p.hanzi);
    });
    document.getElementById('advRecToggleBtn')?.addEventListener('click', toggleAdvRecording);
    document.getElementById('advAbPlayUserBtn')?.addEventListener('click', () => {
      if (!advState.userAudioUrl) return;
      const el = document.getElementById('advUserAudioEl');
      el.currentTime = 0;
      el.play().catch(() => {});
    });
    document.getElementById('advAbAutoBtn')?.addEventListener('click', () => {
      if (!advState.userAudioUrl) return;
      const p = advState.epData.practicePhrases.find(x => x.id === advState.selectedPhraseId);
      const el = document.getElementById('advUserAudioEl');
      playAdvAudio(p.audio, p.hanzi, () => {
        setTimeout(() => { el.currentTime = 0; el.play().catch(() => {}); }, 400);
      });
    });
  });
})();
