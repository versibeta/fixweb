// =========================================================================
    // CONSTANTS & STATE
    // =========================================================================
    const DB_NAME = 'FixWebVideoVaultDB';
    const DB_VER = 1;
    const STORE = 'videos';
    const CATEGORIES = ['Semua', 'Favorit', 'Konten', 'Edukasi', 'Promo', 'Tutorial', 'Lainnya'];
    const VIDEO_EXT_RE = /\.(mp4|webm|mov|m4v|mkv|ogg)$/i;
    const META_FILENAME = 'library.json';
    const MAX_BROWSER_UPLOAD_MB = 25;
    const HARD_GH_LIMIT_MB = 100;

    // Optional: Hardcode your public GitHub username here before publishing to GitHub Pages
    // (leave empty '' to auto-detect from *.github.io URL or configure via UI)
    const DEFAULT_GH_OWNER = 'versibeta';
    const DEFAULT_GH_REPO = 'fixweb';
    const DEFAULT_GH_BRANCH = 'main';
    const DEFAULT_GH_PATH = 'video/upload';

    let db = null;
    let memoryFallback = [];
    let localVideos = [];
    let githubVideos = [];
    let ghMetaMap = {};
    let ghMetaSha = null;
    let ghShareSet = new Set();
    let ghCoverMap = {};
    let videos = [];

    let activeCategory = 'Semua';
    let searchQuery = '';
    let sortMode = 'newest';
    let viewMode = 'list';
    let thumbRatio = '9/16-cover';
    let currentPlayingId = null;
    let currentShareId = null;
    let pendingDeleteId = null;
    let deleteMode = 'single';
    let draggedId = null;
    let isSyncing = false;
    let isAdminMode = false;

    const safeStorage = {
      get(k, d) {
        try {
          const v = localStorage.getItem(k);
          return v ? JSON.parse(v) : d;
        } catch {
          return d;
        }
      },
      set(k, v) {
        try { localStorage.setItem(k, JSON.stringify(v)); } catch {}
      },
      remove(k) {
        try { localStorage.removeItem(k); } catch {}
      }
    };

    function detectPagesDefaults() {
      const host = location.hostname || '';
      const segs = (location.pathname || '').split('/').filter(Boolean);
      let owner = DEFAULT_GH_OWNER;
      let repo = DEFAULT_GH_REPO;
      if (host.endsWith('.github.io')) {
        owner = owner || host.replace(/\.github\.io$/, '');
        if (segs.length > 0 && !segs[0].endsWith('.html')) {
          repo = segs[0];
        }
      }
      return { owner, repo, branch: DEFAULT_GH_BRANCH, path: DEFAULT_GH_PATH };
    }

    const detected = detectPagesDefaults();
    const savedPrefs = safeStorage.get('fw_vault_prefs_v2', {});
    const savedGh = safeStorage.get('fw_vault_gh', {});
    let ghConfig = {
      owner: savedGh.owner || detected.owner || '',
      repo: savedGh.repo || detected.repo || 'fixweb',
      branch: savedGh.branch || detected.branch || 'main',
      path: (savedGh.path || detected.path || 'video/upload').replace(/^\/+|\/+$/g, ''),
      token: savedGh.token || ''
    };
    sortMode = savedPrefs.sortMode || 'newest';
    viewMode = savedPrefs.viewMode || 'list';
    thumbRatio = savedPrefs.thumbRatio || '9/16-cover';

    // =========================================================================
    // INDEXEDDB (Local Fallback & Extra URL Storage)
    // =========================================================================
    function openDB() {
      return new Promise((resolve) => {
        if (!window.indexedDB) { resolve(null); return; }
        const req = indexedDB.open(DB_NAME, DB_VER);
        req.onupgradeneeded = (e) => {
          const d = e.target.result;
          if (!d.objectStoreNames.contains(STORE)) {
            d.createObjectStore(STORE, { keyPath: 'id' });
          }
        };
        req.onsuccess = (e) => { db = e.target.result; resolve(db); };
        req.onerror = () => resolve(null);
      });
    }

    async function dbGetAll() {
      if (!db) return [...memoryFallback];
      return new Promise((resolve) => {
        const tx = db.transaction(STORE, 'readonly');
        const req = tx.objectStore(STORE).getAll();
        req.onsuccess = () => resolve(req.result || []);
        req.onerror = () => resolve([...memoryFallback]);
      });
    }

    async function dbPut(item) {
      if (!db) {
        const i = memoryFallback.findIndex(x => x.id === item.id);
        if (i >= 0) memoryFallback[i] = item; else memoryFallback.push(item);
        return;
      }
      return new Promise((resolve) => {
        const tx = db.transaction(STORE, 'readwrite');
        tx.objectStore(STORE).put(item);
        tx.oncomplete = () => resolve();
        tx.onerror = () => resolve();
      });
    }

    async function dbDelete(id) {
      if (!db) {
        memoryFallback = memoryFallback.filter(x => x.id !== id);
        return;
      }
      return new Promise((resolve) => {
        const tx = db.transaction(STORE, 'readwrite');
        tx.objectStore(STORE).delete(id);
        tx.oncomplete = () => resolve();
        tx.onerror = () => resolve();
      });
    }

    async function dbClearLocal() {
      if (!db) {
        memoryFallback = [];
        return;
      }
      return new Promise((resolve) => {
        const tx = db.transaction(STORE, 'readwrite');
        tx.objectStore(STORE).clear();
        tx.oncomplete = () => resolve();
        tx.onerror = () => resolve();
      });
    }

    // =========================================================================
    // HELPERS
    // =========================================================================
    function uid() {
      return 'v_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 8);
    }

    function formatDuration(sec) {
      if (!sec || isNaN(sec) || sec <= 0) return '--:--';
      const s = Math.floor(sec);
      const h = Math.floor(s / 3600);
      const m = Math.floor((s % 3600) / 60);
      const r = s % 60;
      const mm = String(m).padStart(2, '0');
      const rr = String(r).padStart(2, '0');
      return h > 0 ? `${h}:${mm}:${rr}` : `${mm}:${rr}`;
    }

    function formatBytes(bytes) {
      if (!bytes || bytes <= 0) return '—';
      const units = ['B', 'KB', 'MB', 'GB'];
      const i = Math.min(Math.floor(Math.log(bytes) / Math.log(1024)), units.length - 1);
      return (bytes / Math.pow(1024, i)).toFixed(i === 0 ? 0 : 1) + ' ' + units[i];
    }

    function formatDate(ts) {
      if (!ts) return '—';
      return new Date(ts).toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' });
    }

    function escHtml(str) {
      return String(str ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
    }

    function sanitizeFilename(name) {
      const extMatch = name.match(/(\.[^.]+)$/);
      const ext = extMatch ? extMatch[1].toLowerCase() : '.mp4';
      const base = name.replace(/\.[^.]+$/, '')
        .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
        .replace(/[^a-zA-Z0-9._-]+/g, '-')
        .replace(/-+/g, '-')
        .replace(/^-|-$/g, '');
      return (base || ('video-' + Date.now())) + ext;
    }

    function encodePath(path) {
      return path.split('/').filter(Boolean).map(encodeURIComponent).join('/');
    }

    function cleanTitleFromFilename(name) {
      return name.replace(/\.[^.]+$/, '').replace(/[_-]+/g, ' ').replace(/\s+/g, ' ').trim() || name;
    }

    function slugFromFilename(name) {
      const stem = String(name || '').replace(/\.[^.]+$/, '');
      const s = stem.normalize('NFD').replace(/[\u0300-\u036f]/g, '')
        .replace(/[^a-zA-Z0-9._-]+/g, '-')
        .replace(/-+/g, '-')
        .replace(/^-|-$/g, '');
      return s || 'video';
    }

    const CUSTOM_SITE_ORIGIN = 'https://fixweb.id';
    function getSiteBaseUrl() {
      const host = (window.location.hostname || '').toLowerCase();
      if (host && host !== 'localhost' && host !== '127.0.0.1' && !host.endsWith('.github.io')) {
        return window.location.origin;
      }
      if (CUSTOM_SITE_ORIGIN && (!host || host === 'localhost' || host === '127.0.0.1' || host.endsWith('.github.io'))) {
        return CUSTOM_SITE_ORIGIN.replace(/\/+$/, '');
      }
      if (ghConfig.owner && ghConfig.repo) {
        const isUserSite = ghConfig.repo.toLowerCase() === (ghConfig.owner.toLowerCase() + '.github.io');
        return isUserSite
          ? `https://${ghConfig.owner}.github.io`
          : `https://${ghConfig.owner}.github.io/${ghConfig.repo}`;
      }
      return 'https://fixweb.id';
    }

    function showToast(msg, type = 'info') {
      const wrap = document.getElementById('toastWrap');
      if (!wrap) return;

      const colors = {
        info: 'border-brand-cyan/40 bg-navy-900/95 text-slate-100',
        success: 'border-brand-lime/40 bg-navy-900/95 text-brand-lime',
        error: 'border-rose-500/40 bg-navy-900/95 text-rose-300'
      };
      const icons = { info: 'info', success: 'check-circle-2', error: 'alert-circle' };
      const isError = type === 'error';
      const el = document.createElement('div');
      el.className = `pointer-events-auto flex items-start gap-2.5 px-3.5 py-2.5 rounded-xl border shadow-xl text-xs font-medium backdrop-blur-md animate-fade-up ${colors[type] || colors.info}`;

      const message = document.createElement('span');
      message.className = 'min-w-0 flex-1 whitespace-pre-wrap break-words';
      message.textContent = String(msg ?? '');

      const icon = document.createElement('i');
      icon.setAttribute('data-lucide', icons[type] || 'info');
      icon.className = 'w-4 h-4 shrink-0 mt-0.5';
      el.append(icon, message);

      // Pesan error tetap terlihat sampai pengguna menutupnya sendiri.
      if (isError) {
        const close = document.createElement('button');
        close.type = 'button';
        close.className = 'shrink-0 ml-1 -mr-1 p-1 rounded-md text-rose-200/80 hover:text-white hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-rose-300/60';
        close.setAttribute('aria-label', 'Tutup notifikasi');
        close.title = 'Tutup';
        close.innerHTML = '<i data-lucide="x" class="w-4 h-4"></i>';
        close.addEventListener('click', () => el.remove());
        el.appendChild(close);
      }

      wrap.appendChild(el);
      if (window.lucide && typeof lucide.createIcons === 'function') {
        lucide.createIcons({ nodes: [el] });
      }

      // Notifikasi informasi dan sukses tetap hilang otomatis setelah 3,6 detik.
      if (!isError) {
        setTimeout(() => {
          if (!el.isConnected) return;
          el.style.opacity = '0';
          el.style.transition = 'opacity 0.25s ease';
          setTimeout(() => el.remove(), 260);
        }, 3600);
      }
    }

    function getVideoSrc(v) {
      if (v.sourceType === 'github' || v.sourceType === 'url') return v.url || '';
      if (v._objectUrl) return v._objectUrl;
      if (v.blob instanceof Blob) {
        v._objectUrl = URL.createObjectURL(v.blob);
        return v._objectUrl;
      }
      return '';
    }

    function buildShareInfo(v) {
      const base = getSiteBaseUrl();
      if (v.sourceType === 'github' && v.filename) {
        const slug = slugFromFilename(v.filename);
        if (ghShareSet.has(slug)) {
          return {
            url: `${base}/video/share/${encodeURIComponent(slug)}.html`,
            hasOgPage: true,
            slug,
            coverUrl: ghCoverMap[slug] || `${base}/video/covers/${encodeURIComponent(slug)}.jpg`
          };
        }
      }
      const url = new URL(window.location.href);
      url.searchParams.set('v', v.filename || v.id);
      if (ghConfig.owner) url.searchParams.set('owner', ghConfig.owner);
      if (ghConfig.repo && ghConfig.repo !== 'fixweb') url.searchParams.set('repo', ghConfig.repo);
      return {
        url: url.toString(),
        hasOgPage: false,
        slug: slugFromFilename(v.filename || v.title || 'video'),
        coverUrl: v.thumbnail && v.thumbnail.startsWith('http') ? v.thumbnail : ''
      };
    }

    function buildShareUrl(v) {
      return buildShareInfo(v).url;
    }

    function makeGradientThumb(title) {
      const palettes = [
        ['#06295c', '#00c8ff'],
        ['#09203f', '#537895'],
        ['#072d3d', '#c4f34d'],
        ['#1b1f4f', '#38bdf8'],
        ['#0b2545', '#2ec4b6']
      ];
      const idx = Math.abs([...String(title)].reduce((a, c) => a + c.charCodeAt(0), 0)) % palettes.length;
      const [c1, c2] = palettes[idx];
      return `linear-gradient(135deg, ${c1} 0%, ${c2} 135%)`;
    }

    function extractVideoMetadata(file) {
      return new Promise((resolve) => {
        const url = URL.createObjectURL(file);
        const vid = document.createElement('video');
        vid.preload = 'metadata';
        vid.muted = true;
        vid.playsInline = true;
        let done = false;
        const finish = (duration, thumbnail) => {
          if (done) return;
          done = true;
          clearTimeout(timer);
          URL.revokeObjectURL(url);
          resolve({ duration: Number.isFinite(duration) ? duration : 0, thumbnail: thumbnail || '' });
        };
        const timer = setTimeout(() => finish(vid.duration || 0, ''), 6000);
        vid.onloadedmetadata = () => {
          const seekTime = Math.min(1.0, (vid.duration || 1) * 0.15);
          vid.currentTime = seekTime;
        };
        vid.onseeked = () => {
          try {
            const canvas = document.createElement('canvas');
            const maxW = 480;
            const ratio = (vid.videoWidth && vid.videoHeight) ? (vid.videoHeight / vid.videoWidth) : (9 / 16);
            canvas.width = maxW;
            canvas.height = Math.round(maxW * ratio);
            const ctx = canvas.getContext('2d');
            ctx.drawImage(vid, 0, 0, canvas.width, canvas.height);
            finish(vid.duration, canvas.toDataURL('image/jpeg', 0.72));
          } catch {
            finish(vid.duration, '');
          }
        };
        vid.onerror = () => finish(0, '');
        vid.src = url;
      });
    }

    function fileToBase64(file) {
      return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => {
          const res = String(reader.result || '');
          const comma = res.indexOf(',');
          resolve(comma >= 0 ? res.slice(comma + 1) : res);
        };
        reader.onerror = () => reject(new Error('Gagal membaca file'));
        reader.readAsDataURL(file);
      });
    }

    function utf8ToBase64(str) {
      const bytes = new TextEncoder().encode(str);
      let bin = '';
      for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
      return btoa(bin);
    }

    function base64ToUtf8(b64) {
      const bin = atob(b64.replace(/\s+/g, ''));
      const bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      return new TextDecoder().decode(bytes);
    }

    // =========================================================================
    // GITHUB REST API
    // =========================================================================
    function showStatusAlert(msg, kind = 'error') {
      const box = document.getElementById('statusAlert');
      const txt = document.getElementById('statusAlertText');
      if (!box || !txt) return;
      txt.textContent = msg;
      box.className = 'glass rounded-2xl p-3.5 flex items-start justify-between gap-3 border ' + (
        kind === 'success'
          ? 'border-brand-lime/35 bg-brand-lime/10'
          : kind === 'info'
          ? 'border-brand-cyan/35 bg-brand-cyan/10'
          : 'border-rose-500/35 bg-rose-500/10'
      );
      txt.className = 'text-xs sm:text-sm leading-relaxed break-words ' + (
        kind === 'success' ? 'text-brand-lime' : kind === 'info' ? 'text-sky-100' : 'text-rose-100'
      );
      box.classList.remove('hidden');
    }

    function hideStatusAlert() {
      const box = document.getElementById('statusAlert');
      if (box) box.classList.add('hidden');
    }

    async function fetchWithTimeout(url, options = {}, timeoutMs = 15000) {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), timeoutMs);
      try {
        return await fetch(url, { ...options, signal: controller.signal });
      } catch (err) {
        if (err && err.name === 'AbortError') {
          throw new Error('Koneksi timeout (>15 detik). Periksa jaringan atau username/repo GitHub.');
        }
        throw err;
      } finally {
        clearTimeout(timer);
      }
    }

    function ghHeaders(withAuth = false) {
      const h = { 'Accept': 'application/vnd.github+json' };
      if (withAuth && ghConfig.token) {
        h['Authorization'] = `Bearer ${ghConfig.token}`;
      }
      return h;
    }

    function ghRepoPathLabel() {
      return ghConfig.owner
        ? `${ghConfig.owner}/${ghConfig.repo}/${ghConfig.path}`
        : `${ghConfig.repo}/${ghConfig.path}`;
    }

    function setSyncSpinning(spinning) {
      const btn = document.getElementById('btnSyncGh');
      if (btn) btn.classList.toggle('is-syncing', Boolean(spinning));
    }

    function updateGhUI() {
      document.getElementById('repoSubtitle').textContent = `Repo: ${ghRepoPathLabel()}`;
      const hint = document.getElementById('dropZoneHint');
      const dot = document.getElementById('ghStatusDot');
      const badge = document.getElementById('ghBadgeText');
      const banner = document.getElementById('setupBanner');

      if (!ghConfig.owner) {
        banner.classList.remove('hidden');
        dot.className = 'w-2 h-2 rounded-full bg-amber-400';
        badge.textContent = 'Atur GitHub';
        hint.innerHTML = `Atur Username GitHub untuk menyimpan &amp; mem-publish ke <code class="text-brand-lime/90">${escHtml(ghConfig.repo)}/${escHtml(ghConfig.path)}</code>.`;
      } else if (ghConfig.token) {
        banner.classList.add('hidden');
        dot.className = 'w-2 h-2 rounded-full bg-brand-lime shadow shadow-brand-lime/60';
        badge.textContent = 'Admin';
        hint.innerHTML = `Mode Admin aktif: upload langsung ke <code class="text-brand-lime/90">${escHtml(ghRepoPathLabel())}</code> &amp; tayang di semua perangkat.`;
      } else {
        banner.classList.add('hidden');
        dot.className = 'w-2 h-2 rounded-full bg-brand-cyan';
        badge.textContent = 'Publik';
        hint.innerHTML = `Mode Publik: menampilkan video dari <code class="text-brand-cyan">${escHtml(ghRepoPathLabel())}</code>. Isi Token Admin di menu GitHub untuk upload/hapus.`;
      }
      const fm = document.getElementById('footerModeText');
      if (fm) {
        fm.innerHTML = isAdminMode
          ? 'Mode Admin &bull; <a href="?admin=0" class="text-brand-cyan underline underline-offset-2">Lihat sebagai Pengunjung</a>'
          : 'FixWeb.ID';
      }
    }

    async function testGitHubConnection(owner, repo, branch, path, token) {
      const diag = document.getElementById('ghDiagBox');
      diag.className = 'rounded-xl p-3 text-xs leading-relaxed border border-brand-cyan/30 bg-brand-cyan/10 text-sky-100';
      diag.textContent = 'Memeriksa koneksi ke GitHub...';
      diag.classList.remove('hidden');

      if (!owner || !repo) {
        diag.className = 'rounded-xl p-3 text-xs leading-relaxed border border-rose-500/35 bg-rose-500/10 text-rose-200';
        diag.textContent = 'Username dan Nama Repositori wajib diisi.';
        return;
      }

      const headers = { 'Accept': 'application/vnd.github+json' };
      if (token) headers['Authorization'] = `Bearer ${token}`;

      try {
        const repoRes = await fetchWithTimeout(
          `https://api.github.com/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}`,
          { headers },
          12000
        );
        if (repoRes.status === 404) {
          throw new Error(`Repo "${owner}/${repo}" tidak ditemukan (atau repo private tanpa token yang valid).`);
        }
        if (repoRes.status === 401) {
          throw new Error('Token GitHub tidak valid / kedaluwarsa (HTTP 401).');
        }
        if (!repoRes.ok) {
          const e = await repoRes.json().catch(() => ({}));
          throw new Error(e.message || `Gagal mengakses repo (HTTP ${repoRes.status}).`);
        }

        const repoData = await repoRes.json();
        const defaultBranch = repoData.default_branch || 'main';
        const effectiveBranch = branch || defaultBranch;
        let notes = [];
        notes.push(`Repo "${repoData.full_name}" ditemukan (${repoData.private ? 'Private' : 'Public'}).`);
        notes.push(`Branch default repo: "${defaultBranch}".`);
        if (effectiveBranch !== defaultBranch) {
          notes.push(`Catatan: branch yang Anda isi ("${effectiveBranch}") berbeda dengan default ("${defaultBranch}").`);
        }

        if (token) {
          const canPush = repoData.permissions && repoData.permissions.push;
          if (canPush) {
            notes.push('Token valid & memiliki akses tulis (bisa upload & hapus).');
          } else {
            notes.push('PERINGATAN: Token terhubung tapi belum punya izin "Contents: Read & Write" untuk upload/hapus.');
          }
        } else {
          notes.push('Tanpa token: mode hanya baca (publik).');
        }

        // Check folder
        const cleanPath = (path || 'video/upload').replace(/^\/+|\/+$/g, '');
        const folderRes = await fetchWithTimeout(
          `https://api.github.com/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}/contents/${encodePath(cleanPath)}?ref=${encodeURIComponent(effectiveBranch)}&_=${Date.now()}`,
          { headers },
          12000
        );
        if (folderRes.status === 404) {
          notes.push(`Folder "${cleanPath}" belum ada (akan dibuat otomatis saat upload pertama).`);
        } else if (folderRes.ok) {
          const items = await folderRes.json();
          const vids = Array.isArray(items) ? items.filter(x => x.type === 'file' && VIDEO_EXT_RE.test(x.name)).length : 0;
          notes.push(`Folder "${cleanPath}" siap (${vids} video ditemukan).`);
        }

        diag.className = 'rounded-xl p-3 text-xs leading-relaxed border border-brand-lime/35 bg-brand-lime/10 text-brand-lime';
        diag.innerHTML = notes.map(n => `<div>• ${escHtml(n)}</div>`).join('');
      } catch (err) {
        diag.className = 'rounded-xl p-3 text-xs leading-relaxed border border-rose-500/35 bg-rose-500/10 text-rose-200';
        diag.textContent = `Tes gagal: ${err.message}`;
      }
    }

    const GH_CACHE_KEY = 'fw_vault_manifest_cache_v1';

    async function loadFromStaticManifest() {
      // Zero GitHub API rate limit! Reads video/manifest.json directly from GitHub Pages CDN.
      const candidates = [
        `./manifest.json?_=${Date.now()}`,
        `${getSiteBaseUrl()}/video/manifest.json?_=${Date.now()}`
      ];
      for (const url of candidates) {
        try {
          const res = await fetchWithTimeout(url, {}, 8000);
          if (!res.ok) continue;
          const data = await res.json();
          if (data && Array.isArray(data.videos)) {
            return data;
          }
        } catch {}
      }
      return null;
    }

    function applyManifestData(data) {
      ghShareSet = new Set();
      ghCoverMap = {};
      githubVideos = (data.videos || []).map((v, idx) => {
        const slug = v.slug || slugFromFilename(v.filename || '');
        if (v.hasOgShare) ghShareSet.add(slug);
        if (v.coverUrl) ghCoverMap[slug] = v.coverUrl;
        return {
          ...v,
          slug,
          sourceType: 'github',
          thumbFit: v.thumbFit || 'center',
          order: typeof v.order === 'number' ? v.order : idx
        };
      });
      safeStorage.set(GH_CACHE_KEY, data);
      rebuildVideoList();
    }

    async function syncFromGitHub(silent = false) {
      if (isSyncing) return;
      isSyncing = true;
      setSyncSpinning(true);

      try {
        // 1) Public / non-token path: ALWAYS try static manifest.json first (ZERO rate limit!)
        if (!ghConfig.token) {
          const manifest = await loadFromStaticManifest();
          if (manifest) {
            hideStatusAlert();
            applyManifestData(manifest);
            if (!silent) showToast(`Berhasil memuat ${githubVideos.length} video (tanpa batas API).`, 'success');
            return;
          }
        }

        if (!ghConfig.owner) {
          const cached = safeStorage.get(GH_CACHE_KEY, null);
          if (cached && Array.isArray(cached.videos)) applyManifestData(cached);
          return;
        }

        // 2) Fallback / Admin mode: call GitHub REST API
        const encPath = encodePath(ghConfig.path);
        const listUrl = `https://api.github.com/repos/${encodeURIComponent(ghConfig.owner)}/${encodeURIComponent(ghConfig.repo)}/contents/${encPath}?ref=${encodeURIComponent(ghConfig.branch)}&_=${Date.now()}`;
        const res = await fetchWithTimeout(listUrl, { headers: ghHeaders(Boolean(ghConfig.token)) }, 15000);

        if (res.status === 404) {
          githubVideos = [];
          ghMetaMap = {};
          ghMetaSha = null;
          const msg = `Folder "${ghConfig.path}" atau branch "${ghConfig.branch}" belum ada di repo ${ghConfig.owner}/${ghConfig.repo}. Klik Upload (dengan Token Admin) untuk membuatnya otomatis, atau cek nama branch di menu GitHub.`;
          if (!silent) {
            showToast(`Folder ${ghConfig.path} belum ada.`, 'info');
            showStatusAlert(msg, 'info');
          }
          rebuildVideoList();
          return;
        }
        if (!res.ok) {
          const err = await res.json().catch(() => ({}));
          if (res.status === 401) throw new Error('Token GitHub tidak valid / kedaluwarsa (401).');
          if (res.status === 403) throw new Error(err.message || 'Akses ditolak / batas rate limit GitHub (403).');
          throw new Error(err.message || `GitHub API error (${res.status})`);
        }

        const items = await res.json();
        if (!Array.isArray(items)) {
          githubVideos = [];
          rebuildVideoList();
          return;
        }

        hideStatusAlert();

        // Load library.json metadata if present
        const metaFile = items.find(x => x.type === 'file' && x.name === META_FILENAME);
        ghMetaMap = {};
        ghMetaSha = null;
        if (metaFile) {
          ghMetaSha = metaFile.sha;
          try {
            const mRes = await fetchWithTimeout(`${metaFile.download_url}?_=${Date.now()}`, {}, 10000);
            if (mRes.ok) {
              const parsed = await mRes.json();
              if (parsed && typeof parsed === 'object') ghMetaMap = parsed;
            }
          } catch {}
        }

        // Also inspect optional cover images inside video/upload, video/covers, and static OG pages in video/share
        ghShareSet = new Set();
        ghCoverMap = {};
        const IMG_EXT_RE = /\.(jpe?g|png|webp)$/i;
        const base = getSiteBaseUrl();

        // Companion covers directly inside video/upload/
        items.filter(x => x.type === 'file' && IMG_EXT_RE.test(x.name)).forEach(img => {
          const slug = slugFromFilename(img.name);
          ghCoverMap[slug] = img.download_url || `${base}/${ghConfig.path}/${encodeURIComponent(img.name)}`;
        });

        // Parallel non-fatal fetch for video/covers and video/share
        await Promise.all([
          (async () => {
            try {
              const cRes = await fetchWithTimeout(
                `https://api.github.com/repos/${encodeURIComponent(ghConfig.owner)}/${encodeURIComponent(ghConfig.repo)}/contents/video/covers?ref=${encodeURIComponent(ghConfig.branch)}&_=${Date.now()}`,
                { headers: ghHeaders(Boolean(ghConfig.token)) },
                8000
              );
              if (cRes.ok) {
                const cItems = await cRes.json();
                if (Array.isArray(cItems)) {
                  cItems.filter(x => x.type === 'file' && IMG_EXT_RE.test(x.name)).forEach(img => {
                    const slug = slugFromFilename(img.name);
                    ghCoverMap[slug] = `${base}/video/covers/${encodeURIComponent(img.name)}`;
                  });
                }
              }
            } catch {}
          })(),
          (async () => {
            try {
              const sRes = await fetchWithTimeout(
                `https://api.github.com/repos/${encodeURIComponent(ghConfig.owner)}/${encodeURIComponent(ghConfig.repo)}/contents/video/share?ref=${encodeURIComponent(ghConfig.branch)}&_=${Date.now()}`,
                { headers: ghHeaders(Boolean(ghConfig.token)) },
                8000
              );
              if (sRes.ok) {
                const sItems = await sRes.json();
                if (Array.isArray(sItems)) {
                  sItems.filter(x => x.type === 'file' && /\.html$/i.test(x.name)).forEach(f => {
                    ghShareSet.add(f.name.replace(/\.html$/i, ''));
                  });
                }
              }
            } catch {}
          })()
        ]);

        const videoFiles = items.filter(x => x.type === 'file' && VIDEO_EXT_RE.test(x.name));
        githubVideos = videoFiles.map((f, idx) => {
          const m = ghMetaMap[f.name] || {};
          const slug = slugFromFilename(f.name);
          const rawUrl = f.download_url || `https://raw.githubusercontent.com/${ghConfig.owner}/${ghConfig.repo}/${ghConfig.branch}/${ghConfig.path}/${encodeURIComponent(f.name)}`;
          const autoCover = ghCoverMap[slug] || '';
          return {
            id: 'gh:' + f.name,
            filename: f.name,
            slug,
            repoPath: f.path,
            sha: f.sha,
            title: m.title || cleanTitleFromFilename(f.name),
            description: m.description || '',
            category: m.category || 'Konten',
            duration: m.duration || 0,
            size: f.size || 0,
            thumbnail: m.thumbnail || autoCover || '',
            hasOgShare: ghShareSet.has(slug),
            thumbFit: m.thumbFit || 'smart',
            favorite: Boolean(m.favorite),
            createdAt: m.createdAt || Date.now() - idx * 1000,
            order: typeof m.order === 'number' ? m.order : idx,
            sourceType: 'github',
            url: rawUrl,
            htmlUrl: f.html_url || ''
          };
        });

        rebuildVideoList();
        if (!silent) showToast(`Berhasil sinkron ${githubVideos.length} video dari GitHub.`, 'success');
      } catch (err) {
        // Graceful fallback on API rate limit: try static manifest.json, then cached list
        const manifest = await loadFromStaticManifest();
        if (manifest) {
          hideStatusAlert();
          applyManifestData(manifest);
          if (!silent) showToast(`Memuat ${githubVideos.length} video dari manifest lokal (API GitHub sedang dibatasi).`, 'info');
          return;
        }
        const cached = safeStorage.get(GH_CACHE_KEY, null);
        if (cached && Array.isArray(cached.videos) && cached.videos.length > 0) {
          applyManifestData(cached);
          showStatusAlert(`Menampilkan cache terakhir karena batas API GitHub tercapai. Akan otomatis normal atau tambahkan Token di Mode Admin.`, 'info');
          return;
        }
        const msg = `Gagal sinkron GitHub: ${err.message}`;
        if (!silent) showToast(msg, 'error');
        showStatusAlert(msg, 'error');
      } finally {
        isSyncing = false;
        setSyncSpinning(false);
      }
    }

    async function saveGitHubMetadata() {
      if (!ghConfig.owner || !ghConfig.token) return false;
      const fullPath = `${ghConfig.path}/${META_FILENAME}`;
      const url = `https://api.github.com/repos/${encodeURIComponent(ghConfig.owner)}/${encodeURIComponent(ghConfig.repo)}/contents/${encodePath(fullPath)}`;
      const content = utf8ToBase64(JSON.stringify(ghMetaMap, null, 2));
      const body = {
        message: 'chore: update video library metadata',
        content,
        branch: ghConfig.branch
      };
      if (ghMetaSha) body.sha = ghMetaSha;
      const res = await fetchWithTimeout(url, {
        method: 'PUT',
        headers: { ...ghHeaders(true), 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      }, 20000);
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.message || `Gagal menyimpan metadata (${res.status})`);
      }
      const data = await res.json();
      if (data.content && data.content.sha) ghMetaSha = data.content.sha;
      return true;
    }

    async function uploadFileToGitHub(file, meta) {
      const safeName = sanitizeFilename(file.name);
      const fullPath = `${ghConfig.path}/${safeName}`;
      const apiUrl = `https://api.github.com/repos/${encodeURIComponent(ghConfig.owner)}/${encodeURIComponent(ghConfig.repo)}/contents/${encodePath(fullPath)}`;

      // Check if file already exists to get sha
      let existingSha = null;
      const checkRes = await fetchWithTimeout(
        `${apiUrl}?ref=${encodeURIComponent(ghConfig.branch)}&_=${Date.now()}`,
        { headers: ghHeaders(true) },
        12000
      );
      if (checkRes.ok) {
        const existing = await checkRes.json();
        existingSha = existing.sha || null;
      }

      const b64 = await fileToBase64(file);
      const body = {
        message: `upload(video): ${safeName}`,
        content: b64,
        branch: ghConfig.branch
      };
      if (existingSha) body.sha = existingSha;

      const putRes = await fetchWithTimeout(apiUrl, {
        method: 'PUT',
        headers: { ...ghHeaders(true), 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      }, 120000);

      if (!putRes.ok) {
        const err = await putRes.json().catch(() => ({}));
        if (putRes.status === 401) throw new Error('Token GitHub tidak valid / kedaluwarsa (401).');
        if (putRes.status === 403) throw new Error('Token tidak punya izin tulis. Aktifkan "Contents: Read & Write" pada token Anda (403).');
        if (putRes.status === 404) throw new Error(`Repo/branch "${ghConfig.owner}/${ghConfig.repo}@${ghConfig.branch}" tidak ditemukan atau token tidak memiliki akses (404).`);
        throw new Error(err.message || `Upload GitHub gagal (HTTP ${putRes.status})`);
      }
      const data = await putRes.json();

      // Update library.json entry (keep thumbnail tiny or omit if large)
      const now = Date.now();
      const maxOrder = videos.reduce((m, v) => Math.max(m, v.order ?? 0), -1);
      ghMetaMap[safeName] = {
        title: cleanTitleFromFilename(file.name),
        description: '',
        category: 'Konten',
        duration: Math.round(meta.duration || 0),
        thumbnail: meta.thumbnail && meta.thumbnail.length < 45000 ? meta.thumbnail : '',
        favorite: false,
        createdAt: now,
        order: maxOrder + 1
      };
      try {
        await saveGitHubMetadata();
      } catch (e) {
        console.warn('Metadata sync failed:', e);
      }

      return data;
    }

    async function deleteFileFromGitHub(v) {
      const apiUrl = `https://api.github.com/repos/${encodeURIComponent(ghConfig.owner)}/${encodeURIComponent(ghConfig.repo)}/contents/${encodePath(v.repoPath)}`;
      const res = await fetchWithTimeout(apiUrl, {
        method: 'DELETE',
        headers: { ...ghHeaders(true), 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: `delete(video): ${v.filename}`,
          sha: v.sha,
          branch: ghConfig.branch
        })
      }, 20000);
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.message || `Hapus GitHub gagal (${res.status})`);
      }
      if (ghMetaMap[v.filename]) {
        delete ghMetaMap[v.filename];
        try { await saveGitHubMetadata(); } catch {}
      }
    }

    // =========================================================================
    // MERGE, FILTER, RENDER
    // =========================================================================
    function rebuildVideoList() {
      videos = [...githubVideos, ...localVideos];
      refreshAll();
    }

    function getFilteredVideos() {
      const q = searchQuery.trim().toLowerCase();
      let list = videos.filter(v => {
        if (activeCategory === 'Favorit' && !v.favorite) return false;
        if (activeCategory !== 'Semua' && activeCategory !== 'Favorit' && v.category !== activeCategory) return false;
        if (q) {
          const hay = `${v.title} ${v.filename || ''} ${v.description || ''} ${v.category || ''}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      });

      switch (sortMode) {
        case 'manual': list.sort((a, b) => (a.order ?? 0) - (b.order ?? 0)); break;
        case 'newest': list.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0)); break;
        case 'oldest': list.sort((a, b) => (a.createdAt || 0) - (b.createdAt || 0)); break;
        case 'title': list.sort((a, b) => (a.title || '').localeCompare(b.title || '', 'id')); break;
        case 'size': list.sort((a, b) => (b.size || 0) - (a.size || 0)); break;
        case 'duration': list.sort((a, b) => (b.duration || 0) - (a.duration || 0)); break;
      }
      return list;
    }

    function renderStats() {
      document.getElementById('statCount').textContent = videos.length;
      document.getElementById('statGithub').textContent = githubVideos.length;
      const totalSize = videos.reduce((s, v) => s + (v.size || 0), 0);
      document.getElementById('statSize').textContent = totalSize > 0 ? formatBytes(totalSize) : '0 MB';
      document.getElementById('statFav').textContent = videos.filter(v => v.favorite).length;

      const clearBtn = document.getElementById('btnClearLocal');
      const hasLocal = localVideos.length > 0;
      clearBtn.classList.toggle('hidden', !hasLocal);
      clearBtn.classList.toggle('inline-flex', hasLocal);
    }

    function renderCategories() {
      const bar = document.getElementById('categoryBar');
      bar.innerHTML = CATEGORIES.map(cat => {
        const isActive = activeCategory === cat;
        const count = cat === 'Semua' ? videos.length
          : cat === 'Favorit' ? videos.filter(v => v.favorite).length
          : videos.filter(v => v.category === cat).length;
        return `
          <button data-cat="${escHtml(cat)}"
            class="shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border transition ${
              isActive
                ? 'bg-brand-cyan text-navy-950 border-brand-cyan font-semibold shadow shadow-brand-cyan/25'
                : 'bg-white/5 text-slate-300 border-white/10 hover:bg-white/10 hover:text-white'
            }">
            ${cat === 'Favorit' ? '<i data-lucide="star" class="w-3 h-3"></i>' : ''}
            <span>${escHtml(cat)}</span>
            <span class="px-1.5 py-0.2 rounded-full text-[10px] ${isActive ? 'bg-navy-950/20 text-navy-950' : 'bg-white/10 text-slate-400'}">${count}</span>
          </button>`;
      }).join('');

      bar.querySelectorAll('button[data-cat]').forEach(btn => {
        btn.addEventListener('click', () => {
          activeCategory = btn.dataset.cat;
          renderCategories();
          renderLibrary();
        });
      });
      lucide.createIcons({ nodes: [bar] });
    }

    function sourceBadgeHtml(v) {
      if (v.sourceType === 'github') {
        return `<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30"><i data-lucide="globe" class="w-2.5 h-2.5"></i>GitHub</span>`;
      }
      if (v.sourceType === 'url') {
        return `<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-semibold bg-sky-500/20 text-sky-300 border border-sky-500/30"><i data-lucide="link" class="w-2.5 h-2.5"></i>URL</span>`;
      }
      return `<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-semibold bg-amber-500/20 text-amber-300 border border-amber-500/30"><i data-lucide="laptop" class="w-2.5 h-2.5"></i>Lokal</span>`;
    }

    function getThumbAspectClass(forList = false) {
      if (thumbRatio.startsWith('9/16')) return forList ? 'w-16 sm:w-20 aspect-[9/16]' : 'aspect-[9/16]';
      if (thumbRatio.startsWith('4/5')) return forList ? 'w-20 sm:w-24 aspect-[4/5]' : 'aspect-[4/5]';
      return forList ? 'w-28 sm:w-36 aspect-video' : 'aspect-video';
    }

    function renderThumbMedia(v, hoverZoom = true) {
      if (!v.thumbnail) {
        return `<div class="w-full h-full flex items-center justify-center"><i data-lucide="film" class="w-8 h-8 text-white/30"></i></div>`;
      }
      const globalCover = thumbRatio.endsWith('-cover');
      const fit = v.thumbFit || (globalCover ? 'center' : 'smart');
      const effectiveFit = (globalCover && (!v.thumbFit || v.thumbFit === 'smart')) ? 'center' : fit;
      const zoomCls = hoverZoom ? 'group-hover:scale-105 transition duration-300' : '';
      if (effectiveFit === 'smart') {
        return `
          <img src="${v.thumbnail}" alt="" aria-hidden="true" class="absolute inset-0 w-full h-full object-cover scale-110 blur-xl opacity-55" loading="lazy" />
          <img src="${v.thumbnail}" alt="${escHtml(v.title)}" class="relative z-[1] w-full h-full object-contain ${zoomCls}" loading="lazy" />`;
      }
      const posCls = effectiveFit === 'top' ? 'object-top' : effectiveFit === 'bottom' ? 'object-bottom' : 'object-center';
      return `<img src="${v.thumbnail}" alt="${escHtml(v.title)}" class="w-full h-full object-cover ${posCls} ${zoomCls}" loading="lazy" />`;
    }

    function renderLibrary() {
      const list = getFilteredVideos();
      const container = document.getElementById('libraryContainer');
      const empty = document.getElementById('emptyState');

      if (list.length === 0) {
        container.innerHTML = '';
        container.classList.add('hidden');
        empty.classList.remove('hidden');
        if (videos.length > 0) {
          document.getElementById('emptyTitle').textContent = 'Tidak ada video yang cocok';
          document.getElementById('emptyDesc').textContent = 'Coba ubah kata kunci pencarian atau pilih kategori lain.';
        } else {
          document.getElementById('emptyTitle').textContent = 'Belum ada video di library';
          document.getElementById('emptyDesc').innerHTML = `Upload video MP4 langsung ke folder <code class="text-brand-cyan">${escHtml(ghRepoPathLabel())}</code> di GitHub agar bisa ditonton &amp; dibagikan ke perangkat lain.`;
        }
        return;
      }

      container.classList.remove('hidden');
      empty.classList.add('hidden');

      if (viewMode === 'grid') {
        container.className = 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5';
        container.innerHTML = list.map(v => {
          const thumbStyle = v.thumbnail ? '' : `style="background:${makeGradientThumb(v.title)}"`;
          return `
            <article draggable="${isAdminMode ? 'true' : 'false'}" data-id="${escHtml(v.id)}" class="glass-card rounded-2xl overflow-hidden flex flex-col group animate-fade-up">
              <div data-action="play" data-id="${escHtml(v.id)}" class="relative ${getThumbAspectClass(false)} bg-navy-950 overflow-hidden cursor-pointer" ${thumbStyle}>
                ${renderThumbMedia(v, true)}
                <div class="absolute inset-0 z-[2] bg-gradient-to-t from-navy-950/85 via-navy-950/15 to-transparent opacity-80 group-hover:opacity-100 transition flex items-center justify-center">
                  <div class="w-12 h-12 rounded-full bg-brand-cyan/95 text-navy-950 flex items-center justify-center shadow-lg shadow-brand-cyan/40 scale-90 group-hover:scale-100 transition">
                    <i data-lucide="play" class="w-5 h-5 fill-navy-950 ml-0.5"></i>
                  </div>
                </div>
                <div class="absolute z-[3] top-2.5 left-2.5 flex items-center gap-1.5">
                  <span class="px-2 py-0.5 rounded-md text-[10px] font-semibold bg-navy-950/80 text-brand-cyan border border-brand-cyan/25 backdrop-blur-sm">${escHtml(v.category || 'Konten')}</span>
                  ${sourceBadgeHtml(v)}
                </div>
                <div class="absolute z-[3] top-2.5 right-2.5 flex items-center gap-1">
                  <button data-action="fav" data-id="${escHtml(v.id)}" title="Favorit"
                    class="p-1.5 rounded-lg bg-navy-950/75 backdrop-blur-sm ${v.favorite ? 'text-amber-300' : 'text-slate-300 hover:text-amber-300'} transition">
                    <i data-lucide="star" class="w-3.5 h-3.5 ${v.favorite ? 'fill-amber-300' : ''}"></i>
                  </button>
                </div>
                <span class="absolute z-[3] bottom-2.5 right-2.5 px-2 py-0.5 rounded-md text-[11px] font-semibold bg-black/75 text-white tabular-nums backdrop-blur-sm">
                  ${formatDuration(v.duration)}
                </span>
              </div>

              <div class="p-3.5 flex-1 flex flex-col gap-2">
                <h3 data-action="play" data-id="${escHtml(v.id)}" class="text-sm font-semibold text-white line-clamp-2 cursor-pointer hover:text-brand-cyan transition leading-snug">
                  ${escHtml(v.title)}
                </h3>
                ${v.description ? `<p class="text-[11px] text-slate-400 line-clamp-2">${escHtml(v.description)}</p>` : ''}
                <div class="mt-auto pt-2.5 border-t border-white/5 flex items-center justify-between gap-2 text-[11px] text-slate-400">
                  <span class="truncate">${formatBytes(v.size)}</span>
                  <div class="flex items-center gap-1 shrink-0">
                    <button data-action="share" data-id="${escHtml(v.id)}" title="Bagikan Link"
                      class="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-brand-cyan/10 hover:bg-brand-cyan/25 text-brand-cyan font-semibold transition">
                      <i data-lucide="share-2" class="w-3 h-3"></i>
                      <span>Share</span>
                    </button>
                    <button data-action="edit" data-id="${escHtml(v.id)}" title="Edit Detail" class="admin-only p-1.5 rounded-lg hover:bg-white/10 text-slate-300 hover:text-white transition">
                      <i data-lucide="pencil" class="w-3.5 h-3.5"></i>
                    </button>
                    <button data-action="delete" data-id="${escHtml(v.id)}" title="Hapus Video" class="admin-only p-1.5 rounded-lg hover:bg-rose-500/20 text-slate-300 hover:text-rose-300 transition">
                      <i data-lucide="trash-2" class="w-3.5 h-3.5"></i>
                    </button>
                  </div>
                </div>
              </div>
            </article>`;
        }).join('');
      } else {
        container.className = 'flex flex-col gap-2.5';
        container.innerHTML = list.map(v => {
          const thumbStyle = v.thumbnail ? '' : `style="background:${makeGradientThumb(v.title)}"`;
          return `
            <article draggable="${isAdminMode ? 'true' : 'false'}" data-id="${escHtml(v.id)}" class="glass-card rounded-xl p-2.5 sm:p-3 flex items-center gap-3 sm:gap-4 group animate-fade-up">
              <div class="admin-only text-slate-500 cursor-grab hidden sm:block shrink-0" title="Tarik untuk urutkan">
                <i data-lucide="grip-vertical" class="w-4 h-4"></i>
              </div>
              <div data-action="play" data-id="${escHtml(v.id)}" class="relative ${getThumbAspectClass(true)} rounded-lg overflow-hidden bg-navy-950 shrink-0 cursor-pointer" ${thumbStyle}>
                ${renderThumbMedia(v, false)}
                <div class="absolute inset-0 z-[2] bg-gradient-to-t from-navy-950/70 via-navy-950/15 to-transparent flex items-center justify-center">
                  <div class="w-9 h-9 rounded-full bg-brand-cyan/90 group-hover:bg-brand-cyan text-navy-950 flex items-center justify-center shadow-md shadow-brand-cyan/35 group-hover:scale-110 transition">
                    <i data-lucide="play" class="w-4 h-4 fill-navy-950 ml-0.5"></i>
                  </div>
                </div>
                <span class="absolute z-[3] bottom-1 right-1 px-1.5 py-0.5 rounded text-[10px] font-semibold bg-black/75 text-white tabular-nums">${formatDuration(v.duration)}</span>
              </div>
              <div class="min-w-0 flex-1">
                <div class="flex items-center gap-2 flex-wrap">
                  <h3 data-action="play" data-id="${escHtml(v.id)}" class="text-sm font-semibold text-white truncate cursor-pointer hover:text-brand-cyan transition">${escHtml(v.title)}</h3>
                  <span class="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-brand-cyan/15 text-brand-cyan border border-brand-cyan/25">${escHtml(v.category || 'Konten')}</span>
                  ${sourceBadgeHtml(v)}
                </div>
                ${v.description ? `<p class="text-xs text-slate-400 truncate mt-0.5">${escHtml(v.description)}</p>` : ''}
                <p class="text-[11px] text-slate-500 mt-1">${formatBytes(v.size)} &bull; ${formatDate(v.createdAt)}</p>
              </div>
              <div class="flex items-center gap-1 shrink-0">
                <button data-action="share" data-id="${escHtml(v.id)}" title="Bagikan Link"
                  class="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-brand-cyan/15 hover:bg-brand-cyan/25 text-brand-cyan text-xs font-semibold transition">
                  <i data-lucide="share-2" class="w-3.5 h-3.5"></i>
                  <span class="hidden md:inline">Share</span>
                </button>
                <button data-action="fav" data-id="${escHtml(v.id)}" title="Favorit" class="p-2 rounded-lg hover:bg-white/10 ${v.favorite ? 'text-amber-300' : 'text-slate-400 hover:text-amber-300'} transition">
                  <i data-lucide="star" class="w-4 h-4 ${v.favorite ? 'fill-amber-300' : ''}"></i>
                </button>
                <button data-action="edit" data-id="${escHtml(v.id)}" title="Edit" class="admin-only p-2 rounded-lg hover:bg-white/10 text-slate-300 hover:text-white transition">
                  <i data-lucide="pencil" class="w-4 h-4"></i>
                </button>
                <button data-action="delete" data-id="${escHtml(v.id)}" title="Hapus" class="admin-only p-2 rounded-lg hover:bg-rose-500/20 text-slate-300 hover:text-rose-300 transition">
                  <i data-lucide="trash-2" class="w-4 h-4"></i>
                </button>
              </div>
            </article>`;
        }).join('');
      }

      attachCardListeners(container);
      lucide.createIcons({ nodes: [container] });
    }

    function attachCardListeners(container) {
      container.querySelectorAll('[data-action]').forEach(el => {
        el.addEventListener('click', (e) => {
          e.stopPropagation();
          const id = el.dataset.id;
          const action = el.dataset.action;
          if (action === 'play') openPlayer(id);
          else if (action === 'share') openShareModal(id);
          else if (action === 'fav') toggleFavorite(id);
          else if (action === 'edit') openEditModal(id);
          else if (action === 'delete') openDeleteModal(id);
        });
      });

      container.querySelectorAll('article[draggable="true"]').forEach(card => {
        card.addEventListener('dragstart', (e) => {
          draggedId = card.dataset.id;
          card.classList.add('card-dragging');
          e.dataTransfer.effectAllowed = 'move';
          e.dataTransfer.setData('text/plain', draggedId);
        });
        card.addEventListener('dragend', () => {
          draggedId = null;
          card.classList.remove('card-dragging');
          container.querySelectorAll('.card-drop-target').forEach(el => el.classList.remove('card-drop-target'));
        });
        card.addEventListener('dragover', (e) => {
          if (!draggedId || draggedId === card.dataset.id) return;
          e.preventDefault();
          card.classList.add('card-drop-target');
        });
        card.addEventListener('dragleave', () => card.classList.remove('card-drop-target'));
        card.addEventListener('drop', async (e) => {
          if (!draggedId) return;
          e.preventDefault();
          card.classList.remove('card-drop-target');
          const targetId = card.dataset.id;
          if (draggedId && targetId && draggedId !== targetId) {
            await reorderVideos(draggedId, targetId);
          }
        });
      });
    }

    function refreshAll() {
      updateGhUI();
      renderStats();
      renderCategories();
      renderLibrary();
    }

    // =========================================================================
    // UPLOAD & ACTIONS
    // =========================================================================
    async function handleFiles(fileList) {
      const files = [...fileList].filter(f => f.type.startsWith('video/') || VIDEO_EXT_RE.test(f.name));
      if (files.length === 0) {
        showToast('Pilih file video yang valid (MP4, WebM, MOV, MKV, OGG).', 'error');
        return;
      }

      const canPushGithub = Boolean(ghConfig.owner && ghConfig.token);
      if (!canPushGithub) {
        showToast('Token Admin GitHub belum diisi — video disimpan lokal sementara di browser ini.', 'info');
      }

      const wrap = document.getElementById('uploadProgressWrap');
      const label = document.getElementById('uploadProgressLabel');
      const bar = document.getElementById('uploadProgressBar');
      const pct = document.getElementById('uploadProgressPct');
      wrap.classList.remove('hidden');

      let ghUploaded = 0;
      let localAdded = 0;

      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        const sizeMB = file.size / (1024 * 1024);
        const progress = Math.round((i / files.length) * 100);
        bar.style.width = `${progress}%`;
        pct.textContent = `${progress}%`;
        label.querySelector('span').textContent = `Memproses ${i + 1}/${files.length}: ${file.name}`;

        const meta = await extractVideoMetadata(file);

        if (canPushGithub) {
          if (sizeMB > HARD_GH_LIMIT_MB) {
            showToast(`${file.name} (${sizeMB.toFixed(1)} MB) melebihi batas 100 MB GitHub.`, 'error');
            continue;
          }
          if (sizeMB > MAX_BROWSER_UPLOAD_MB) {
            showToast(`${file.name} (${sizeMB.toFixed(1)} MB) cukup besar; upload browser mungkin lambat. Mencoba mengunggah...`, 'info');
          }
          try {
            label.querySelector('span').textContent = `Mengunggah ke GitHub (${i + 1}/${files.length}): ${file.name}`;
            await uploadFileToGitHub(file, meta);
            ghUploaded++;
            continue;
          } catch (err) {
            const msg = `Upload ke GitHub gagal untuk ${file.name}: ${err.message}`;
            showToast(msg, 'error');
            showStatusAlert(msg, 'error');
            continue;
          }
        }

        // Local fallback (IndexedDB)
        const maxOrder = videos.reduce((m, v) => Math.max(m, v.order ?? 0), -1);
        const record = {
          id: uid(),
          filename: file.name,
          title: cleanTitleFromFilename(file.name),
          description: '',
          category: 'Konten',
          duration: meta.duration,
          size: file.size,
          mimeType: file.type || 'video/mp4',
          thumbnail: meta.thumbnail,
          favorite: false,
          createdAt: Date.now(),
          order: maxOrder + 1,
          sourceType: 'local',
          blob: file
        };
        await dbPut(record);
        localVideos.push(record);
        localAdded++;
      }

      bar.style.width = '100%';
      pct.textContent = '100%';
      setTimeout(() => { wrap.classList.add('hidden'); bar.style.width = '0%'; }, 650);

      if (ghUploaded > 0) {
        showToast(`${ghUploaded} video berhasil dipublish ke GitHub ${ghRepoPathLabel()}!`, 'success');
        await syncFromGitHub(true);
      } else if (localAdded > 0) {
        showToast(`${localAdded} video disimpan lokal di browser ini.`, 'success');
        rebuildVideoList();
      }
    }

    async function toggleFavorite(id) {
      const v = videos.find(x => x.id === id);
      if (!v) return;
      v.favorite = !v.favorite;
      if (v.sourceType === 'github') {
        if (ghConfig.token) {
          ghMetaMap[v.filename] = { ...(ghMetaMap[v.filename] || {}), favorite: v.favorite, title: v.title, category: v.category, description: v.description };
          try { await saveGitHubMetadata(); } catch {}
        }
      } else {
        await dbPut(v);
      }
      refreshAll();
      if (currentPlayingId === id) syncPlayerFavUI(v);
    }

    async function reorderVideos(srcId, targetId) {
      const sorted = [...videos].sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
      const fromIdx = sorted.findIndex(x => x.id === srcId);
      const toIdx = sorted.findIndex(x => x.id === targetId);
      if (fromIdx < 0 || toIdx < 0) return;
      const [moved] = sorted.splice(fromIdx, 1);
      sorted.splice(toIdx, 0, moved);
      let touchedGh = false;
      for (let i = 0; i < sorted.length; i++) {
        sorted[i].order = i;
        if (sorted[i].sourceType === 'github') {
          ghMetaMap[sorted[i].filename] = { ...(ghMetaMap[sorted[i].filename] || {}), order: i };
          touchedGh = true;
        } else {
          await dbPut(sorted[i]);
        }
      }
      if (touchedGh && ghConfig.token) {
        try { await saveGitHubMetadata(); } catch {}
      }
      sortMode = 'manual';
      document.getElementById('sortSelect').value = 'manual';
      safeStorage.set('fw_vault_prefs_v2', { sortMode, viewMode, thumbRatio });
      refreshAll();
      showToast('Urutan video diperbarui.', 'info');
    }

    // =========================================================================
    // SHARE MODAL
    // =========================================================================
    const shareModal = document.getElementById('shareModal');
    function openShareModal(id) {
      const v = videos.find(x => x.id === id);
      if (!v) return;
      currentShareId = id;
      const isLocal = v.sourceType === 'local';
      const info = buildShareInfo(v);
      const pageUrl = info.url;
      const rawUrl = (v.sourceType === 'github' || v.sourceType === 'url') ? (v.url || '') : '';

      document.getElementById('shareVideoTitle').textContent = v.title;
      document.getElementById('shareLocalWarn').classList.toggle('hidden', !isLocal);
      document.getElementById('sharePageUrl').value = pageUrl;
      document.getElementById('shareRawWrap').classList.toggle('hidden', !rawUrl);
      document.getElementById('shareRawUrl').value = rawUrl;

      const badge = document.getElementById('shareOgBadge');
      const dlBtn = document.getElementById('btnDownloadOgHtml');
      if (isLocal) {
        badge.classList.add('hidden');
        dlBtn.classList.add('hidden');
      } else if (info.hasOgPage) {
        badge.className = 'rounded-xl px-3 py-2 text-[11px] font-medium border flex items-center gap-2 border-emerald-500/35 bg-emerald-500/10 text-emerald-300';
        badge.innerHTML = '<i data-lucide="check-circle-2" class="w-4 h-4 shrink-0"></i><span>Preview cover OG WhatsApp siap! Paste link ini ke WhatsApp untuk menampilkan cover video.</span>';
        badge.classList.remove('hidden');
        dlBtn.classList.add('hidden');
      } else {
        badge.className = 'rounded-xl px-3 py-2 text-[11px] font-medium border flex items-center gap-2 border-amber-400/30 bg-amber-500/10 text-amber-200';
        badge.innerHTML = '<i data-lucide="sparkles" class="w-4 h-4 shrink-0"></i><span>Halaman OG statis belum terdeteksi di <code>video/share/</code>. Aktifkan workflow GitHub Actions atau unduh file HTML di bawah.</span>';
        badge.classList.remove('hidden');
        dlBtn.classList.remove('hidden');
        dlBtn.classList.add('inline-flex');
      }

      const text = `Tonton video "${v.title}" di FixWeb Video Vault: ${pageUrl}`;
      document.getElementById('shareWaLink').href = `https://wa.me/?text=${encodeURIComponent(text)}`;
      document.getElementById('shareTgLink').href = `https://t.me/share/url?url=${encodeURIComponent(pageUrl)}&text=${encodeURIComponent(v.title)}`;

      toggleModal(shareModal, true);
      lucide.createIcons({ nodes: [shareModal] });
    }

    function downloadOgShareHtml(v) {
      const slug = slugFromFilename(v.filename || v.title || 'video');
      const base = getSiteBaseUrl();
      const coverUrl = ghCoverMap[slug] || `${base}/video/covers/${encodeURIComponent(slug)}.jpg`;
      const pageUrl = `${base}/video/share/${encodeURIComponent(slug)}.html`;
      const targetUrl = `../?v=${encodeURIComponent(v.filename || v.id)}`;
      const title = escHtml(v.title || 'Video FixWeb');
      const desc = escHtml(v.description || 'Tonton video di FixWeb Video Vault');
      const html = `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${title} — FixWeb Video Vault</title>
  <meta name="description" content="${desc}" />
  <meta property="og:site_name" content="FixWeb Video Vault" />
  <meta property="og:type" content="video.other" />
  <meta property="og:title" content="${title}" />
  <meta property="og:description" content="${desc}" />
  <meta property="og:url" content="${pageUrl}" />
  <meta property="og:image" content="${coverUrl}" />
  <meta property="og:image:secure_url" content="${coverUrl}" />
  <meta property="og:image:type" content="image/jpeg" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${title}" />
  <meta name="twitter:description" content="${desc}" />
  <meta name="twitter:image" content="${coverUrl}" />
  <meta http-equiv="refresh" content="0; url=${targetUrl}" />
  <script>window.location.replace("${targetUrl}");<\/script>
</head>
<body style="margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;background:#020c1b;color:#fff;font-family:system-ui,sans-serif;text-align:center;padding:24px;">
  <div>
    <img src="${coverUrl}" alt="${title}" style="max-width:360px;width:100%;border-radius:12px;" />
    <h1 style="font-size:18px;margin:14px 0 8px;">${title}</h1>
    <a href="${targetUrl}" style="display:inline-block;padding:10px 18px;border-radius:10px;background:#00c8ff;color:#020c1b;font-weight:700;text-decoration:none;">Tonton Video Sekarang</a>
  </div>
</body>
</html>`;
      const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `${slug}.html`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 1000);
      showToast(`File ${slug}.html diunduh — upload ke folder video/share/ di GitHub.`, 'success');
    }

    async function copyText(str, label) {
      try {
        await navigator.clipboard.writeText(str);
        showToast(`${label} berhasil disalin!`, 'success');
      } catch {
        const ta = document.createElement('textarea');
        ta.value = str;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        ta.remove();
        showToast(`${label} berhasil disalin!`, 'success');
      }
    }

    document.getElementById('btnCloseShare').addEventListener('click', () => toggleModal(shareModal, false));
    document.getElementById('btnCopyPageUrl').addEventListener('click', () => copyText(document.getElementById('sharePageUrl').value, 'Link halaman'));
    document.getElementById('btnCopyRawUrl').addEventListener('click', () => copyText(document.getElementById('shareRawUrl').value, 'Link MP4'));
    document.getElementById('btnDownloadOgHtml').addEventListener('click', () => {
      const v = videos.find(x => x.id === currentShareId);
      if (v) downloadOgShareHtml(v);
    });
    document.getElementById('btnNativeShare').addEventListener('click', async () => {
      const v = videos.find(x => x.id === currentShareId);
      const url = document.getElementById('sharePageUrl').value;
      if (navigator.share && v) {
        try { await navigator.share({ title: v.title, text: `Tonton "${v.title}"`, url }); } catch {}
      } else {
        copyText(url, 'Link video');
      }
    });

    // =========================================================================
    // VIDEO PLAYER
    // =========================================================================
    const mainVideo = document.getElementById('mainVideo');
    const playerModal = document.getElementById('playerModal');

    function syncPlayerFavUI(v) {
      const btn = document.getElementById('btnPlayerFav');
      btn.className = `p-2 rounded-lg hover:bg-white/10 transition ${v.favorite ? 'text-amber-300' : 'text-slate-300'}`;
    }

    function openPlayer(id) {
      const v = videos.find(x => x.id === id);
      if (!v) return;
      currentPlayingId = id;
      const src = getVideoSrc(v);
      document.getElementById('playerTitle').textContent = v.title;
      document.getElementById('playerCategory').textContent = v.category || 'Konten';
      document.getElementById('playerMeta').textContent = `${formatBytes(v.size)} • ${formatDuration(v.duration)} • ${formatDate(v.createdAt)}`;
      syncPlayerFavUI(v);

      mainVideo.src = src;
      mainVideo.playbackRate = parseFloat(document.getElementById('speedSelect').value) || 1;
      playerModal.classList.remove('hidden');
      playerModal.classList.add('flex');
      document.body.style.overflow = 'hidden';
      mainVideo.play().catch(() => {});

      const filtered = getFilteredVideos();
      const idx = filtered.findIndex(x => x.id === id);
      document.getElementById('btnPrevVid').disabled = idx <= 0;
      document.getElementById('btnNextVid').disabled = idx < 0 || idx >= filtered.length - 1;
      syncPlayPauseUI();
      lucide.createIcons({ nodes: [playerModal] });
    }

    function closePlayer() {
      mainVideo.pause();
      mainVideo.removeAttribute('src');
      mainVideo.load();
      currentPlayingId = null;
      playerModal.classList.add('hidden');
      playerModal.classList.remove('flex');
      document.body.style.overflow = '';
    }

    function syncPlayPauseUI() {
      const paused = mainVideo.paused;
      const btn = document.getElementById('btnPlayPause');
      if (btn) {
        btn.innerHTML = `<i data-lucide="${paused ? 'play' : 'pause'}" class="w-4 h-4 fill-navy-950"></i>`;
        lucide.createIcons({ nodes: [btn] });
      }
    }

    mainVideo.addEventListener('play', syncPlayPauseUI);
    mainVideo.addEventListener('pause', syncPlayPauseUI);
    mainVideo.addEventListener('ended', () => {
      if (mainVideo.loop) return;
      const filtered = getFilteredVideos();
      const idx = filtered.findIndex(x => x.id === currentPlayingId);
      if (idx >= 0 && idx < filtered.length - 1) openPlayer(filtered[idx + 1].id);
    });

    document.getElementById('btnClosePlayer').addEventListener('click', closePlayer);
    document.getElementById('btnPlayerShare').addEventListener('click', () => { if (currentPlayingId) openShareModal(currentPlayingId); });
    document.getElementById('btnPlayerFav').addEventListener('click', () => { if (currentPlayingId) toggleFavorite(currentPlayingId); });
    playerModal.addEventListener('click', (e) => { if (e.target === playerModal) closePlayer(); });
    document.getElementById('btnPlayPause').addEventListener('click', () => {
      if (mainVideo.paused) mainVideo.play().catch(() => {}); else mainVideo.pause();
    });
    document.getElementById('btnSeekBack').addEventListener('click', () => { mainVideo.currentTime = Math.max(0, mainVideo.currentTime - 10); });
    document.getElementById('btnSeekFwd').addEventListener('click', () => { mainVideo.currentTime = Math.min(mainVideo.duration || 0, mainVideo.currentTime + 10); });
    document.getElementById('speedSelect').addEventListener('change', (e) => { mainVideo.playbackRate = parseFloat(e.target.value) || 1; });
    document.getElementById('btnLoop').addEventListener('click', (e) => {
      mainVideo.loop = !mainVideo.loop;
      e.currentTarget.classList.toggle('text-brand-cyan', mainVideo.loop);
      e.currentTarget.classList.toggle('bg-brand-cyan/15', mainVideo.loop);
    });
    document.getElementById('btnPiP').addEventListener('click', async () => {
      try {
        if (document.pictureInPictureElement) await document.exitPictureInPicture();
        else if (mainVideo.requestPictureInPicture) await mainVideo.requestPictureInPicture();
      } catch {}
    });
    document.getElementById('btnPrevVid').addEventListener('click', () => {
      const filtered = getFilteredVideos();
      const idx = filtered.findIndex(x => x.id === currentPlayingId);
      if (idx > 0) openPlayer(filtered[idx - 1].id);
    });
    document.getElementById('btnNextVid').addEventListener('click', () => {
      const filtered = getFilteredVideos();
      const idx = filtered.findIndex(x => x.id === currentPlayingId);
      if (idx >= 0 && idx < filtered.length - 1) openPlayer(filtered[idx + 1].id);
    });
    document.getElementById('btnPlayerDownload').addEventListener('click', () => {
      const v = videos.find(x => x.id === currentPlayingId);
      if (!v) return;
      const a = document.createElement('a');
      a.href = getVideoSrc(v);
      a.download = v.filename || (v.title + '.mp4');
      a.target = '_blank';
      a.rel = 'noopener';
      a.click();
    });

    document.addEventListener('keydown', (e) => {
      if (!currentPlayingId) return;
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) return;
      if (e.key === 'Escape') closePlayer();
      else if (e.key === ' ') { e.preventDefault(); if (mainVideo.paused) mainVideo.play().catch(() => {}); else mainVideo.pause(); }
      else if (e.key === 'ArrowLeft') mainVideo.currentTime = Math.max(0, mainVideo.currentTime - 10);
      else if (e.key === 'ArrowRight') mainVideo.currentTime = Math.min(mainVideo.duration || 0, mainVideo.currentTime + 10);
      else if (e.key.toLowerCase() === 'm') mainVideo.muted = !mainVideo.muted;
      else if (e.key.toLowerCase() === 'f') {
        if (!document.fullscreenElement) mainVideo.requestFullscreen?.().catch(() => {});
        else document.exitFullscreen?.();
      }
    });

    // =========================================================================
    // OTHER MODALS
    // =========================================================================
    const urlModal = document.getElementById('urlModal');
    const editModal = document.getElementById('editModal');
    const deleteModal = document.getElementById('deleteModal');
    const githubModal = document.getElementById('githubModal');

    const toggleModal = (m, show) => {
      m.classList.toggle('hidden', !show);
      m.classList.toggle('flex', show);
    };

    document.getElementById('btnOpenUrl').addEventListener('click', () => toggleModal(urlModal, true));
    document.getElementById('btnCloseUrl').addEventListener('click', () => toggleModal(urlModal, false));
    document.getElementById('btnCancelUrl').addEventListener('click', () => toggleModal(urlModal, false));
    urlModal.addEventListener('click', (e) => { if (e.target === urlModal) toggleModal(urlModal, false); });

    document.getElementById('urlForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      const url = document.getElementById('urlInput').value.trim();
      const title = document.getElementById('urlTitle').value.trim();
      const category = document.getElementById('urlCategory').value;
      const duration = parseInt(document.getElementById('urlDuration').value, 10) || 0;
      const description = document.getElementById('urlDesc').value.trim();
      const maxOrder = videos.reduce((m, v) => Math.max(m, v.order ?? 0), -1);
      const rec = {
        id: uid(), title, description, category, duration,
        size: 0, thumbnail: '', favorite: false, createdAt: Date.now(),
        order: maxOrder + 1, sourceType: 'url', url
      };
      await dbPut(rec);
      localVideos.push(rec);
      e.target.reset();
      toggleModal(urlModal, false);
      rebuildVideoList();
      showToast('Video URL berhasil ditambahkan.', 'success');
    });

    function openEditModal(id) {
      const v = videos.find(x => x.id === id);
      if (!v) return;
      document.getElementById('editId').value = v.id;
      document.getElementById('editTitle').value = v.title || '';
      document.getElementById('editCategory').value = v.category || 'Konten';
      document.getElementById('editDesc').value = v.description || '';
      document.getElementById('editThumbFit').value = v.thumbFit || 'smart';
      toggleModal(editModal, true);
    }
    document.getElementById('btnCloseEdit').addEventListener('click', () => toggleModal(editModal, false));
    document.getElementById('btnCancelEdit').addEventListener('click', () => toggleModal(editModal, false));
    editModal.addEventListener('click', (e) => { if (e.target === editModal) toggleModal(editModal, false); });

    document.getElementById('editForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      const id = document.getElementById('editId').value;
      const v = videos.find(x => x.id === id);
      if (!v) return;
      v.title = document.getElementById('editTitle').value.trim() || v.title;
      v.category = document.getElementById('editCategory').value;
      v.description = document.getElementById('editDesc').value.trim();
      v.thumbFit = document.getElementById('editThumbFit').value || 'smart';

      if (v.sourceType === 'github') {
        if (!ghConfig.token) {
          showToast('Isi Token Admin GitHub untuk menyimpan perubahan ke repo.', 'error');
        } else {
          ghMetaMap[v.filename] = {
            ...(ghMetaMap[v.filename] || {}),
            title: v.title, category: v.category, description: v.description, thumbFit: v.thumbFit, favorite: v.favorite
          };
          try {
            await saveGitHubMetadata();
            showToast('Perubahan disimpan ke GitHub.', 'success');
          } catch (err) {
            showToast(`Gagal simpan metadata: ${err.message}`, 'error');
          }
        }
      } else {
        await dbPut(v);
        showToast('Detail video diperbarui.', 'success');
      }
      toggleModal(editModal, false);
      refreshAll();
    });

    function openDeleteModal(id) {
      const v = videos.find(x => x.id === id);
      if (!v) return;
      deleteMode = 'single';
      pendingDeleteId = id;
      document.getElementById('deleteTitle').textContent = 'Hapus Video Ini?';
      document.getElementById('deleteDesc').textContent = v.sourceType === 'github'
        ? `"${v.title}" akan dihapus permanen dari folder GitHub ${ghRepoPathLabel()}.`
        : `"${v.title}" akan dihapus dari penyimpanan lokal browser ini.`;
      toggleModal(deleteModal, true);
    }

    document.getElementById('btnClearLocal').addEventListener('click', () => {
      deleteMode = 'local-all';
      pendingDeleteId = null;
      document.getElementById('deleteTitle').textContent = 'Bersihkan Video Lokal?';
      document.getElementById('deleteDesc').textContent = `Menghapus ${localVideos.length} video lokal/URL sementara di browser ini. Video di GitHub tidak terpengaruh.`;
      toggleModal(deleteModal, true);
    });

    document.getElementById('btnCancelDelete').addEventListener('click', () => toggleModal(deleteModal, false));
    deleteModal.addEventListener('click', (e) => { if (e.target === deleteModal) toggleModal(deleteModal, false); });
    document.getElementById('btnConfirmDelete').addEventListener('click', async () => {
      if (deleteMode === 'local-all') {
        localVideos.forEach(v => { if (v._objectUrl) URL.revokeObjectURL(v._objectUrl); });
        await dbClearLocal();
        localVideos = [];
        toggleModal(deleteModal, false);
        rebuildVideoList();
        showToast('Semua video lokal telah dibersihkan.', 'info');
      } else if (pendingDeleteId) {
        const v = videos.find(x => x.id === pendingDeleteId);
        if (!v) return;
        if (v.sourceType === 'github') {
          if (!ghConfig.token) {
            toggleModal(deleteModal, false);
            showToast('Isi Token Admin GitHub terlebih dahulu untuk menghapus file dari repo.', 'error');
            openGithubModal();
            return;
          }
          try {
            await deleteFileFromGitHub(v);
            githubVideos = githubVideos.filter(x => x.id !== pendingDeleteId);
            showToast('Video berhasil dihapus dari GitHub.', 'success');
          } catch (err) {
            showToast(`Gagal hapus: ${err.message}`, 'error');
          }
        } else {
          if (v._objectUrl) URL.revokeObjectURL(v._objectUrl);
          await dbDelete(pendingDeleteId);
          localVideos = localVideos.filter(x => x.id !== pendingDeleteId);
          showToast('Video lokal dihapus.', 'info');
        }
        toggleModal(deleteModal, false);
        rebuildVideoList();
      }
    });

    function openGithubModal() {
      document.getElementById('ghOwner').value = ghConfig.owner;
      document.getElementById('ghRepo').value = ghConfig.repo;
      document.getElementById('ghBranch').value = ghConfig.branch;
      document.getElementById('ghPath').value = ghConfig.path;
      document.getElementById('ghToken').value = ghConfig.token;
      toggleModal(githubModal, true);
      lucide.createIcons({ nodes: [githubModal] });
    }

    document.getElementById('btnOpenGithub').addEventListener('click', openGithubModal);
    document.getElementById('btnBannerSetup').addEventListener('click', openGithubModal);
    document.getElementById('btnEmptyGithub').addEventListener('click', openGithubModal);
    document.getElementById('btnCloseGithub').addEventListener('click', () => toggleModal(githubModal, false));
    document.getElementById('btnCancelGithub').addEventListener('click', () => toggleModal(githubModal, false));
    githubModal.addEventListener('click', (e) => { if (e.target === githubModal) toggleModal(githubModal, false); });

    document.getElementById('btnCloseAlert').addEventListener('click', hideStatusAlert);
    document.getElementById('btnTestGh').addEventListener('click', () => {
      testGitHubConnection(
        document.getElementById('ghOwner').value.trim(),
        document.getElementById('ghRepo').value.trim() || 'fixweb',
        document.getElementById('ghBranch').value.trim() || 'main',
        document.getElementById('ghPath').value.trim().replace(/^\/+|\/+$/g, '') || 'video/upload',
        document.getElementById('ghToken').value.trim()
      );
    });
    document.getElementById('btnToggleToken').addEventListener('click', (e) => {
      const inp = document.getElementById('ghToken');
      const isPwd = inp.type === 'password';
      inp.type = isPwd ? 'text' : 'password';
      e.currentTarget.innerHTML = `<i data-lucide="${isPwd ? 'eye-off' : 'eye'}" class="w-4 h-4"></i>`;
      lucide.createIcons({ nodes: [e.currentTarget] });
    });

    document.getElementById('btnClearToken').addEventListener('click', () => {
      ghConfig.token = '';
      document.getElementById('ghToken').value = '';
      safeStorage.set('fw_vault_gh', ghConfig);
      updateGhUI();
      showToast('Token GitHub dihapus dari browser ini.', 'info');
    });

    document.getElementById('githubForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      ghConfig.owner = document.getElementById('ghOwner').value.trim();
      ghConfig.repo = document.getElementById('ghRepo').value.trim() || 'fixweb';
      ghConfig.branch = document.getElementById('ghBranch').value.trim() || 'main';
      ghConfig.path = document.getElementById('ghPath').value.trim().replace(/^\/+|\/+$/g, '') || 'video/upload';
      ghConfig.token = document.getElementById('ghToken').value.trim();
      safeStorage.set('fw_vault_gh', ghConfig);
      toggleModal(githubModal, false);
      updateGhUI();
      await syncFromGitHub(false);
    });

    // =========================================================================
    // WIRE CONTROLS & INIT
    // =========================================================================
    const fileInput = document.getElementById('fileInput');
    const dropZone = document.getElementById('dropZone');
    const triggerUpload = () => fileInput.click();
    document.getElementById('btnUploadTop').addEventListener('click', triggerUpload);
    document.getElementById('btnEmptyUpload').addEventListener('click', triggerUpload);
    dropZone.addEventListener('click', triggerUpload);
    fileInput.addEventListener('change', (e) => {
      if (e.target.files?.length) handleFiles(e.target.files);
      e.target.value = '';
    });

    ['dragenter', 'dragover'].forEach(evt => {
      dropZone.addEventListener(evt, (e) => {
        if (draggedId) return;
        e.preventDefault();
        dropZone.classList.add('drag-over-zone');
      });
    });
    ['dragleave', 'drop'].forEach(evt => {
      dropZone.addEventListener(evt, (e) => {
        if (draggedId) return;
        e.preventDefault();
        dropZone.classList.remove('drag-over-zone');
      });
    });
    dropZone.addEventListener('drop', (e) => {
      if (draggedId) return;
      if (e.dataTransfer?.files?.length) handleFiles(e.dataTransfer.files);
    });

    document.getElementById('btnSyncGh').addEventListener('click', () => {
      if (!ghConfig.owner) { openGithubModal(); return; }
      syncFromGitHub(false);
    });

    const searchInput = document.getElementById('searchInput');
    const btnClearSearch = document.getElementById('btnClearSearch');
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value;
      btnClearSearch.classList.toggle('hidden', !searchQuery);
      renderLibrary();
    });
    btnClearSearch.addEventListener('click', () => {
      searchQuery = '';
      searchInput.value = '';
      btnClearSearch.classList.add('hidden');
      renderLibrary();
    });

    const ratioSelect = document.getElementById('ratioSelect');
    if (thumbRatio === '16/9') thumbRatio = '16/9-blur';
    else if (thumbRatio === '4/5') thumbRatio = '4/5-blur';
    else if (thumbRatio === '9/16') thumbRatio = '9/16-cover';
    ratioSelect.value = thumbRatio;
    ratioSelect.addEventListener('change', (e) => {
      thumbRatio = e.target.value;
      safeStorage.set('fw_vault_prefs_v2', { sortMode, viewMode, thumbRatio });
      renderLibrary();
    });

    const sortSelect = document.getElementById('sortSelect');
    sortSelect.value = sortMode;
    sortSelect.addEventListener('change', (e) => {
      sortMode = e.target.value;
      safeStorage.set('fw_vault_prefs_v2', { sortMode, viewMode, thumbRatio });
      renderLibrary();
    });

    function updateViewToggleUI() {
      const g = document.getElementById('btnViewGrid');
      const l = document.getElementById('btnViewList');
      g.className = `p-1.5 rounded-lg transition ${viewMode === 'grid' ? 'bg-brand-cyan text-navy-950' : 'text-slate-400 hover:text-white'}`;
      l.className = `p-1.5 rounded-lg transition ${viewMode === 'list' ? 'bg-brand-cyan text-navy-950' : 'text-slate-400 hover:text-white'}`;
    }
    document.getElementById('btnViewGrid').addEventListener('click', () => {
      viewMode = 'grid';
      safeStorage.set('fw_vault_prefs_v2', { sortMode, viewMode, thumbRatio });
      updateViewToggleUI();
      renderLibrary();
    });
    document.getElementById('btnViewList').addEventListener('click', () => {
      viewMode = 'list';
      safeStorage.set('fw_vault_prefs_v2', { sortMode, viewMode, thumbRatio });
      updateViewToggleUI();
      renderLibrary();
    });

    // Boot
    (async function init() {
      lucide.createIcons();
      updateViewToggleUI();
      updateGhUI();

      // Check URL params (?owner=...&repo=...&v=...&admin=1|0)
      const params = new URLSearchParams(window.location.search);
      if (params.get('owner')) ghConfig.owner = params.get('owner');
      if (params.get('repo')) ghConfig.repo = params.get('repo');
      const adminParam = params.get('admin');
      if (adminParam === '1') {
        safeStorage.set('fw_vault_admin', true);
      } else if (adminParam === '0') {
        safeStorage.remove('fw_vault_admin');
      }
      isAdminMode = Boolean(safeStorage.get('fw_vault_admin', false) || ghConfig.token);
      document.body.classList.toggle('is-admin', isAdminMode);
      const targetVideoParam = params.get('v');

      await openDB();
      localVideos = await dbGetAll();
      rebuildVideoList();

      if (ghConfig.owner) {
        await syncFromGitHub(true);
      }

      if (targetVideoParam) {
        const match = videos.find(v => v.filename === targetVideoParam || v.id === targetVideoParam || v.id === 'gh:' + targetVideoParam);
        if (match) openPlayer(match.id);
      }
    })();
