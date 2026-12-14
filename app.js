(() => {
  const STORAGE_KEY = 'bang_sao_ngoan_v2';

  const BASE_TASKS = [
    { type: 'good', icon: '🍽️', title: 'Rửa bát giúp bố mẹ', points: 3, category: 'Việc nhà' },
    { type: 'good', icon: '📖', title: 'Học bài đầy đủ, tập trung', points: 3, category: 'Học tập' },
    { type: 'good', icon: '⏰', title: 'Hoàn thành bài tập đúng giờ', points: 4, category: 'Học tập' },
    { type: 'good', icon: '🧹', title: 'Sắp xếp nhà cửa gọn gàng', points: 3, category: 'Việc nhà' },
    { type: 'good', icon: '👕', title: 'Sắp xếp quần áo gọn gàng', points: 2, category: 'Tự lập' },
    { type: 'good', icon: '🎒', title: 'Chuẩn bị sách vở & quần áo ngày mai', points: 3, category: 'Tự lập' },
    { type: 'good', icon: '🌟', title: 'Tự giác giúp đỡ việc khác', points: 4, category: 'Việc nhà' },

    { type: 'bad', icon: '⏳', title: 'Làm bài tập trễ / chưa xong đúng giờ', points: 4, category: 'Học tập' },
    { type: 'bad', icon: '🧸', title: 'Bày bừa, không dọn đồ sau khi chơi', points: 2, category: 'Kỷ luật' },
    { type: 'bad', icon: '📱', title: 'Xem TV / iPad quá giờ quy định', points: 5, category: 'Kỷ luật' },
    { type: 'bad', icon: '😠', title: 'Cãi lời / chưa lễ phép với người lớn', points: 3, category: 'Kỷ luật' },
  ];

  function createInitialTasks(children) {
    const tasks = [];
    children.forEach((child) => {
      BASE_TASKS.forEach((tpl, idx) => {
        tasks.push({
          id: `t_${child.id}_${idx + 1}`,
          childId: child.id,
          ...tpl,
        });
      });
    });
    return tasks;
  }

  const DEFAULT_CHILDREN = [
    {
      id: 'boy-g2',
      name: 'Bé Trai',
      grade: 'Lớp 2',
      avatar: '🚀',
      color: '#2563eb',
      softColor: '#eff6ff',
      stars: 10,
      lifetimeStars: 10,
    },
    {
      id: 'girl-g5',
      name: 'Bé Gái',
      grade: 'Lớp 5',
      avatar: '🌸',
      color: '#db2777',
      softColor: '#fdf2f8',
      stars: 12,
      lifetimeStars: 12,
    },
  ];

  const DEFAULT_STATE = {
    updatedAt: Date.now(),
    activeChildId: 'boy-g2',
    settings: {
      minutesPerStar: 5,
      dailyCapMinutes: 60,
      parentPin: '',
    },
    children: DEFAULT_CHILDREN,
    tasks: createInitialTasks(DEFAULT_CHILDREN),
    rewards: [
      { id: 'r1', icon: '📱', title: '15 phút chơi iPad / xem TV', cost: 3, minutes: 15, desc: 'Dùng sau khi hoàn thành bài tập.' },
      { id: 'r2', icon: '📺', title: '30 phút chơi iPad / xem TV', cost: 6, minutes: 30, desc: 'Có đồng hồ đếm ngược trực tiếp.' },
      { id: 'r3', icon: '🍨', title: 'Chọn món ăn / đồ uống yêu thích', cost: 15, minutes: 0, desc: 'Áp dụng vào cuối tuần cùng gia đình.' },
      { id: 'r4', icon: '🎟️', title: 'Thẻ miễn 1 lần rửa bát', cost: 18, minutes: 0, desc: 'Đặc quyền nghỉ 1 lượt việc nhà.' },
      { id: 'r5', icon: '📚', title: 'Đi nhà sách chọn truyện / đồ chơi nhỏ', cost: 35, minutes: 0, desc: 'Phần thưởng lớn cho sự chăm chỉ.' },
    ],
    milestones: [
      { id: 'm1', icon: '🐝', title: 'Ong Chăm Chỉ', targetStars: 20, rewardNote: 'Khen thưởng đặc biệt + huy hiệu đầu tiên' },
      { id: 'm2', icon: '🛡️', title: 'Hiệp Sĩ Gọn Gàng', targetStars: 50, rewardNote: 'Tự chọn 1 hoạt động cuối tuần (công viên / xem phim)' },
      { id: 'm3', icon: '👑', title: 'Siêu Sao Gia Đình', targetStars: 100, rewardNote: 'Món quà lớn do bố mẹ & con cùng chọn' },
      { id: 'm4', icon: '🏆', title: 'Thủ Lĩnh Tự Lập', targetStars: 200, rewardNote: 'Danh hiệu cao nhất của học kỳ' },
    ],
    activeTimers: [],
    history: [],
  };

  let state = loadLocalCache();
  let isParentUnlocked = !state.settings.parentPin;
  let pendingPinCallback = null;
  let lastUndoAction = null;
  let toastTimeout = null;
  let isSaving = false;

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function normalizeState(raw) {
    const base = clone(DEFAULT_STATE);
    const merged = {
      ...base,
      ...(raw || {}),
      settings: { ...base.settings, ...((raw && raw.settings) || {}) },
      activeTimers: Array.isArray(raw?.activeTimers) ? raw.activeTimers : [],
      history: Array.isArray(raw?.history) ? raw.history : [],
    };

    // Migrate legacy tasks that used target: 'all' | childId into per-child tasks
    if (Array.isArray(merged.tasks)) {
      const migrated = [];
      merged.tasks.forEach((t) => {
        if (t.childId) {
          migrated.push(t);
        } else if (t.target === 'all' || !t.target) {
          merged.children.forEach((c) => {
            migrated.push({ ...t, id: `${t.id}_${c.id}`, childId: c.id });
          });
        } else {
          migrated.push({ ...t, childId: t.target });
        }
      });
      merged.tasks = migrated;
    }

    return merged;
  }

  function loadLocalCache() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return clone(DEFAULT_STATE);
      return normalizeState(JSON.parse(raw));
    } catch {
      return clone(DEFAULT_STATE);
    }
  }

  function setSyncStatus(status, label) {
    const el = document.getElementById('syncStatusBadge');
    if (!el) return;
    el.textContent = label;
    el.dataset.status = status;
  }

  async function saveState() {
    state.updatedAt = Date.now();
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    isSaving = true;
    setSyncStatus('saving', '🟡 Đang đồng bộ...');
    try {
      const res = await fetch('/api/state', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ state }),
      });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      setSyncStatus('synced', '🟢 Đã đồng bộ');
    } catch {
      setSyncStatus('offline', '🔴 Lưu tạm trên máy');
    } finally {
      isSaving = false;
    }
  }

  async function initFromServer() {
    try {
      const res = await fetch('/api/state', { cache: 'no-store' });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const data = await res.json();
      if (data.exists && data.state) {
        state = normalizeState(data.state);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
        isParentUnlocked = !state.settings.parentPin;
        setSyncStatus('synced', '🟢 Đã đồng bộ');
        renderAll();
      } else {
        await saveState();
      }
    } catch {
      setSyncStatus('offline', '🔴 Chưa kết nối máy chủ');
    }
  }

  function isAnyModalOpen() {
    return Array.from(document.querySelectorAll('.modal')).some((m) => !m.classList.contains('hidden'));
  }

  // Poll server every 3s for changes made from other devices (e.g. iPad <-> PC)
  setInterval(async () => {
    if (isSaving || isAnyModalOpen()) return;
    try {
      const res = await fetch('/api/state', { cache: 'no-store' });
      if (!res.ok) return;
      const data = await res.json();
      if (data.exists && data.state && (data.state.updatedAt || 0) > (state.updatedAt || 0)) {
        const currentSelectedChild = state.activeChildId;
        state = normalizeState(data.state);
        // Keep user's currently viewed child tab on this device if it still exists
        if (state.children.some((c) => c.id === currentSelectedChild)) {
          state.activeChildId = currentSelectedChild;
        }
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
        setSyncStatus('synced', '🟢 Đã đồng bộ');
        renderAll();
      }
    } catch {
      setSyncStatus('offline', '🔴 Mất kết nối máy chủ');
    }
  }, 3000);

  function getActiveChild() {
    return state.children.find((c) => c.id === state.activeChildId) || state.children[0];
  }

  function todayKey(date = new Date()) {
    return date.toISOString().slice(0, 10);
  }

  function getTodayScreenMinutes(childId) {
    const today = todayKey();
    return state.history
      .filter((h) => h.childId === childId && h.kind === 'reward' && h.minutes > 0 && h.timestamp.startsWith(today))
      .reduce((sum, h) => sum + h.minutes, 0);
  }

  function getTodayStarsDelta(childId) {
    const today = todayKey();
    return state.history
      .filter((h) => h.childId === childId && (h.kind === 'good' || h.kind === 'bad') && h.timestamp.startsWith(today))
      .reduce((sum, h) => sum + h.delta, 0);
  }

  function getCurrentBadge(lifetimeStars) {
    const unlocked = state.milestones.filter((m) => lifetimeStars >= m.targetStars);
    return unlocked.length ? unlocked[unlocked.length - 1] : { icon: '🌱', title: 'Mầm Non Ngoan' };
  }

  // PIN gate helper
  function requireParent(callback) {
    if (!state.settings.parentPin || isParentUnlocked) {
      callback();
      return;
    }
    pendingPinCallback = callback;
    document.getElementById('pinPromptInput').value = '';
    document.getElementById('pinErrorMsg').classList.add('hidden');
    openModal('pinModal');
    setTimeout(() => document.getElementById('pinPromptInput').focus(), 50);
  }

  // Toast with optional Undo
  function showToast(message, undoFn = null) {
    const toast = document.getElementById('toast');
    const msgEl = document.getElementById('toastMessage');
    const undoBtn = document.getElementById('toastUndoBtn');

    msgEl.textContent = message;
    lastUndoAction = undoFn;
    if (undoFn) {
      undoBtn.classList.remove('hidden');
    } else {
      undoBtn.classList.add('hidden');
    }

    toast.classList.remove('hidden');
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      toast.classList.add('hidden');
      lastUndoAction = null;
    }, 5000);
  }

  document.getElementById('toastUndoBtn').addEventListener('click', () => {
    if (lastUndoAction) {
      lastUndoAction();
      lastUndoAction = null;
      document.getElementById('toast').classList.add('hidden');
    }
  });

  // Render all UI
  function renderAll() {
    renderPinStatus();
    renderChildrenCards();
    renderTimers();
    renderScoringTab();
    renderRewardsTab();
    renderMilestonesTab();
    renderHistoryTab();
  }

  function renderPinStatus() {
    const icon = document.getElementById('pinStatusIcon');
    const text = document.getElementById('pinStatusText');
    if (!state.settings.parentPin) {
      icon.textContent = '🔓';
      text.textContent = 'Không khóa PIN';
    } else if (isParentUnlocked) {
      icon.textContent = '🔓';
      text.textContent = 'Đã mở khóa';
    } else {
      icon.textContent = '🔒';
      text.textContent = 'Đang khóa';
    }
  }

  function renderChildrenCards() {
    const grid = document.getElementById('childrenGrid');
    grid.innerHTML = '';

    state.children.forEach((child) => {
      const isActive = child.id === state.activeChildId;
      const badge = getCurrentBadge(child.lifetimeStars);
      const todayDelta = getTodayStarsDelta(child.id);
      const availMinutes = child.stars * state.settings.minutesPerStar;

      const card = document.createElement('button');
      card.type = 'button';
      card.className = `child-card ${isActive ? 'active' : ''}`;
      card.style.setProperty('--child-color', child.color);
      card.style.setProperty('--child-soft', child.softColor);
      card.innerHTML = `
        <div class="child-card-left">
          <div class="child-avatar">${child.avatar}</div>
          <div>
            <p class="child-name">${escapeHtml(child.name)} <span style="font-weight:500;color:var(--muted);font-size:0.88rem;">(${escapeHtml(child.grade)})</span></p>
            <p class="child-meta">${badge.icon} ${escapeHtml(badge.title)} • Hôm nay: ${todayDelta >= 0 ? '+' : ''}${todayDelta} ⭐</p>
          </div>
        </div>
        <div class="child-card-right">
          <div class="star-balance">${child.stars} ⭐</div>
          <div class="time-balance">≈ ${availMinutes} phút iPad/TV</div>
        </div>
      `;
      card.addEventListener('click', () => {
        state.activeChildId = child.id;
        saveState();
        renderAll();
      });
      grid.appendChild(card);
    });
  }

  function renderScoringTab() {
    const child = getActiveChild();
    document.getElementById('activeChildNameInline').textContent = `${child.name} (${child.grade})`;

    const visibleTasks = state.tasks.filter((t) => t.childId === child.id);
    const goodTasks = visibleTasks.filter((t) => t.type === 'good');
    const badTasks = visibleTasks.filter((t) => t.type === 'bad');

    document.getElementById('goodCountPill').textContent = `${goodTasks.length} việc`;
    document.getElementById('badCountPill').textContent = `${badTasks.length} việc`;

    renderDeedList('goodDeedsGrid', goodTasks, 'good');
    renderDeedList('badDeedsGrid', badTasks, 'bad');
  }

  function renderDeedList(containerId, tasks, type) {
    const container = document.getElementById(containerId);
    container.innerHTML = '';

    if (tasks.length === 0) {
      container.innerHTML = '<div class="empty-state">Chưa có mục nào cho bé này. Bấm "+ Thêm việc mới" để tạo.</div>';
      return;
    }

    tasks.forEach((task) => {
      const card = document.createElement('div');
      card.className = 'deed-card';

      card.innerHTML = `
        <button type="button" class="deed-main" title="Chạm để chấm điểm">
          <div class="deed-icon">${task.icon}</div>
          <div>
            <div class="deed-title">${escapeHtml(task.title)}</div>
            <div class="deed-sub">${escapeHtml(task.category)} • Riêng cho bé</div>
          </div>
        </button>
        <div class="deed-actions">
          <button type="button" class="score-badge ${type}">
            ${type === 'good' ? '+' : '-'}${task.points} ⭐
          </button>
          <button type="button" class="edit-icon-btn" title="Sửa việc & số sao" aria-label="Sửa">✏️</button>
        </div>
      `;

      const applyHandler = () => {
        requireParent(() => applyTaskScore(task));
      };
      card.querySelector('.deed-main').addEventListener('click', applyHandler);
      card.querySelector('.score-badge').addEventListener('click', applyHandler);
      card.querySelector('.edit-icon-btn').addEventListener('click', () => {
        requireParent(() => openTaskModal(task));
      });

      container.appendChild(card);
    });
  }

  function applyTaskScore(task) {
    const child = getActiveChild();
    const delta = task.type === 'good' ? task.points : -task.points;
    const prevStars = child.stars;
    const prevLifetime = child.lifetimeStars;

    child.stars = Math.max(0, child.stars + delta);
    if (delta > 0) {
      child.lifetimeStars += delta;
    }

    const entry = {
      id: `h_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      timestamp: new Date().toISOString(),
      childId: child.id,
      kind: task.type,
      icon: task.icon,
      title: task.title,
      delta,
      minutes: 0,
    };
    state.history.unshift(entry);
    saveState();
    renderAll();

    const sign = delta > 0 ? '+' : '';
    showToast(`${child.avatar} ${child.name}: ${sign}${delta} ⭐ (${task.title})`, () => {
      child.stars = prevStars;
      child.lifetimeStars = prevLifetime;
      state.history = state.history.filter((h) => h.id !== entry.id);
      saveState();
      renderAll();
    });
  }

  function renderRewardsTab() {
    const child = getActiveChild();
    const mps = state.settings.minutesPerStar;
    const todayUsed = getTodayScreenMinutes(child.id);

    document.getElementById('rewardChildName').textContent = `${child.name} (${child.grade})`;
    document.getElementById('exchangeRateInfo').textContent = `Tỷ lệ quy đổi: 1 ⭐ = ${mps} phút iPad / TV`;
    document.getElementById('converterStars').textContent = child.stars;
    document.getElementById('converterMinutes').textContent = child.stars * mps;
    document.getElementById('todayUsedMinutes').textContent = todayUsed;
    document.getElementById('dailyCapMinutes').textContent = state.settings.dailyCapMinutes;

    document.querySelectorAll('.quick-redeem-time').forEach((btn) => {
      const mins = Number(btn.dataset.mins);
      const starsNeeded = Math.ceil(mins / mps);
      btn.textContent = `Đổi ${mins} phút (${starsNeeded} ⭐)`;
      btn.disabled = child.stars < starsNeeded;
    });

    const grid = document.getElementById('rewardsGrid');
    grid.innerHTML = '';

    state.rewards.forEach((reward) => {
      const canAfford = child.stars >= reward.cost;
      const card = document.createElement('div');
      card.className = 'reward-card';
      card.innerHTML = `
        <div>
          <div class="reward-top">
            <span class="reward-icon">${reward.icon}</span>
            <button type="button" class="edit-icon-btn" title="Sửa phần thưởng" aria-label="Sửa">✏️</button>
          </div>
          <h4 class="reward-title">${escapeHtml(reward.title)}</h4>
          <p class="reward-desc">${escapeHtml(reward.desc || '')}</p>
        </div>
        <div class="reward-footer">
          <span class="reward-cost">${reward.cost} ⭐</span>
          <button type="button" class="btn btn-sm ${canAfford ? 'btn-primary' : 'btn-secondary'}" ${canAfford ? '' : 'disabled'}>
            ${canAfford ? 'Đổi thưởng' : 'Chưa đủ sao'}
          </button>
        </div>
      `;

      card.querySelector('.edit-icon-btn').addEventListener('click', () => {
        requireParent(() => openRewardModal(reward));
      });
      card.querySelector('.reward-footer .btn').addEventListener('click', () => {
        requireParent(() => redeemReward(reward));
      });

      grid.appendChild(card);
    });
  }

  function redeemReward(reward) {
    const child = getActiveChild();
    if (child.stars < reward.cost) {
      showToast(`${child.name} chưa đủ ${reward.cost} ⭐ để đổi.`);
      return;
    }

    if (reward.minutes > 0) {
      const todayUsed = getTodayScreenMinutes(child.id);
      if (todayUsed + reward.minutes > state.settings.dailyCapMinutes) {
        const proceed = confirm(
          `${child.name} đã dùng ${todayUsed}/${state.settings.dailyCapMinutes} phút hôm nay. Bố/mẹ vẫn cho phép đổi thêm ${reward.minutes} phút chứ?`
        );
        if (!proceed) return;
      }
    }

    const prevStars = child.stars;
    child.stars -= reward.cost;

    const entry = {
      id: `h_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      timestamp: new Date().toISOString(),
      childId: child.id,
      kind: 'reward',
      icon: reward.icon,
      title: `Đổi: ${reward.title}`,
      delta: -reward.cost,
      minutes: reward.minutes || 0,
    };
    state.history.unshift(entry);

    let createdTimerId = null;
    if (reward.minutes > 0) {
      createdTimerId = addTimer(child, reward.title, reward.minutes);
    }

    saveState();
    renderAll();

    showToast(`🎁 ${child.name} đã đổi "${reward.title}" (-${reward.cost} ⭐)`, () => {
      child.stars = prevStars;
      state.history = state.history.filter((h) => h.id !== entry.id);
      if (createdTimerId) {
        state.activeTimers = state.activeTimers.filter((t) => t.id !== createdTimerId);
      }
      saveState();
      renderAll();
    });
  }

  // Quick screen time buttons
  document.querySelectorAll('.quick-redeem-time').forEach((btn) => {
    btn.addEventListener('click', () => {
      const mins = Number(btn.dataset.mins);
      const cost = Math.ceil(mins / state.settings.minutesPerStar);
      requireParent(() => {
        redeemReward({
          id: `quick_${mins}`,
          icon: '📱',
          title: `${mins} phút iPad / TV`,
          cost,
          minutes: mins,
        });
      });
    });
  });

  // Multi-timer management (stored in state.activeTimers and synced)
  function addTimer(child, label, minutes) {
    const durationSec = minutes * 60;
    const timer = {
      id: `tm_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      childId: child.id,
      label,
      remainingSeconds: durationSec,
      endsAt: Date.now() + durationSec * 1000,
      paused: false,
    };
    state.activeTimers.push(timer);
    return timer.id;
  }

  function getRemainingSeconds(timer) {
    if (timer.paused || !timer.endsAt) {
      return Math.max(0, timer.remainingSeconds);
    }
    return Math.max(0, Math.ceil((timer.endsAt - Date.now()) / 1000));
  }

  function formatMMSS(totalSeconds) {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }

  function renderTimers() {
    const section = document.getElementById('timersSection');
    const list = document.getElementById('timersList');
    const countEl = document.getElementById('activeTimersCount');

    if (!state.activeTimers || state.activeTimers.length === 0) {
      section.classList.add('hidden');
      list.innerHTML = '';
      return;
    }

    section.classList.remove('hidden');
    countEl.textContent = String(state.activeTimers.length);
    list.innerHTML = '';

    state.activeTimers.forEach((timer) => {
      const child = state.children.find((c) => c.id === timer.childId);
      const rem = getRemainingSeconds(timer);

      const card = document.createElement('div');
      card.className = 'timer-card';
      card.dataset.timerId = timer.id;
      card.innerHTML = `
        <div class="timer-card-info">
          <span class="timer-card-child">${child ? `${child.avatar} ${escapeHtml(child.name)}` : 'Bé'}</span>
          <span class="timer-card-label">${escapeHtml(timer.label)}</span>
        </div>
        <div class="timer-controls">
          <span class="timer-clock">${formatMMSS(rem)}</span>
          <button type="button" class="btn btn-sm btn-secondary timer-toggle-btn">
            ${timer.paused ? 'Tiếp tục' : 'Tạm dừng'}
          </button>
          <button type="button" class="btn btn-sm btn-danger timer-stop-btn">Xong</button>
        </div>
      `;

      card.querySelector('.timer-toggle-btn').addEventListener('click', () => {
        if (timer.paused) {
          timer.paused = false;
          timer.endsAt = Date.now() + timer.remainingSeconds * 1000;
        } else {
          timer.remainingSeconds = getRemainingSeconds(timer);
          timer.paused = true;
          timer.endsAt = null;
        }
        saveState();
        renderTimers();
      });

      card.querySelector('.timer-stop-btn').addEventListener('click', () => {
        state.activeTimers = state.activeTimers.filter((t) => t.id !== timer.id);
        saveState();
        renderTimers();
      });

      list.appendChild(card);
    });
  }

  document.getElementById('stopAllTimersBtn').addEventListener('click', () => {
    state.activeTimers = [];
    saveState();
    renderTimers();
    showToast('⏱️ Đã kết thúc tất cả đồng hồ giờ chơi.');
  });

  // Tick all active timers every second
  setInterval(() => {
    if (!state.activeTimers || state.activeTimers.length === 0) return;

    const expired = [];
    state.activeTimers.forEach((timer) => {
      const rem = getRemainingSeconds(timer);
      const clockEl = document.querySelector(`.timer-card[data-timer-id="${timer.id}"] .timer-clock`);
      if (clockEl) {
        clockEl.textContent = formatMMSS(rem);
      }
      if (!timer.paused && rem <= 0) {
        expired.push(timer);
      }
    });

    if (expired.length > 0) {
      const expiredIds = new Set(expired.map((t) => t.id));
      state.activeTimers = state.activeTimers.filter((t) => !expiredIds.has(t.id));
      saveState();
      renderTimers();
      playGentleChime();
      expired.forEach((t) => {
        const child = state.children.find((c) => c.id === t.childId);
        const who = child ? child.name : 'Bé';
        alert(`⏰ Hết giờ "${t.label}" của ${who} rồi!`);
      });
    }
  }, 1000);

  function playGentleChime() {
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(660, ctx.currentTime);
      osc.frequency.setValueAtTime(880, ctx.currentTime + 0.18);
      gain.gain.setValueAtTime(0.15, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.7);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.7);
    } catch {
      // Ignore if AudioContext is blocked
    }
  }

  // Milestones Tab
  function renderMilestonesTab() {
    const child = getActiveChild();
    const container = document.getElementById('milestonesContainer');
    container.innerHTML = '';

    state.milestones.forEach((m) => {
      const unlocked = child.lifetimeStars >= m.targetStars;
      const pct = Math.min(100, Math.round((child.lifetimeStars / m.targetStars) * 100));

      const card = document.createElement('div');
      card.className = `milestone-card ${unlocked ? 'unlocked' : ''}`;
      card.innerHTML = `
        <div class="milestone-header">
          <div style="display:flex;align-items:center;gap:10px;">
            <span class="milestone-badge">${m.icon}</span>
            <div>
              <h4 style="margin:0;font-size:1rem;">${escapeHtml(m.title)}</h4>
              <span class="muted" style="font-size:0.8rem;">Mốc ${m.targetStars} ⭐ tích lũy</span>
            </div>
          </div>
          <span class="pill ${unlocked ? 'pill-green' : 'pill-red'}" style="${unlocked ? '' : 'background:var(--surface-soft);color:var(--muted);'}">
            ${unlocked ? 'Đã đạt ✓' : `${child.lifetimeStars}/${m.targetStars} ⭐`}
          </span>
        </div>
        <div class="progress-track">
          <div class="progress-fill" style="width:${pct}%"></div>
        </div>
        <p class="muted" style="font-size:0.83rem;margin:6px 0 0;">🎁 ${escapeHtml(m.rewardNote)}</p>
      `;
      container.appendChild(card);
    });
  }

  // History & Weekly Summary Tab
  function renderHistoryTab() {
    const filterSelect = document.getElementById('historyFilterSelect');
    const prevVal = filterSelect.value || 'all';
    filterSelect.innerHTML = '<option value="all">Tất cả các con</option>';
    state.children.forEach((c) => {
      const opt = document.createElement('option');
      opt.value = c.id;
      opt.textContent = `${c.avatar} ${c.name} (${c.grade})`;
      filterSelect.appendChild(opt);
    });
    filterSelect.value = prevVal;

    const filterChildId = filterSelect.value;
    const sevenDaysAgo = new Date(Date.now() - 7 * 86400000).toISOString();
    const recent = state.history.filter(
      (h) => h.timestamp >= sevenDaysAgo && (filterChildId === 'all' || h.childId === filterChildId)
    );

    const goodCount = recent.filter((h) => h.kind === 'good').length;
    const badCount = recent.filter((h) => h.kind === 'bad').length;
    const totalEarned = recent.filter((h) => h.kind === 'good').reduce((s, h) => s + h.delta, 0);
    const totalMins = recent.filter((h) => h.kind === 'reward').reduce((s, h) => s + (h.minutes || 0), 0);

    document.getElementById('weeklySummary').innerHTML = `
      <div class="stat-box">
        <div class="stat-label">Việc tốt (7 ngày)</div>
        <div class="stat-value" style="color:var(--green);">${goodCount} lần (+${totalEarned} ⭐)</div>
      </div>
      <div class="stat-box">
        <div class="stat-label">Việc cần nhắc (7 ngày)</div>
        <div class="stat-value" style="color:var(--red);">${badCount} lần</div>
      </div>
      <div class="stat-box">
        <div class="stat-label">Giờ thiết bị đã đổi</div>
        <div class="stat-value" style="color:var(--primary);">${totalMins} phút</div>
      </div>
    `;

    const list = document.getElementById('historyList');
    const filtered = state.history.filter((h) => filterChildId === 'all' || h.childId === filterChildId);
    if (filtered.length === 0) {
      list.innerHTML = '<div class="empty-state">Chưa có lịch sử nào. Hãy bắt đầu chấm điểm cho các con!</div>';
      return;
    }

    list.innerHTML = '';
    filtered.slice(0, 60).forEach((item) => {
      const child = state.children.find((c) => c.id === item.childId);
      const timeStr = new Date(item.timestamp).toLocaleString('vi-VN', {
        day: '2-digit',
        month: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
      });
      const deltaClass = item.kind === 'reward' ? 'reward' : item.delta >= 0 ? 'pos' : 'neg';
      const deltaText = item.delta >= 0 ? `+${item.delta} ⭐` : `${item.delta} ⭐`;

      const row = document.createElement('div');
      row.className = 'history-item';
      row.innerHTML = `
        <div class="history-left">
          <span style="font-size:20px;">${item.icon}</span>
          <div>
            <div style="font-weight:600;font-size:0.92rem;">${escapeHtml(item.title)}</div>
            <div class="muted" style="font-size:0.78rem;">${child ? `${child.avatar} ${escapeHtml(child.name)}` : ''} • ${timeStr}</div>
          </div>
        </div>
        <div style="display:flex;align-items:center;gap:10px;">
          <span class="history-delta ${deltaClass}">${deltaText}</span>
          <button type="button" class="edit-icon-btn" title="Xóa dòng này">🗑️</button>
        </div>
      `;

      row.querySelector('.edit-icon-btn').addEventListener('click', () => {
        requireParent(() => {
          state.history = state.history.filter((h) => h.id !== item.id);
          saveState();
          renderAll();
          showToast('Đã xóa mục khỏi lịch sử.');
        });
      });

      list.appendChild(row);
    });
  }

  document.getElementById('historyFilterSelect').addEventListener('change', renderHistoryTab);

  // Tabs
  document.querySelectorAll('.tab').forEach((tabBtn) => {
    tabBtn.addEventListener('click', () => {
      document.querySelectorAll('.tab').forEach((t) => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      document.querySelectorAll('.tab-panel').forEach((p) => p.classList.remove('active'));

      tabBtn.classList.add('active');
      tabBtn.setAttribute('aria-selected', 'true');
      document.getElementById(`tab-${tabBtn.dataset.tab}`).classList.add('active');
    });
  });

  // Modals helpers
  function openModal(id) {
    document.getElementById(id).classList.remove('hidden');
  }

  function closeModal(id) {
    document.getElementById(id).classList.add('hidden');
  }

  document.querySelectorAll('[data-close]').forEach((el) => {
    el.addEventListener('click', () => closeModal(el.dataset.close));
  });

  // Task Modal (per-child editing & creation)
  function openTaskModal(task = null) {
    const child = getActiveChild();
    const targetField = document.getElementById('taskTargetField');
    const delBtn = document.getElementById('deleteTaskBtn');

    if (task) {
      document.getElementById('taskModalTitle').textContent = `Chỉnh sửa việc (${child.name})`;
      document.getElementById('taskIdInput').value = task.id;
      document.getElementById('taskTypeInput').value = task.type;
      document.getElementById('taskIconInput').value = task.icon;
      document.getElementById('taskTitleInput').value = task.title;
      document.getElementById('taskPointsInput').value = task.points;
      document.getElementById('taskCategoryInput').value = task.category;
      targetField.classList.add('hidden');
      delBtn.classList.remove('hidden');
    } else {
      document.getElementById('taskModalTitle').textContent = `Thêm việc mới (${child.name})`;
      document.getElementById('taskIdInput').value = '';
      document.getElementById('taskTypeInput').value = 'good';
      document.getElementById('taskIconInput').value = '⭐';
      document.getElementById('taskTitleInput').value = '';
      document.getElementById('taskPointsInput').value = 3;
      document.getElementById('taskCategoryInput').value = 'Việc nhà';
      document.getElementById('taskTargetInput').value = 'current';
      targetField.classList.remove('hidden');
      delBtn.classList.add('hidden');
    }
    openModal('taskModal');
  }

  document.getElementById('quickAddTaskBtn').addEventListener('click', () => {
    requireParent(() => openTaskModal(null));
  });

  document.getElementById('taskForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const id = document.getElementById('taskIdInput').value;
    const baseData = {
      type: document.getElementById('taskTypeInput').value,
      icon: document.getElementById('taskIconInput').value.trim() || '⭐',
      title: document.getElementById('taskTitleInput').value.trim(),
      points: Math.max(1, Number(document.getElementById('taskPointsInput').value) || 1),
      category: document.getElementById('taskCategoryInput').value,
    };

    if (id) {
      state.tasks = state.tasks.map((t) => (t.id === id ? { ...t, ...baseData } : t));
    } else {
      const targetMode = document.getElementById('taskTargetInput').value;
      if (targetMode === 'both') {
        state.children.forEach((c) => {
          state.tasks.unshift({
            id: `t_${Date.now()}_${c.id}_${Math.random().toString(36).slice(2, 5)}`,
            childId: c.id,
            ...baseData,
          });
        });
      } else {
        const child = getActiveChild();
        state.tasks.unshift({
          id: `t_${Date.now()}_${child.id}`,
          childId: child.id,
          ...baseData,
        });
      }
    }
    saveState();
    closeModal('taskModal');
    renderAll();
    showToast('Đã lưu danh sách việc.');
  });

  document.getElementById('deleteTaskBtn').addEventListener('click', () => {
    const id = document.getElementById('taskIdInput').value;
    state.tasks = state.tasks.filter((t) => t.id !== id);
    saveState();
    closeModal('taskModal');
    renderAll();
    showToast('Đã xóa việc.');
  });

  // Reward Modal
  function openRewardModal(reward = null) {
    const delBtn = document.getElementById('deleteRewardBtn');
    if (reward) {
      document.getElementById('rewardModalTitle').textContent = 'Chỉnh sửa phần thưởng';
      document.getElementById('rewardIdInput').value = reward.id;
      document.getElementById('rewardIconInput').value = reward.icon;
      document.getElementById('rewardTitleInput').value = reward.title;
      document.getElementById('rewardCostInput').value = reward.cost;
      document.getElementById('rewardMinutesInput').value = reward.minutes || 0;
      document.getElementById('rewardDescInput').value = reward.desc || '';
      delBtn.classList.remove('hidden');
    } else {
      document.getElementById('rewardModalTitle').textContent = 'Thêm phần thưởng mới';
      document.getElementById('rewardIdInput').value = '';
      document.getElementById('rewardIconInput').value = '🎁';
      document.getElementById('rewardTitleInput').value = '';
      document.getElementById('rewardCostInput').value = 5;
      document.getElementById('rewardMinutesInput').value = 0;
      document.getElementById('rewardDescInput').value = '';
      delBtn.classList.add('hidden');
    }
    openModal('rewardModal');
  }

  document.getElementById('quickAddRewardBtn').addEventListener('click', () => {
    requireParent(() => openRewardModal(null));
  });

  document.getElementById('rewardForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const id = document.getElementById('rewardIdInput').value;
    const payload = {
      id: id || `r_${Date.now()}`,
      icon: document.getElementById('rewardIconInput').value.trim() || '🎁',
      title: document.getElementById('rewardTitleInput').value.trim(),
      cost: Math.max(1, Number(document.getElementById('rewardCostInput').value) || 1),
      minutes: Math.max(0, Number(document.getElementById('rewardMinutesInput').value) || 0),
      desc: document.getElementById('rewardDescInput').value.trim(),
    };

    if (id) {
      state.rewards = state.rewards.map((r) => (r.id === id ? payload : r));
    } else {
      state.rewards.push(payload);
    }
    saveState();
    closeModal('rewardModal');
    renderAll();
    showToast('Đã lưu phần thưởng.');
  });

  document.getElementById('deleteRewardBtn').addEventListener('click', () => {
    const id = document.getElementById('rewardIdInput').value;
    state.rewards = state.rewards.filter((r) => r.id !== id);
    saveState();
    closeModal('rewardModal');
    renderAll();
    showToast('Đã xóa phần thưởng.');
  });

  // Custom Point Modal
  document.getElementById('customPointBtn').addEventListener('click', () => {
    requireParent(() => {
      document.getElementById('customPointNote').value = '';
      openModal('customPointModal');
    });
  });

  document.getElementById('customPointForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const type = document.getElementById('customPointType').value;
    const amount = Math.max(1, Number(document.getElementById('customPointAmount').value) || 1);
    const note = document.getElementById('customPointNote').value.trim();
    closeModal('customPointModal');
    applyTaskScore({
      type,
      icon: type === 'good' ? '✨' : '⚠️',
      title: note,
      points: amount,
    });
  });

  // Settings Modal + LAN URL lookup
  async function loadLanUrls() {
    const box = document.getElementById('lanUrlBox');
    try {
      const res = await fetch('/api/network-info');
      const data = await res.json();
      if (data.vercel) {
        box.textContent = `Trên iPad/điện thoại, mở Safari và truy cập: ${window.location.origin}`;
      } else if (data.urls && data.urls.length > 0) {
        box.textContent = `Trên iPad/điện thoại cùng Wi-Fi, mở Safari và truy cập: ${data.urls.join(' hoặc ')}`;
      } else {
        box.textContent = `Mở trình duyệt trên cùng Wi-Fi với địa chỉ IP máy tính, cổng ${data.port || 8765}.`;
      }
    } catch {
      box.textContent = `Mở trình duyệt và truy cập: ${window.location.origin}`;
    }
  }

  document.getElementById('openSettingsBtn').addEventListener('click', () => {
    requireParent(() => {
      const container = document.getElementById('childrenSettingsContainer');
      container.innerHTML = '';
      state.children.forEach((c, idx) => {
        const box = document.createElement('div');
        box.className = 'child-setting-box';
        box.innerHTML = `
          <strong>Bé ${idx + 1}</strong>
          <div class="field-row">
            <input class="input child-avatar-in" data-id="${c.id}" value="${escapeHtml(c.avatar)}" maxlength="4" style="width:64px;" />
            <input class="input child-name-in" data-id="${c.id}" value="${escapeHtml(c.name)}" placeholder="Tên bé" style="flex:1;" />
          </div>
          <input class="input child-grade-in" data-id="${c.id}" value="${escapeHtml(c.grade)}" placeholder="Lớp học" />
        `;
        container.appendChild(box);
      });

      document.getElementById('settingMinsPerStar').value = state.settings.minutesPerStar;
      document.getElementById('settingDailyCap').value = state.settings.dailyCapMinutes;
      document.getElementById('settingPin').value = state.settings.parentPin || '';
      loadLanUrls();
      openModal('settingsModal');
    });
  });

  document.getElementById('settingsForm').addEventListener('submit', (e) => {
    e.preventDefault();
    state.children.forEach((c) => {
      const avatar = document.querySelector(`.child-avatar-in[data-id="${c.id}"]`)?.value.trim();
      const name = document.querySelector(`.child-name-in[data-id="${c.id}"]`)?.value.trim();
      const grade = document.querySelector(`.child-grade-in[data-id="${c.id}"]`)?.value.trim();
      if (avatar) c.avatar = avatar;
      if (name) c.name = name;
      if (grade) c.grade = grade;
    });

    state.settings.minutesPerStar = Math.max(1, Number(document.getElementById('settingMinsPerStar').value) || 5);
    state.settings.dailyCapMinutes = Math.max(10, Number(document.getElementById('settingDailyCap').value) || 60);
    state.settings.parentPin = document.getElementById('settingPin').value.trim();
    isParentUnlocked = true;

    saveState();
    closeModal('settingsModal');
    renderAll();
    showToast('Đã lưu cài đặt gia đình.');
  });

  // Export / Import / Reset
  document.getElementById('exportDataBtn').addEventListener('click', () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `bang-sao-ngoan-${todayKey()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  });

  document.getElementById('importDataInput').addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const imported = JSON.parse(reader.result);
        if (!imported.children || !imported.tasks) throw new Error('Invalid');
        state = normalizeState(imported);
        saveState();
        closeModal('settingsModal');
        renderAll();
        showToast('Đã khôi phục dữ liệu thành công!');
      } catch {
        alert('File sao lưu không hợp lệ.');
      }
    };
    reader.readAsText(file);
  });

  document.getElementById('resetDefaultBtn').addEventListener('click', () => {
    if (!confirm('Khôi phục toàn bộ về dữ liệu mặc định? Lịch sử hiện tại sẽ bị xóa.')) return;
    state = clone(DEFAULT_STATE);
    isParentUnlocked = true;
    saveState();
    closeModal('settingsModal');
    renderAll();
    showToast('Đã khôi phục mặc định.');
  });

  // PIN toggle & verification
  document.getElementById('pinStatusBtn').addEventListener('click', () => {
    if (!state.settings.parentPin) {
      document.getElementById('openSettingsBtn').click();
      return;
    }
    if (isParentUnlocked) {
      isParentUnlocked = false;
      renderPinStatus();
      showToast('🔒 Đã chuyển sang chế độ bé (chỉ xem).');
    } else {
      requireParent(() => {
        renderPinStatus();
        showToast('🔓 Đã mở khóa chế độ phụ huynh.');
      });
    }
  });

  document.getElementById('pinForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const entered = document.getElementById('pinPromptInput').value.trim();
    if (entered === state.settings.parentPin) {
      isParentUnlocked = true;
      closeModal('pinModal');
      renderPinStatus();
      if (pendingPinCallback) {
        const cb = pendingPinCallback;
        pendingPinCallback = null;
        cb();
      }
    } else {
      document.getElementById('pinErrorMsg').classList.remove('hidden');
    }
  });

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  renderAll();
  initFromServer();
})();
