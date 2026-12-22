(() => {
  const STORAGE_KEY = 'bang_sao_ngoan_v3';

  const CHILD_PALETTE = [
    { color: '#2563eb', softColor: '#eff6ff', avatar: '🚀' },
    { color: '#db2777', softColor: '#fdf2f8', avatar: '🌸' },
    { color: '#16a34a', softColor: '#f0fdf4', avatar: '🌟' },
    { color: '#7c3aed', softColor: '#f5f3ff', avatar: '🦄' },
    { color: '#d97706', softColor: '#fffbeb', avatar: '🦁' },
    { color: '#0891b2', softColor: '#ecfeff', avatar: '🐬' },
  ];

  const BASE_TASKS = [
    { groupId: 'g_score10', type: 'good', icon: '💯', title: 'Đạt điểm 10 ở trường', points: 15, category: 'Học tập' },
    { groupId: 'g_score9', type: 'good', icon: '🎯', title: 'Đạt điểm 9 ở trường', points: 10, category: 'Học tập' },
    { groupId: 'g_dishes', type: 'good', icon: '🍽️', title: 'Rửa bát giúp bố mẹ', points: 3, category: 'Việc nhà' },
    { groupId: 'g_study', type: 'good', icon: '📖', title: 'Học bài đầy đủ, tập trung', points: 3, category: 'Học tập' },
    { groupId: 'g_self', type: 'good', icon: '💡', title: 'Ý thức tự giác', points: 3, category: 'Tự lập' },
    { groupId: 'g_prep', type: 'good', icon: '🎒', title: 'Chuẩn bị sách vở & quần áo ngày mai', points: 1, category: 'Tự lập' },
    { groupId: 'g_help', type: 'good', icon: '🌟', title: 'Tự giác giúp đỡ việc khác', points: 3, category: 'Việc nhà' },

    { groupId: 'b_late', type: 'bad', icon: '⏳', title: 'Làm bài tập trễ / chưa xong đúng giờ', points: 4, category: 'Học tập' },
    { groupId: 'b_messy', type: 'bad', icon: '🧸', title: 'Bày bừa, không dọn đồ sau khi chơi', points: 2, category: 'Kỷ luật' },
    { groupId: 'b_screen', type: 'bad', icon: '📱', title: 'Xem TV / iPad quá giờ quy định', points: 5, category: 'Kỷ luật' },
    { groupId: 'b_disrespect', type: 'bad', icon: '😠', title: 'Cãi lời / chưa lễ phép với người lớn', points: 3, category: 'Kỷ luật' },
  ];

  function createTasksForChild(childId) {
    return BASE_TASKS.map((tpl, idx) => ({
      id: `t_${childId}_${idx + 1}_${Math.random().toString(36).slice(2, 5)}`,
      childId,
      ...tpl,
    }));
  }

  function createInitialTasks(children) {
    return children.flatMap((child) => createTasksForChild(child.id));
  }

  const DEFAULT_CHILDREN = [
    {
      id: 'boy-g2',
      name: 'Bé Trai',
      grade: 'Lớp 2',
      avatar: '🚀',
      avatarImage: '',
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
      avatarImage: '',
      color: '#db2777',
      softColor: '#fdf2f8',
      stars: 12,
      lifetimeStars: 12,
    },
  ];

  const DEFAULT_MILESTONES = [
    { id: 'm1', icon: '🐝', title: 'Ong Chăm Chỉ', targetStars: 50, rewardNote: 'Khen thưởng đặc biệt + huy hiệu đầu tiên' },
    { id: 'm2', icon: '🌟', title: 'Ngôi Sao Khởi Đầu', targetStars: 100, rewardNote: 'Một ly trà sữa / kem hoặc món ăn vặt yêu thích' },
    { id: 'm3', icon: '🛡️', title: 'Hiệp Sĩ Gọn Gàng', targetStars: 150, rewardNote: 'Tự chọn 1 hoạt động cuối tuần (công viên / xem phim)' },
    { id: 'm4', icon: '🎖️', title: 'Chiến Binh Kỷ Luật', targetStars: 200, rewardNote: 'Thêm 30 phút vui chơi cuối tuần cùng gia đình' },
    { id: 'm5', icon: '👑', title: 'Siêu Sao Gia Đình', targetStars: 300, rewardNote: 'Món quà nhỏ do bố mẹ & con cùng chọn' },
    { id: 'm6', icon: '💎', title: 'Viên Ngọc Sáng Giá', targetStars: 400, rewardNote: 'Đi nhà sách chọn truyện / bộ đồ chơi sáng tạo' },
    { id: 'm7', icon: '🏆', title: 'Thủ Lĩnh Tự Lập', targetStars: 500, rewardNote: 'Phần thưởng đặc biệt giữa kỳ' },
    { id: 'm8', icon: '🦅', title: 'Đại Bàng Kiên Trì', targetStars: 750, rewardNote: 'Một buổi đi chơi khu vui chơi / rạp phim tự chọn' },
    { id: 'm9', icon: '🚀', title: 'Huyền Thoại Tí Hon', targetStars: 1000, rewardNote: 'Món quà lớn mơ ước trong danh sách của bé' },
    { id: 'm10', icon: '🌠', title: 'Nhà Thám Hiểm Vũ Trụ', targetStars: 1500, rewardNote: 'Chuyến dã ngoại cuối tuần theo ý thích của bé' },
    { id: 'm11', icon: '🐉', title: 'Rồng Vàng Xuất Sắc', targetStars: 2000, rewardNote: 'Phần thưởng đặc biệt cuối học kỳ' },
    { id: 'm12', icon: '🌈', title: 'Bậc Thầy Toàn Năng', targetStars: 3000, rewardNote: 'Danh hiệu cao nhất năm + phần thưởng siêu đặc biệt' },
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
    milestones: DEFAULT_MILESTONES,
    migrations: { v4_milestones_scores: true },
    activeTimers: [],
    history: [],
  };

  let state = loadLocalCache();
  let isParentUnlocked = !state.settings.parentPin;
  let pendingPinCallback = null;
  let lastUndoAction = null;
  let toastTimeout = null;
  let isSaving = false;

  // Draft children list while editing in Settings modal
  let settingsDraftChildren = [];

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
      milestones: Array.isArray(raw?.milestones) && raw.milestones.length ? raw.milestones : clone(DEFAULT_MILESTONES),
      migrations: { ...(raw?.migrations || {}) },
    };

    if (Array.isArray(merged.children)) {
      merged.children = merged.children.map((c, idx) => {
        const pal = CHILD_PALETTE[idx % CHILD_PALETTE.length];
        return {
          avatarImage: '',
          color: pal.color,
          softColor: pal.softColor,
          ...c,
        };
      });
    }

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

    // One-time non-destructive upgrade for existing databases:
    // Preserves all existing data while appending new milestones & score 9/10 tasks.
    if (!merged.migrations.v4_milestones_scores) {
      const existingTargets = new Set(merged.milestones.map((m) => Number(m.targetStars)));
      DEFAULT_MILESTONES.forEach((m) => {
        if (!existingTargets.has(m.targetStars)) {
          merged.milestones.push({ ...m, id: `m_${m.targetStars}_${Math.random().toString(36).slice(2, 5)}` });
          existingTargets.add(m.targetStars);
        }
      });

      const scoreTemplates = BASE_TASKS.filter((t) => t.groupId === 'g_score10' || t.groupId === 'g_score9');
      merged.children.forEach((child) => {
        scoreTemplates.forEach((tpl) => {
          const alreadyHas = merged.tasks.some(
            (t) => t.childId === child.id && (t.groupId === tpl.groupId || t.title === tpl.title)
          );
          if (!alreadyHas) {
            merged.tasks.unshift({
              id: `t_${child.id}_${tpl.groupId}_${Math.random().toString(36).slice(2, 5)}`,
              childId: child.id,
              ...tpl,
            });
          }
        });
      });

      merged.migrations.v4_milestones_scores = true;
      merged._needsMigrationSave = true;
    }

    merged.milestones.sort((a, b) => (a.targetStars || 0) - (b.targetStars || 0));
    return merged;
  }

  let currentUser = null;
  let authMode = 'login';
  const REMEMBER_EMAIL_KEY = 'bsn_remembered_email';

  function storageKeyForUser() {
    return currentUser ? `${STORAGE_KEY}_${currentUser.id}` : STORAGE_KEY;
  }

  function loadLocalCache() {
    try {
      const raw = localStorage.getItem(storageKeyForUser());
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
    if (!currentUser) return;
    state.updatedAt = Date.now();
    localStorage.setItem(storageKeyForUser(), JSON.stringify(state));
    isSaving = true;
    setSyncStatus('saving', '🟡 Đang đồng bộ...');
    try {
      const res = await fetch('/api/state', {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ state }),
      });
      if (res.status === 401) {
        showAuthScreen();
        return;
      }
      if (!res.ok) throw new Error('HTTP ' + res.status);
      setSyncStatus('synced', '🟢 Đã đồng bộ');
    } catch {
      setSyncStatus('offline', '🔴 Lưu tạm trên máy');
    } finally {
      isSaving = false;
    }
  }

  async function initFromServer() {
    if (!currentUser) return;
    try {
      const res = await fetch('/api/state', { cache: 'no-store', credentials: 'same-origin' });
      if (res.status === 401) {
        showAuthScreen();
        return;
      }
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const data = await res.json();
      if (data.exists && data.state) {
        state = normalizeState(data.state);
        const shouldSaveMigrated = Boolean(state._needsMigrationSave);
        delete state._needsMigrationSave;
        localStorage.setItem(storageKeyForUser(), JSON.stringify(state));
        isParentUnlocked = !state.settings.parentPin;
        setSyncStatus('synced', '🟢 Đã đồng bộ');
        renderAll();
        if (shouldSaveMigrated) {
          await saveState();
        }
      } else {
        state = clone(DEFAULT_STATE);
        isParentUnlocked = true;
        renderAll();
        await saveState();
      }
    } catch {
      setSyncStatus('offline', '🔴 Chưa kết nối máy chủ');
    }
  }

  function isAnyModalOpen() {
    return Array.from(document.querySelectorAll('.modal')).some((m) => !m.classList.contains('hidden'));
  }

  setInterval(async () => {
    if (!currentUser || isSaving || isAnyModalOpen()) return;
    try {
      const res = await fetch('/api/state', { cache: 'no-store', credentials: 'same-origin' });
      if (res.status === 401) {
        showAuthScreen();
        return;
      }
      if (!res.ok) return;
      const data = await res.json();
      if (data.exists && data.state && (data.state.updatedAt || 0) > (state.updatedAt || 0)) {
        const currentSelectedChild = state.activeChildId;
        state = normalizeState(data.state);
        if (state.children.some((c) => c.id === currentSelectedChild)) {
          state.activeChildId = currentSelectedChild;
        }
        localStorage.setItem(storageKeyForUser(), JSON.stringify(state));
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

  function renderAvatarHtml(child, inline = false) {
    if (child && child.avatarImage) {
      const cls = inline ? ' class="avatar-inline-img"' : '';
      return `<img src="${child.avatarImage}" alt="${escapeHtml(child.name)}"${cls} />`;
    }
    return escapeHtml(child?.avatar || '⭐');
  }

  function resizeAvatarFile(file, size = 160) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error('Không đọc được ảnh.'));
      reader.onload = () => {
        const img = new Image();
        img.onerror = () => reject(new Error('File ảnh không hợp lệ.'));
        img.onload = () => {
          const canvas = document.createElement('canvas');
          canvas.width = size;
          canvas.height = size;
          const ctx = canvas.getContext('2d');
          const minSide = Math.min(img.width, img.height);
          const sx = (img.width - minSide) / 2;
          const sy = (img.height - minSide) / 2;
          ctx.drawImage(img, sx, sy, minSide, minSide, 0, 0, size, size);
          resolve(canvas.toDataURL('image/jpeg', 0.82));
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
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
    const sorted = [...state.milestones].sort((a, b) => a.targetStars - b.targetStars);
    const unlocked = sorted.filter((m) => lifetimeStars >= m.targetStars);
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
          <div class="child-avatar">${renderAvatarHtml(child, false)}</div>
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

  let fxHideTimer = null;
  let fxRemoveTimer = null;

  const GOOD_CHEERS = [
    'Tuyệt vời quá! 🎉',
    'Xuất sắc luôn! 🌟',
    'Hoan hô bé ngoan! 👏',
    'Siêu đỉnh luôn! 🚀',
    'Bố mẹ rất tự hào! 💛',
  ];

  const BAD_CHEERS = [
    'Ôi không! Cố gắng hơn nhé!',
    'Nhắc nhở nhẹ nè!',
    'Lần sau rút kinh nghiệm nha!',
    'Chú ý hơn lần tới nhé!',
  ];

  function playScoreSound(isGood) {
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const now = ctx.currentTime;
      const notes = isGood
        ? [523.25, 659.25, 783.99, 1046.5] // C5 -> E5 -> G5 -> C6 fanfare
        : [392.0, 369.99, 329.63, 261.63]; // Descending gentle trombone

      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = isGood ? 'triangle' : 'sawtooth';
        const start = now + idx * (isGood ? 0.08 : 0.11);
        const dur = idx === notes.length - 1 ? 0.42 : 0.14;
        osc.frequency.setValueAtTime(freq, start);
        gain.gain.setValueAtTime(isGood ? 0.16 : 0.08, start);
        gain.gain.exponentialRampToValueAtTime(0.001, start + dur);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(start);
        osc.stop(start + dur);
      });
    } catch {
      // Ignore if AudioContext is blocked
    }
  }

  function hideScoreAnimation() {
    const overlay = document.getElementById('fxOverlay');
    if (!overlay || overlay.classList.contains('hidden')) return;
    clearTimeout(fxHideTimer);
    clearTimeout(fxRemoveTimer);
    overlay.classList.add('fx-leaving');
    fxRemoveTimer = setTimeout(() => {
      overlay.classList.add('hidden');
      overlay.classList.remove('fx-leaving', 'fx-good', 'fx-bad');
      document.getElementById('fxParticles').innerHTML = '';
    }, 280);
  }

  document.getElementById('fxOverlay').addEventListener('click', hideScoreAnimation);

  function showScoreAnimation(child, task, delta) {
    const overlay = document.getElementById('fxOverlay');
    const particlesEl = document.getElementById('fxParticles');
    const avatarEl = document.getElementById('fxAvatar');
    const deltaEl = document.getElementById('fxDelta');
    const cheerEl = document.getElementById('fxCheer');
    const taskEl = document.getElementById('fxTask');
    const cardEl = document.getElementById('fxCard');
    const ringEl = document.getElementById('fxRing');

    clearTimeout(fxHideTimer);
    clearTimeout(fxRemoveTimer);

    const isGood = delta > 0;
    const cheers = isGood ? GOOD_CHEERS : BAD_CHEERS;
    const cheerText = cheers[Math.floor(Math.random() * cheers.length)];

    overlay.classList.remove('hidden', 'fx-leaving', 'fx-good', 'fx-bad');
    // Force reflow so CSS animations replay cleanly on rapid clicks
    void overlay.offsetWidth;
    overlay.classList.add(isGood ? 'fx-good' : 'fx-bad');

    // Replay card & ring animations
    cardEl.style.animation = 'none';
    ringEl.style.animation = 'none';
    void cardEl.offsetWidth;
    cardEl.style.animation = '';
    ringEl.style.animation = '';

    avatarEl.innerHTML = renderAvatarHtml(child, false);
    deltaEl.textContent = `${isGood ? '+' : ''}${delta} ⭐`;
    cheerEl.textContent = `${child.name} — ${cheerText}`;
    taskEl.textContent = `${task.icon} ${task.title}`;

    // Spawn 38 animated particles
    particlesEl.innerHTML = '';
    const icons = isGood
      ? ['⭐', '🌟', '✨', '🎉', '🎊', '💛', '🏆']
      : ['⚡', '🌧️', '⚠️', '💔', '💨'];
    const count = isGood ? 38 : 24;
    for (let i = 0; i < count; i++) {
      const span = document.createElement('span');
      span.className = 'fx-particle';
      span.textContent = icons[i % icons.length];
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
      const dist = 140 + Math.random() * 240;
      const tx = Math.round(Math.cos(angle) * dist);
      const ty = Math.round(Math.sin(angle) * dist + (isGood ? -20 : 60));
      const rot = Math.round((Math.random() - 0.5) * 540);
      const size = Math.round(18 + Math.random() * 20);
      const dur = (0.9 + Math.random() * 0.65).toFixed(2);
      const delay = (Math.random() * 0.14).toFixed(2);
      span.style.setProperty('--tx', `${tx}px`);
      span.style.setProperty('--ty', `${ty}px`);
      span.style.setProperty('--rot', `${rot}deg`);
      span.style.setProperty('--size', `${size}px`);
      span.style.setProperty('--dur', `${dur}s`);
      span.style.setProperty('--delay', `${delay}s`);
      particlesEl.appendChild(span);
    }

    playScoreSound(isGood);

    fxHideTimer = setTimeout(hideScoreAnimation, 1850);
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

    showScoreAnimation(child, task, delta);

    const sign = delta > 0 ? '+' : '';
    showToast(`${child.name}: ${sign}${delta} ⭐ (${task.title})`, () => {
      hideScoreAnimation();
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
      const label = mins === 60 ? '1 tiếng' : `${mins} phút`;
      btn.textContent = `Đổi ${label} (${starsNeeded} ⭐)`;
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
      const title = mins === 60 ? '1 tiếng iPad / TV' : `${mins} phút iPad / TV`;
      requireParent(() => {
        redeemReward({
          id: `quick_${mins}`,
          icon: '📱',
          title,
          cost,
          minutes: mins,
        });
      });
    });
  });

  // Multi-timer management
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
          <span class="timer-card-child">${child ? `${renderAvatarHtml(child, true)} ${escapeHtml(child.name)}` : 'Bé'}</span>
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
      // Ignore
    }
  }

  // Milestones Tab (customizable)
  function renderMilestonesTab() {
    const child = getActiveChild();
    const container = document.getElementById('milestonesContainer');
    container.innerHTML = '';

    const sorted = [...state.milestones].sort((a, b) => a.targetStars - b.targetStars);
    if (sorted.length === 0) {
      container.innerHTML = '<div class="empty-state">Chưa có mốc sao nào. Bấm "+ Thêm mốc sao" để tạo.</div>';
      return;
    }

    sorted.forEach((m) => {
      const unlocked = child.lifetimeStars >= m.targetStars;
      const pct = Math.min(100, Math.round((child.lifetimeStars / Math.max(1, m.targetStars)) * 100));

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
          <div style="display:flex;align-items:center;gap:6px;">
            <span class="pill ${unlocked ? 'pill-green' : 'pill-red'}" style="${unlocked ? '' : 'background:var(--surface-soft);color:var(--muted);'}">
              ${unlocked ? 'Đã đạt ✓' : `${child.lifetimeStars}/${m.targetStars} ⭐`}
            </span>
            <button type="button" class="edit-icon-btn" title="Sửa mốc sao" aria-label="Sửa">✏️</button>
          </div>
        </div>
        <div class="progress-track">
          <div class="progress-fill" style="width:${pct}%"></div>
        </div>
        <p class="muted" style="font-size:0.83rem;margin:6px 0 0;">🎁 ${escapeHtml(m.rewardNote)}</p>
      `;

      card.querySelector('.edit-icon-btn').addEventListener('click', () => {
        requireParent(() => openMilestoneModal(m));
      });

      container.appendChild(card);
    });
  }

  function openMilestoneModal(milestone = null) {
    const delBtn = document.getElementById('deleteMilestoneBtn');
    if (milestone) {
      document.getElementById('milestoneModalTitle').textContent = 'Chỉnh sửa mốc sao & huy hiệu';
      document.getElementById('milestoneIdInput').value = milestone.id;
      document.getElementById('milestoneIconInput').value = milestone.icon;
      document.getElementById('milestoneTitleInput').value = milestone.title;
      document.getElementById('milestoneTargetInput').value = milestone.targetStars;
      document.getElementById('milestoneRewardInput').value = milestone.rewardNote || '';
      delBtn.classList.remove('hidden');
    } else {
      document.getElementById('milestoneModalTitle').textContent = 'Thêm mốc sao & huy hiệu mới';
      document.getElementById('milestoneIdInput').value = '';
      document.getElementById('milestoneIconInput').value = '🏅';
      document.getElementById('milestoneTitleInput').value = '';
      document.getElementById('milestoneTargetInput').value = 200;
      document.getElementById('milestoneRewardInput').value = '';
      delBtn.classList.add('hidden');
    }
    openModal('milestoneModal');
  }

  document.getElementById('quickAddMilestoneBtn').addEventListener('click', () => {
    requireParent(() => openMilestoneModal(null));
  });

  // Adjust Lifetime Stars & Current Stars Modal
  document.getElementById('adjustLifetimeStarsBtn').addEventListener('click', () => {
    requireParent(() => {
      const child = getActiveChild();
      document.getElementById('adjustStarsChildInfo').textContent =
        `Đang điều chỉnh cho: ${child.name} (${child.grade})`;
      document.getElementById('adjustLifetimeInput').value = child.lifetimeStars;
      document.getElementById('adjustCurrentStarsInput').value = child.stars;
      openModal('adjustStarsModal');
    });
  });

  document.getElementById('adjustStarsForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const child = getActiveChild();
    const newLifetime = Math.max(0, Number(document.getElementById('adjustLifetimeInput').value) || 0);
    const newCurrent = Math.max(0, Number(document.getElementById('adjustCurrentStarsInput').value) || 0);
    const prevLifetime = child.lifetimeStars;
    const prevCurrent = child.stars;

    child.lifetimeStars = newLifetime;
    child.stars = newCurrent;
    saveState();
    closeModal('adjustStarsModal');
    renderAll();

    showToast(`✏️ Đã cập nhật sao của ${child.name} (Tích lũy: ${newLifetime} ⭐, Hiện có: ${newCurrent} ⭐)`, () => {
      child.lifetimeStars = prevLifetime;
      child.stars = prevCurrent;
      saveState();
      renderAll();
    });
  });

  document.getElementById('milestoneForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const id = document.getElementById('milestoneIdInput').value;
    const payload = {
      id: id || `m_${Date.now()}`,
      icon: document.getElementById('milestoneIconInput').value.trim() || '🏅',
      title: document.getElementById('milestoneTitleInput').value.trim(),
      targetStars: Math.max(1, Number(document.getElementById('milestoneTargetInput').value) || 50),
      rewardNote: document.getElementById('milestoneRewardInput').value.trim(),
    };

    if (id) {
      state.milestones = state.milestones.map((m) => (m.id === id ? payload : m));
    } else {
      state.milestones.push(payload);
    }
    state.milestones.sort((a, b) => a.targetStars - b.targetStars);
    saveState();
    closeModal('milestoneModal');
    renderAll();
    showToast('Đã lưu mốc sao & huy hiệu.');
  });

  document.getElementById('deleteMilestoneBtn').addEventListener('click', () => {
    const id = document.getElementById('milestoneIdInput').value;
    state.milestones = state.milestones.filter((m) => m.id !== id);
    saveState();
    closeModal('milestoneModal');
    renderAll();
    showToast('Đã xóa mốc sao.');
  });

  // History & Weekly Summary Tab
  function renderHistoryTab() {
    const filterSelect = document.getElementById('historyFilterSelect');
    const prevVal = filterSelect.value || 'all';
    filterSelect.innerHTML = '<option value="all">Tất cả các con</option>';
    state.children.forEach((c) => {
      const opt = document.createElement('option');
      opt.value = c.id;
      opt.textContent = `${c.name} (${c.grade})`;
      filterSelect.appendChild(opt);
    });
    filterSelect.value = state.children.some((c) => c.id === prevVal) ? prevVal : 'all';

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
            <div class="muted" style="font-size:0.78rem;">${child ? `${renderAvatarHtml(child, true)} ${escapeHtml(child.name)}` : ''} • ${timeStr}</div>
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

  // Task Modal
  function isMatchingTaskGroup(task, orig) {
    if (!orig) return false;
    if (task.id === orig.id) return true;
    if (orig.groupId && task.groupId && task.groupId === orig.groupId) return true;
    return task.type === orig.type && task.title === orig.title;
  }

  function openTaskModal(task = null) {
    const child = getActiveChild();
    const targetField = document.getElementById('taskTargetField');
    const delBtn = document.getElementById('deleteTaskBtn');
    const targetSelect = document.getElementById('taskTargetInput');

    targetField.classList.remove('hidden');

    if (task) {
      targetSelect.innerHTML = `
        <option value="all">Tất cả các bé (mặc định)</option>
        <option value="current">Chỉ chỉnh riêng cho bé này (${escapeHtml(child.name)})</option>
      `;
      targetSelect.value = 'all';
      document.getElementById('taskModalTitle').textContent = 'Chỉnh sửa việc';
      document.getElementById('taskIdInput').value = task.id;
      document.getElementById('taskTypeInput').value = task.type;
      document.getElementById('taskIconInput').value = task.icon;
      document.getElementById('taskTitleInput').value = task.title;
      document.getElementById('taskPointsInput').value = task.points;
      document.getElementById('taskCategoryInput').value = task.category;
      delBtn.classList.remove('hidden');
    } else {
      targetSelect.innerHTML = `
        <option value="all">Tất cả các bé (mặc định)</option>
        <option value="current">Chỉ thêm riêng cho bé này (${escapeHtml(child.name)})</option>
      `;
      targetSelect.value = 'all';
      document.getElementById('taskModalTitle').textContent = 'Thêm việc mới';
      document.getElementById('taskIdInput').value = '';
      document.getElementById('taskTypeInput').value = 'good';
      document.getElementById('taskIconInput').value = '⭐';
      document.getElementById('taskTitleInput').value = '';
      document.getElementById('taskPointsInput').value = 3;
      document.getElementById('taskCategoryInput').value = 'Việc nhà';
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
    const targetMode = document.getElementById('taskTargetInput').value;
    const baseData = {
      type: document.getElementById('taskTypeInput').value,
      icon: document.getElementById('taskIconInput').value.trim() || '⭐',
      title: document.getElementById('taskTitleInput').value.trim(),
      points: Math.max(1, Number(document.getElementById('taskPointsInput').value) || 1),
      category: document.getElementById('taskCategoryInput').value,
    };

    if (id) {
      const orig = state.tasks.find((t) => t.id === id);
      if (targetMode === 'all' && orig) {
        const sharedGroupId = orig.groupId || `grp_${Date.now()}`;
        state.tasks = state.tasks.map((t) =>
          isMatchingTaskGroup(t, orig) ? { ...t, ...baseData, groupId: sharedGroupId } : t
        );
      } else {
        state.tasks = state.tasks.map((t) =>
          t.id === id ? { ...t, ...baseData, groupId: null } : t
        );
      }
    } else if (targetMode === 'all') {
      const sharedGroupId = `grp_${Date.now()}`;
      state.children.forEach((c) => {
        state.tasks.unshift({
          id: `t_${Date.now()}_${c.id}_${Math.random().toString(36).slice(2, 5)}`,
          groupId: sharedGroupId,
          childId: c.id,
          ...baseData,
        });
      });
    } else {
      const child = getActiveChild();
      state.tasks.unshift({
        id: `t_${Date.now()}_${child.id}`,
        groupId: null,
        childId: child.id,
        ...baseData,
      });
    }
    saveState();
    closeModal('taskModal');
    renderAll();
    showToast(targetMode === 'all' ? 'Đã lưu cho tất cả các bé.' : `Đã lưu riêng cho ${getActiveChild().name}.`);
  });

  document.getElementById('deleteTaskBtn').addEventListener('click', () => {
    const id = document.getElementById('taskIdInput').value;
    const targetMode = document.getElementById('taskTargetInput').value;
    const orig = state.tasks.find((t) => t.id === id);
    if (targetMode === 'all' && orig) {
      state.tasks = state.tasks.filter((t) => !isMatchingTaskGroup(t, orig));
    } else {
      state.tasks = state.tasks.filter((t) => t.id !== id);
    }
    saveState();
    closeModal('taskModal');
    renderAll();
    showToast(targetMode === 'all' ? 'Đã xóa việc ở tất cả các bé.' : `Đã xóa việc của ${getActiveChild().name}.`);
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

  // Settings Modal (with Add/Remove Child & Avatar Upload)
  function syncDraftChildrenFromDOM() {
    settingsDraftChildren.forEach((c) => {
      const avatar = document.querySelector(`.child-avatar-in[data-id="${c.id}"]`)?.value.trim();
      const name = document.querySelector(`.child-name-in[data-id="${c.id}"]`)?.value.trim();
      const grade = document.querySelector(`.child-grade-in[data-id="${c.id}"]`)?.value.trim();
      if (avatar !== undefined && avatar) c.avatar = avatar;
      if (name !== undefined && name) c.name = name;
      if (grade !== undefined) c.grade = grade;
    });
  }

  function renderSettingsChildren() {
    const container = document.getElementById('childrenSettingsContainer');
    container.innerHTML = '';

    settingsDraftChildren.forEach((c, idx) => {
      const box = document.createElement('div');
      box.className = 'child-setting-box';
      box.innerHTML = `
        <div class="child-setting-head">
          <strong>Bé ${idx + 1}</strong>
          ${
            settingsDraftChildren.length > 1
              ? `<button type="button" class="edit-icon-btn remove-child-btn" data-id="${c.id}" title="Xóa bé này">🗑️ Xóa</button>`
              : ''
          }
        </div>
        <div class="child-avatar-upload-row">
          <div class="child-avatar-preview">${renderAvatarHtml(c, false)}</div>
          <div class="child-avatar-actions">
            <label class="btn btn-secondary btn-sm file-label">
              📷 Tải ảnh
              <input type="file" accept="image/*" class="child-avatar-file" data-id="${c.id}" hidden />
            </label>
            ${
              c.avatarImage
                ? `<button type="button" class="btn btn-ghost btn-sm clear-avatar-btn" data-id="${c.id}">Dùng icon</button>`
                : ''
            }
          </div>
        </div>
        <div class="field-row">
          <input class="input child-avatar-in" data-id="${c.id}" value="${escapeHtml(c.avatar)}" maxlength="4" style="width:64px;" title="Biểu tượng thay thế" />
          <input class="input child-name-in" data-id="${c.id}" value="${escapeHtml(c.name)}" placeholder="Tên bé" style="flex:1;" required />
        </div>
        <input class="input child-grade-in" data-id="${c.id}" value="${escapeHtml(c.grade)}" placeholder="Lớp học / Tuổi" />
      `;

      const fileInput = box.querySelector('.child-avatar-file');
      fileInput.addEventListener('change', async (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        try {
          syncDraftChildrenFromDOM();
          c.avatarImage = await resizeAvatarFile(file, 160);
          renderSettingsChildren();
        } catch (err) {
          alert(err.message || 'Không thể tải ảnh đại diện.');
        }
      });

      const clearBtn = box.querySelector('.clear-avatar-btn');
      if (clearBtn) {
        clearBtn.addEventListener('click', () => {
          syncDraftChildrenFromDOM();
          c.avatarImage = '';
          renderSettingsChildren();
        });
      }

      const removeBtn = box.querySelector('.remove-child-btn');
      if (removeBtn) {
        removeBtn.addEventListener('click', () => {
          if (!confirm(`Xóa hồ sơ của "${c.name}"?`)) return;
          syncDraftChildrenFromDOM();
          settingsDraftChildren = settingsDraftChildren.filter((item) => item.id !== c.id);
          renderSettingsChildren();
        });
      }

      container.appendChild(box);
    });
  }

  document.getElementById('addChildBtn').addEventListener('click', () => {
    syncDraftChildrenFromDOM();
    const idx = settingsDraftChildren.length;
    const pal = CHILD_PALETTE[idx % CHILD_PALETTE.length];
    settingsDraftChildren.push({
      id: `child_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
      name: `Bé ${idx + 1}`,
      grade: 'Lớp 1',
      avatar: pal.avatar,
      avatarImage: '',
      color: pal.color,
      softColor: pal.softColor,
      stars: 0,
      lifetimeStars: 0,
      _isNew: true,
    });
    renderSettingsChildren();
  });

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
      settingsDraftChildren = clone(state.children);
      renderSettingsChildren();
      document.getElementById('settingMinsPerStar').value = state.settings.minutesPerStar;
      document.getElementById('settingDailyCap').value = state.settings.dailyCapMinutes;
      document.getElementById('settingPin').value = state.settings.parentPin || '';
      loadLanUrls();
      openModal('settingsModal');
    });
  });

  document.getElementById('settingsForm').addEventListener('submit', (e) => {
    e.preventDefault();
    syncDraftChildrenFromDOM();

    const validIds = new Set(settingsDraftChildren.map((c) => c.id));
    settingsDraftChildren.forEach((c) => {
      if (c._isNew) {
        delete c._isNew;
        state.tasks.push(...createTasksForChild(c.id));
      }
    });

    // Clean up tasks/timers for removed children
    state.children = settingsDraftChildren;
    state.tasks = state.tasks.filter((t) => validIds.has(t.childId));
    state.activeTimers = state.activeTimers.filter((tm) => validIds.has(tm.childId));
    if (!validIds.has(state.activeChildId) && state.children.length > 0) {
      state.activeChildId = state.children[0].id;
    }

    state.settings.minutesPerStar = Math.max(1, Number(document.getElementById('settingMinsPerStar').value) || 5);
    state.settings.dailyCapMinutes = Math.max(10, Number(document.getElementById('settingDailyCap').value) || 60);
    state.settings.parentPin = document.getElementById('settingPin').value.trim();
    isParentUnlocked = true;

    saveState();
    closeModal('settingsModal');
    renderAll();
    showToast('Đã lưu cài đặt gia đình.');
  });

  // Reset sample scores to 0 (keeps children, avatars, custom tasks, milestones, rewards)
  document.getElementById('resetScoresBtn').addEventListener('click', () => {
    if (!confirm('Đặt lại toàn bộ điểm sao, sao tích lũy, đồng hồ và lịch sử về 0? (Tên bé, ảnh đại diện, danh sách việc và phần thưởng vẫn được giữ nguyên.)')) {
      return;
    }
    syncDraftChildrenFromDOM();
    settingsDraftChildren.forEach((c) => {
      c.stars = 0;
      c.lifetimeStars = 0;
    });
    state.children.forEach((c) => {
      c.stars = 0;
      c.lifetimeStars = 0;
    });
    state.history = [];
    state.activeTimers = [];
    saveState();
    closeModal('settingsModal');
    renderAll();
    showToast('🧹 Đã đặt lại toàn bộ điểm về 0.');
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
    if (!confirm('Khôi phục toàn bộ về dữ liệu mặc định? Mọi tùy chỉnh và lịch sử hiện tại sẽ bị xóa.')) return;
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

  // ===== Multi-User Authentication (Email/Password + Remember Me) =====
  function renderUserPill() {
    const pill = document.getElementById('userPill');
    const avatarEl = document.getElementById('userAvatarEl');
    const nameEl = document.getElementById('userNameEl');
    if (!currentUser) {
      pill.classList.add('hidden');
      return;
    }
    pill.classList.remove('hidden');
    nameEl.textContent = currentUser.name || currentUser.email;
    const initial = (currentUser.name || currentUser.email || 'U').trim().charAt(0).toUpperCase();
    avatarEl.textContent = initial;
  }

  function showAuthError(msg) {
    const el = document.getElementById('authErrorMsg');
    if (!msg) {
      el.textContent = '';
      el.classList.add('hidden');
      return;
    }
    el.textContent = msg;
    el.classList.remove('hidden');
  }

  function setAuthMode(mode) {
    authMode = mode;
    showAuthError('');
    const loginTab = document.getElementById('authTabLogin');
    const regTab = document.getElementById('authTabRegister');
    const nameField = document.getElementById('authNameField');
    const nameInput = document.getElementById('authNameInput');
    const passInput = document.getElementById('authPasswordInput');
    const submitBtn = document.getElementById('authSubmitBtn');

    if (mode === 'register') {
      loginTab.classList.remove('active');
      regTab.classList.add('active');
      nameField.classList.remove('hidden');
      nameInput.required = true;
      passInput.autocomplete = 'new-password';
      submitBtn.textContent = 'Tạo tài khoản & Bắt đầu';
    } else {
      regTab.classList.remove('active');
      loginTab.classList.add('active');
      nameField.classList.add('hidden');
      nameInput.required = false;
      passInput.autocomplete = 'current-password';
      submitBtn.textContent = 'Đăng nhập';
    }
  }

  document.getElementById('authTabLogin').addEventListener('click', () => setAuthMode('login'));
  document.getElementById('authTabRegister').addEventListener('click', () => setAuthMode('register'));

  document.getElementById('authForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    showAuthError('');
    const submitBtn = document.getElementById('authSubmitBtn');
    const prevLabel = submitBtn.textContent;
    submitBtn.disabled = true;
    submitBtn.textContent = 'Đang xử lý...';

    try {
      const endpoint = authMode === 'register' ? '/api/auth/register' : '/api/auth/login';
      const email = document.getElementById('authEmailInput').value.trim();
      const rememberMe = document.getElementById('authRememberInput').checked;
      const payload = {
        email,
        password: document.getElementById('authPasswordInput').value,
        rememberMe,
      };
      if (authMode === 'register') {
        payload.name = document.getElementById('authNameInput').value.trim();
      }
      const res = await fetch(endpoint, {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        showAuthError(data.error || 'Không thể đăng nhập. Vui lòng thử lại.');
        return;
      }
      if (rememberMe) {
        localStorage.setItem(REMEMBER_EMAIL_KEY, email);
      } else {
        localStorage.removeItem(REMEMBER_EMAIL_KEY);
      }
      await enterApp(data.user);
    } catch {
      showAuthError('Không thể kết nối máy chủ. Vui lòng thử lại.');
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = prevLabel;
    }
  });

  function showAuthScreen() {
    currentUser = null;
    document.getElementById('appShell').classList.add('hidden');
    document.getElementById('authScreen').classList.remove('hidden');
    const savedEmail = localStorage.getItem(REMEMBER_EMAIL_KEY);
    if (savedEmail && !document.getElementById('authEmailInput').value) {
      document.getElementById('authEmailInput').value = savedEmail;
    }
    renderUserPill();
  }

  async function enterApp(user) {
    currentUser = user;
    document.getElementById('authScreen').classList.add('hidden');
    document.getElementById('appShell').classList.remove('hidden');
    renderUserPill();
    state = loadLocalCache();
    isParentUnlocked = !state.settings.parentPin;
    renderAll();
    await initFromServer();
  }

  document.getElementById('logoutBtn').addEventListener('click', async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST', credentials: 'same-origin' });
    } catch {
      // Ignore
    }
    document.getElementById('authPasswordInput').value = '';
    showAuthScreen();
  });

  async function bootstrap() {
    try {
      const res = await fetch('/api/auth/me', { cache: 'no-store', credentials: 'same-origin' });
      const data = await res.json();
      if (data.authenticated && data.user) {
        await enterApp(data.user);
        return;
      }
    } catch {
      // Fall through to auth screen
    }
    showAuthScreen();
  }

  bootstrap();
})();
