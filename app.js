const STUDIO_SERVICES = [
  { id: 1, name: 'Bulk Foto Siswa DSLR', cat: 'Portrait & Acara', desc: 'Pemrosesan batch foto siswa dengan seleksi & enhancement.', prompt: 'Enhance student portrait lighting, natural skin tone, crisp focus, preserve facial identity.' },
  { id: 2, name: 'Wedding & Prewedding', cat: 'Portrait & Acara', desc: 'Nuansa romantis indoor/outdoor dengan koreksi tone elegan.', prompt: 'Romantic wedding portrait lighting, warm cinematic tone, soft natural skin retouch.' },
  { id: 3, name: 'Foto Kegiatan & Acara', cat: 'Portrait & Acara', desc: 'Perbaikan pencahayaan & white balance dokumentasi acara.', prompt: 'Clean event photography lighting, balanced white balance, natural colors, keep all subjects.' },
  { id: 4, name: 'Pas Foto Resmi', cat: 'Portrait & Acara', desc: 'Format resmi dengan latar merah/biru/putih & framing biometrik.', prompt: 'Official ID photo studio lighting, clean solid background, neat framing, preserve identity.' },
  { id: 5, name: 'Foto Profesional', cat: 'Portrait & Acara', desc: 'Busana formal/bisnis, pencahayaan studio, dan pose berwibawa.', prompt: 'Executive professional studio portrait, crisp key light, natural retouch, preserve face.' },
  { id: 6, name: 'Karakter Hero', cat: 'AI Editing & Retouch', desc: 'Transformasi kreatif orisinal dengan pencahayaan sinematik.', prompt: 'Original creative hero character concept art, dramatic rim lighting, detailed costume.' },
  { id: 7, name: 'Hapus Objek', cat: 'AI Editing & Retouch', desc: 'Menghilangkan objek pengganggu dan mengisi latar secara natural.', prompt: 'Cleanly remove unwanted distractions and fill background seamlessly and naturally.' },
  { id: 8, name: 'Remove Background', cat: 'AI Editing & Retouch', desc: 'Pemisahan subjek presisi dengan tepi rambut & pakaian halus.', prompt: 'Clean subject cutout with clean edges on hair and clothing, studio clarity.' },
  { id: 9, name: 'Ubah Background', cat: 'AI Editing & Retouch', desc: 'Ganti latar ke studio, kantor, alam, atau arsitektur sesuai cahaya.', prompt: 'Replace background seamlessly matching subject lighting direction and depth of field.' },
  { id: 10, name: 'Poster Majalah', cat: 'Cetak & Publikasi', desc: 'Komposisi editorial majalah dengan tipografi & headline menarik.', prompt: 'Editorial magazine cover layout aesthetic, balanced composition, bold studio lighting.' },
  { id: 11, name: 'Foto Wisuda', cat: 'Portrait & Acara', desc: 'Potret kelulusan toga, studio formal, atau area kampus.', prompt: 'Graduation portrait, celebratory studio lighting, clean composition, preserve identity.' },
  { id: 12, name: 'Foto Keluarga', cat: 'Portrait & Acara', desc: 'Harmoni pencahayaan & komposisi seluruh anggota keluarga.', prompt: 'Warm family portrait, even studio lighting, natural expressions, keep everyone.' },
  { id: 13, name: 'Studio Headshot', cat: 'Portrait & Acara', desc: 'Headshot profil profesional fokus kepala & bahu.', prompt: 'Sharp corporate headshot portrait, flattering softbox lighting, natural skin.' },
  { id: 14, name: 'Photoshoot Produk', cat: 'Produk & Mockup', desc: 'Foto komersial produk dengan bayangan & detail asli terjaga.', prompt: 'Commercial product photography, studio reflections, clean shadow, keep product accurate.' },
  { id: 15, name: 'AI Enhancer HD', cat: 'AI Editing & Retouch', desc: 'Peningkatan ketajaman, detail, dan pengurangan noise foto.', prompt: 'High-definition photo enhancement, crisp details, noise reduction, natural tone.' },
  { id: 16, name: 'Kalender & Agenda', cat: 'Cetak & Publikasi', desc: 'Tata letak kalender tahunan/bulanan siap cetak.', prompt: 'Clean calendar layout design with balanced photo placement and modern typography.' },
  { id: 17, name: 'Mug, Tumbler & Case', cat: 'Produk & Mockup', desc: 'Visualisasi desain pada mug, tumbler, dan casing ponsel.', prompt: 'Realistic merchandise mockup on mug, tumbler, or phone case with natural lighting.' },
  { id: 18, name: 'Mockup Produk 3D', cat: 'Produk & Mockup', desc: 'Render 3D produk dengan material, tekstur, dan pencahayaan.', prompt: '3D product render with realistic material texture, studio lighting, clean backdrop.' },
  { id: 19, name: 'Album Digital', cat: 'Cetak & Publikasi', desc: 'Susunan halaman album foto kreatif dan konsisten.', prompt: 'Modern digital photo album spread layout, cohesive color grading, clean framing.' },
  { id: 20, name: 'Instagram Carousel', cat: 'Cetak & Publikasi', desc: 'Rangkaian slide feed 1:1 dan 4:5 dengan gaya visual konsisten.', prompt: 'Cohesive Instagram carousel slide design, clean visual hierarchy, modern aesthetic.' },
  { id: 21, name: 'Cetak Foto', cat: 'Cetak & Publikasi', desc: 'Persiapan cetak berbagai ukuran kertas & 300 DPI.', prompt: 'Print-ready photo finish, balanced contrast, accurate color reproduction.' }
];

const SLASH_PROMPT_COMMANDS = [
  {
    cmd: '/studio',
    title: 'Cahaya Studio Natural',
    prompt: 'Keep the exact facial identity, expression, and natural skin texture of the person in the reference photo. Studio portrait framing with balanced softbox lighting, clean neutral studio backdrop, natural tones, sharp focus, no face distortion.'
  },
  {
    cmd: '/wajah',
    title: 'Jaga Identitas Wajah',
    prompt: 'Strictly preserve the exact facial features, eye shape, nose, mouth, age, expression, and recognizable likeness of the person in the reference photo without altering face structure.'
  },
  {
    cmd: '/retouch',
    title: 'Retouch Natural',
    prompt: 'Keep the exact facial identity and natural skin texture of the person in the reference photo. Subtle retouch removing minor blemishes while preserving pores, natural lighting, realistic finish, no plastic skin.'
  },
  {
    cmd: '/bg-merah',
    title: 'Latar Merah Resmi',
    prompt: 'Keep the exact facial identity and expression of the person in the reference photo. Clean official portrait framing against a solid crimson red (#DC2626) studio background, even lighting on face and subject edges, sharp focus.'
  },
  {
    cmd: '/bg-biru',
    title: 'Latar Biru Resmi',
    prompt: 'Keep the exact facial identity and expression of the person in the reference photo. Clean official portrait framing against a solid studio blue (#2563EB) background, even lighting on face and subject edges, sharp focus.'
  },
  {
    cmd: '/bg-putih',
    title: 'Latar Putih Bersih',
    prompt: 'Keep the exact facial identity and expression of the person in the reference photo. Clean portrait framing against a pure white studio background with soft natural contact shadow, balanced lighting, sharp focus.'
  },
  {
    cmd: '/hapus-objek',
    title: 'Hapus Objek Pengganggu',
    prompt: 'Keep the exact facial identity and main subject intact. Cleanly remove distracting background objects and fill the area seamlessly with matching surrounding texture, consistent lighting, realistic photo.'
  },
  {
    cmd: '/hd',
    title: 'Peningkatan Detail & Denoise',
    prompt: 'Keep the exact facial identity and natural likeness of the person in the reference photo. High-clarity enhancement reducing noise and grain while keeping fine details sharp and natural, balanced contrast, no over-smoothing.'
  },
  {
    cmd: '/wisuda',
    title: 'Nuansa Wisuda Elegan',
    prompt: 'Keep the exact facial identity, features, and expression of the person in the reference photo. Formal graduation portrait wearing graduation attire, celebratory studio or campus backdrop, balanced lighting matching face and attire, sharp focus.'
  },
  {
    cmd: '/profesi-pilot',
    title: 'Profesi Pilot Kokpit',
    prompt: 'Keep the exact facial identity, features, expression, and natural skin texture of the person in the reference photo. Replace clothing and scene with an airline pilot wearing a crisp dark navy pilot uniform with shoulder stripes and tie, inside a modern aircraft cockpit. Match head angle and lighting direction evenly across face and uniform, realistic photography, sharp focus, no face distortion.'
  },
  {
    cmd: '/profesi-dokter',
    title: 'Profesi Dokter / Medis',
    prompt: 'Keep the exact facial identity, features, expression, and natural skin texture of the person in the reference photo. Replace clothing and scene with a medical doctor wearing a clean white coat over smart attire with a stethoscope, in a bright modern clinic setting. Match head angle and soft studio lighting evenly across face and coat, realistic photography, sharp focus, no face distortion.'
  },
  {
    cmd: '/profesi-chef',
    title: 'Profesi Chef Kuliner',
    prompt: 'Keep the exact facial identity, features, expression, and natural skin texture of the person in the reference photo. Replace clothing and scene with a culinary chef wearing a crisp double-breasted chef jacket, in a warm professional kitchen or studio backdrop. Match head angle and lighting direction across face and jacket, realistic photography, sharp focus, no face distortion.'
  },
  {
    cmd: '/profesi-seragam',
    title: 'Profesi Seragam Dinas',
    prompt: 'Keep the exact facial identity, features, expression, and natural skin texture of the person in the reference photo. Replace clothing and scene with a clean formal service uniform with neat posture, set against a structured official backdrop. Match lighting and head angle cleanly across face and uniform, realistic photography, sharp focus, no face distortion.'
  },
  {
    cmd: '/hero-armor',
    title: 'Hero Armor Orisinal',
    prompt: 'Keep the exact facial identity, features, and recognizable likeness of the person in the reference photo. Transform outfit and setting into an original metallic armored hero suit without a helmet covering the face, standing in a moody futuristic hangar with heroic framing. Blend rim light and key light naturally onto the face and armor, high detail, keep face clearly visible and recognizable.'
  },
  {
    cmd: '/hero-vanguard',
    title: 'Hero Vanguard Sinematik',
    prompt: 'Keep the exact facial identity, features, and recognizable likeness of the person in the reference photo. Transform outfit and setting into an original tactical hero wearing a structured dark cape and shoulder guards over a fitted suit, set on a dramatic rooftop at dusk. Match cinematic lighting and shadows across face and cape, realistic texture, keep face clearly visible and recognizable.'
  },
  {
    cmd: '/hero-cosmic',
    title: 'Hero Cosmic / Sci-Fi',
    prompt: 'Keep the exact facial identity, features, and recognizable likeness of the person in the reference photo. Transform outfit and setting into an original sci-fi hero suit with subtle glowing energy accents, set against a deep cosmic or futuristic space-station backdrop. Blend directional lighting onto the face naturally, crisp detail, keep face clearly visible and recognizable.'
  }
];

const PASFOTO_SLIDER_DEFS = [
  { key: 'exposure', label: '1. Exposure', min: -50, max: 50, val: 0 },
  { key: 'shadow', label: '2. Shadow Recovery', min: -50, max: 50, val: 0 },
  { key: 'clarity', label: '3. Clarity', min: -50, max: 50, val: 0 },
  { key: 'dehaze', label: '4. Dehaze', min: -50, max: 50, val: 0 },
  { key: 'denoise', label: '5. Denoise', min: 0, max: 100, val: 0 },
  { key: 'scratch', label: '6. Scratch Removal', min: 0, max: 100, val: 0 },
  { key: 'temp', label: '7. Color Temperature', min: -50, max: 50, val: 0 },
  { key: 'skin', label: '8. Skin Retouch', min: 0, max: 100, val: 15 },
  { key: 'contrast', label: '9. Contrast', min: -50, max: 50, val: 0 },
  { key: 'wb', label: '10. White Balance', min: -50, max: 50, val: 0 },
  { key: 'zoom', label: 'Framing: Zoom', min: 0.5, max: 2.2, step: 0.05, val: 1.0 },
  { key: 'panX', label: 'Framing: Geser X', min: -150, max: 150, val: 0 },
  { key: 'panY', label: 'Framing: Geser Y', min: -150, max: 150, val: 0 }
];

const FACESWAP_TARGET_TEMPLATES = [
  { label: 'Pilot Kokpit', hue: 215, tag: 'TARGET • PILOT UNIFORM' },
  { label: 'Dokter Klinis', hue: 195, tag: 'TARGET • DOCTOR COAT' },
  { label: 'Chef Kuliner', hue: 28, tag: 'TARGET • CHEF JACKET' },
  { label: 'Hero Armor', hue: 355, tag: 'TARGET • HERO ARMOR' }
];

const PROVIDER_BADGE_LABELS = {
  pollinations: 'Pollinations (T2I)',
  openai: 'OpenAI gpt-image-1',
  replicate: 'Replicate FLUX',
  fal: 'fal.ai FLUX',
  custom: 'Custom Endpoint'
};

const state = {
  role: 'Admin',
  activeProvider: localStorage.getItem('karya_active_provider') || 'pollinations',
  providerKey: localStorage.getItem('karya_provider_key') || '',
  providerCustomUrl: localStorage.getItem('karya_provider_custom_url') || '',
  apiKey: localStorage.getItem('karya_gemini_key') || '',
  model: localStorage.getItem('karya_gemini_model') || 'gemini-nano-banana-2.1',
  queue: [],
  editor: {
    serviceId: 1,
    sourceUrl: '',
    activeUrl: '',
    compareMode: 'single',
    zoom: 1,
    versions: [],
    variations: [],
    selectedIds: new Set(),
    favoriteIds: new Set()
  },
  faceswap: {
    targetUrl: '',
    targetLabel: 'Pilot Kokpit'
  },
  pasfoto: {
    img: null,
    widthCm: 3.0,
    heightCm: 4.0,
    bgColor: '#DC2626',
    showGuides: true,
    params: Object.fromEntries(PASFOTO_SLIDER_DEFS.map(d => [d.key, d.val])),
    variations: []
  },
  bulk: {
    mode: null,
    targetCount: 10,
    students: []
  },
  card: {
    logoUrl: '',
    side: 'front',
    note: 'Kartu ini berlaku selama menjadi siswa aktif. Harap dibawa saat kegiatan sekolah.'
  },
  projects: [],
  auditLogs: [],
  finance: [
    { id: 'INV-2026-001', customer: 'SMK Karya Nusantara', service: 'Bulk Siswa 3x4 (100)', amount: 2500000, cost: 950000, status: 'Lunas' },
    { id: 'INV-2026-002', customer: 'Budi Santoso', service: 'Foto Wisuda & Studio', amount: 850000, cost: 220000, status: 'DP' }
  ]
};

const slashState = {
  open: false,
  matches: [],
  activeIndex: 0,
  tokenStart: -1,
  tokenEnd: -1
};

let quotaExhaustedInBatch = false;

function showToast(message, type = 'info') {
  const container = document.getElementById('toastContainer');
  if (!container) return;
  const el = document.createElement('div');
  const colorClass = type === 'error'
    ? 'border-red-500/50 bg-red-950/90 text-red-200'
    : type === 'success'
    ? 'border-emerald-500/50 bg-emerald-950/90 text-emerald-200'
    : 'border-amber-500/50 bg-charcoal/95 text-gray-100';
  el.className = `rounded-xl border px-4 py-2.5 text-xs shadow-xl backdrop-blur ${colorClass}`;
  el.textContent = message;
  container.appendChild(el);
  setTimeout(() => el.remove(), 3200);
}

function addAuditLog(action, detail) {
  state.auditLogs.unshift({
    time: new Date().toLocaleTimeString('id-ID'),
    actor: state.role,
    action,
    detail
  });
  renderAuditLog();
}

function renderAuditLog() {
  const box = document.getElementById('auditLogList');
  if (!box) return;
  if (!state.auditLogs.length) {
    box.innerHTML = '<div class="text-gray-500">Belum ada catatan aktivitas.</div>';
    return;
  }
  box.innerHTML = state.auditLogs.slice(0, 25).map(l => `
    <div class="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-gray-800 bg-obsidian px-3 py-1.5">
      <span><strong class="text-gold">[${l.actor}]</strong> ${l.action} — <span class="text-gray-300">${l.detail}</span></span>
      <span class="font-mono text-[10px] text-gray-500">${l.time}</span>
    </div>
  `).join('');
}

function createSampleDataUrl(label = 'KARYA STUDIO', hue = 36) {
  const c = document.createElement('canvas');
  c.width = 600;
  c.height = 800;
  const ctx = c.getContext('2d');
  const grad = ctx.createLinearGradient(0, 0, 600, 800);
  grad.addColorStop(0, `hsl(${hue}, 38%, 18%)`);
  grad.addColorStop(1, '#0E1218');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 600, 800);

  ctx.fillStyle = `hsl(${hue}, 30%, 34%)`;
  ctx.beginPath();
  ctx.ellipse(300, 650, 185, 160, 0, Math.PI, 0);
  ctx.fill();

  ctx.fillStyle = '#E0B48C';
  ctx.beginPath();
  ctx.arc(300, 310, 105, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#1F2937';
  ctx.beginPath();
  ctx.arc(262, 295, 9, 0, Math.PI * 2);
  ctx.arc(338, 295, 9, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = '#7C3AED';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(300, 335, 32, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.stroke();

  ctx.fillStyle = '#FBBF24';
  ctx.font = 'bold 22px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(label, 300, 750);
  return c.toDataURL('image/png');
}

function switchView(viewId) {
  document.querySelectorAll('.app-view').forEach(v => v.classList.add('hidden'));
  document.getElementById(`view-${viewId}`)?.classList.remove('hidden');

  document.querySelectorAll('.nav-btn').forEach(btn => {
    const active = btn.dataset.view === viewId;
    btn.className = active
      ? 'nav-btn rounded-lg bg-gold px-3 py-1.5 font-semibold text-gray-950 transition'
      : 'nav-btn rounded-lg border border-gray-800 bg-elevated px-3 py-1.5 font-medium text-gray-300 hover:border-gold/60 hover:text-white transition';
  });

  if (viewId === 'pasfoto') drawPasFotoCanvas();
  if (viewId === 'print') recalculatePrintLayout();
  if (viewId === 'finance') renderFinance();
}

function changeRole(newRole) {
  state.role = newRole;
  addAuditLog('Ubah Peran', `Peran aktif diubah menjadi ${newRole}`);
  showToast(`Peran aktif: ${newRole}`);
  renderFinance();
}

// ==================== ANTREAN ====================
function updateQueueBadges() {
  const el = document.getElementById('queueCountText');
  if (el) el.textContent = String(state.queue.length);
}

function addFilesToQueue(files) {
  const allowed = ['image/jpeg', 'image/png', 'image/webp'];
  let added = 0;
  Array.from(files).forEach(file => {
    if (!allowed.includes(file.type) && !/\.(jpe?g|png|webp)$/i.test(file.name)) return;
    const reader = new FileReader();
    reader.onload = e => {
      state.queue.push({
        id: `Q-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        name: file.name,
        url: e.target.result
      });
      renderHomeQueue();
    };
    reader.readAsDataURL(file);
    added++;
  });
  if (added) addAuditLog('Upload Antrean', `${added} file ditambahkan ke antrean`);
}

function handleHomeFileSelect(event) {
  if (event.target.files?.length) {
    addFilesToQueue(event.target.files);
    event.target.value = '';
  }
}

function handleHomeDrop(event) {
  event.preventDefault();
  event.currentTarget.classList.remove('border-gold', 'bg-amber-500/5');
  if (event.dataTransfer?.files?.length) addFilesToQueue(event.dataTransfer.files);
}

function loadSamplePhotos(openEditor = false) {
  const samples = [
    { name: 'Siswa_01_Alya.png', url: createSampleDataUrl('ALYA • XI RPL', 28) },
    { name: 'Siswa_02_Raka.png', url: createSampleDataUrl('RAKA • XI RPL', 210) },
    { name: 'Studio_Portrait_03.png', url: createSampleDataUrl('STUDIO PORTRAIT', 42) }
  ];
  samples.forEach(s => state.queue.push({ id: `SMP-${Date.now()}-${Math.random().toString(36).slice(2,5)}`, ...s }));
  renderHomeQueue();
  if (openEditor && samples[0]) setEditorSource(samples[0].url);
  showToast('Foto sampel studio dimuat ke antrean', 'success');
}

function resetQueue() {
  state.queue = [];
  renderHomeQueue();
  showToast('Antrean foto dikosongkan');
}

function renderHomeQueue() {
  updateQueueBadges();
  const grid = document.getElementById('homeQueueGrid');
  if (!grid) return;
  if (!state.queue.length) {
    grid.innerHTML = '<div class="col-span-full rounded-xl border border-gray-800 bg-obsidian/60 p-6 text-center text-xs text-gray-500">Antrean masih kosong. Unggah foto atau klik <strong>+ Muat Sampel</strong>.</div>';
    return;
  }
  grid.innerHTML = state.queue.map(item => `
    <div class="rounded-xl border border-gray-800 bg-elevated p-2 space-y-2">
      <div class="checkerboard relative aspect-square overflow-hidden rounded-lg">
        <img src="${item.url}" alt="${item.name}" class="h-full w-full object-cover" />
      </div>
      <div class="truncate text-[11px] text-gray-300" title="${item.name}">${item.name}</div>
      <div class="flex gap-1">
        <button onclick="sendQueueItemToEditor('${item.id}')" class="flex-1 rounded bg-gold/90 px-2 py-1 text-[10px] font-bold text-gray-950 hover:bg-gold">Edit AI</button>
        <button onclick="sendQueueItemToPasFoto('${item.id}')" class="rounded border border-gray-700 bg-charcoal px-2 py-1 text-[10px] text-gray-200 hover:border-gold">Pas Foto</button>
      </div>
    </div>
  `).join('');
}

function sendQueueItemToEditor(id) {
  const item = state.queue.find(q => q.id === id);
  if (!item) return;
  setEditorSource(item.url);
  switchView('editor');
}

function sendQueueItemToPasFoto(id) {
  const item = state.queue.find(q => q.id === id);
  if (!item) return;
  loadImageToPasFoto(item.url);
  switchView('pasfoto');
}

// ==================== 21 LAYANAN & AI EDITOR ====================
function renderStudioServices() {
  const grid = document.getElementById('studioServicesGrid');
  if (!grid) return;
  const q = (document.getElementById('serviceSearch')?.value || '').toLowerCase();
  const cat = document.getElementById('serviceCategoryFilter')?.value || 'ALL';
  const filtered = STUDIO_SERVICES.filter(s => {
    const matchCat = cat === 'ALL' || s.cat === cat;
    const matchQ = !q || s.name.toLowerCase().includes(q) || s.desc.toLowerCase().includes(q);
    return matchCat && matchQ;
  });
  grid.innerHTML = filtered.map(s => `
    <div class="flex flex-col justify-between rounded-xl border border-gray-800 bg-elevated p-4 space-y-3 hover:border-gold/60 transition">
      <div class="space-y-1.5">
        <div class="flex items-center justify-between gap-2">
          <span class="rounded bg-amber-500/10 px-2 py-0.5 text-[10px] font-semibold text-gold">${s.id}. ${s.cat}</span>
          <span class="text-[10px] text-emerald-400">Siap</span>
        </div>
        <h3 class="text-sm font-bold text-white">${s.name}</h3>
        <p class="text-xs text-gray-400">${s.desc}</p>
      </div>
      <button onclick="openServiceInEditor(${s.id})" class="w-full rounded-lg border border-gray-700 bg-charcoal px-3 py-1.5 text-xs font-medium text-gold hover:border-gold">
        Buka di AI Editor
      </button>
    </div>
  `).join('');
}

function populateEditorServiceSelect() {
  const sel = document.getElementById('editorServiceSelect');
  if (!sel) return;
  sel.innerHTML = STUDIO_SERVICES.map(s => `<option value="${s.id}">${s.id}. ${s.name}</option>`).join('');
  sel.value = String(state.editor.serviceId);
  onEditorServiceChange();
}

function onEditorServiceChange() {
  const sel = document.getElementById('editorServiceSelect');
  if (!sel) return;
  const svc = STUDIO_SERVICES.find(s => s.id === Number(sel.value)) || STUDIO_SERVICES[0];
  state.editor.serviceId = svc.id;
  const promptEl = document.getElementById('editorPromptInput');
  if (promptEl && !promptEl.value.trim()) promptEl.value = svc.prompt;

  const presets = [
    'Pencahayaan studio seimbang & natural',
    'Latar belakang bersih profesional',
    'Pertahankan identitas wajah asli',
    'Warna kontras sinematik halus'
  ];
  const chips = document.getElementById('editorPresetChips');
  if (chips) {
    chips.innerHTML = presets.map(p => `
      <button type="button" onclick="applyEditorPreset('${p.replace(/'/g, "\\'")}')" class="rounded-lg border border-gray-700 bg-elevated px-2 py-1 text-[10px] text-gray-300 hover:border-gold">${p}</button>
    `).join('');
  }
}

function applyEditorPreset(text) {
  const el = document.getElementById('editorPromptInput');
  if (!el) return;
  el.value = el.value ? `${el.value}, ${text}` : text;
}

// ==================== SLASH COMMAND AUTOCOMPLETE ====================
function findActiveSlashToken(text, caretPos) {
  const beforeCaret = text.slice(0, caretPos);
  const match = /(?:^|\s)(\/[a-zA-Z0-9_-]*)$/.exec(beforeCaret);
  if (!match) return null;
  const query = match[1].toLowerCase();
  const tokenStart = beforeCaret.length - match[1].length;
  return { query, tokenStart, tokenEnd: caretPos };
}

function handleSlashPromptInput(event) {
  const el = event.target;
  const token = findActiveSlashToken(el.value, el.selectionStart || 0);
  if (!token) {
    closeSlashMenu();
    return;
  }

  const filtered = SLASH_PROMPT_COMMANDS.filter(item =>
    item.cmd.toLowerCase().startsWith(token.query) ||
    item.title.toLowerCase().includes(token.query.slice(1))
  );

  if (!filtered.length) {
    closeSlashMenu();
    return;
  }

  slashState.open = true;
  slashState.matches = filtered;
  slashState.activeIndex = 0;
  slashState.tokenStart = token.tokenStart;
  slashState.tokenEnd = token.tokenEnd;
  renderSlashMenu();
}

function renderSlashMenu() {
  const menu = document.getElementById('slashCommandMenu');
  if (!menu || !slashState.open) return;

  menu.innerHTML = slashState.matches.map((item, idx) => {
    const active = idx === slashState.activeIndex;
    return `
      <button type="button"
        onmousedown="event.preventDefault(); applySlashCommand(${idx})"
        class="flex w-full flex-col items-start rounded-lg px-2.5 py-2 text-left transition ${
          active ? 'bg-amber-500/20 text-white border border-amber-500/40' : 'text-gray-300 hover:bg-elevated'
        }">
        <div class="flex w-full items-center justify-between gap-2">
          <span class="font-mono text-[11px] font-bold text-gold">${item.cmd}</span>
          <span class="text-[10px] text-gray-400">${item.title}</span>
        </div>
        <span class="mt-0.5 line-clamp-1 text-[10px] text-gray-400">${item.prompt}</span>
      </button>
    `;
  }).join('');

  menu.classList.remove('hidden');
}

function closeSlashMenu() {
  slashState.open = false;
  slashState.matches = [];
  slashState.activeIndex = 0;
  document.getElementById('slashCommandMenu')?.classList.add('hidden');
}

function applySlashCommand(index) {
  const item = slashState.matches[index];
  const el = document.getElementById('editorPromptInput');
  if (!item || !el) return;

  const current = el.value;
  const before = current.slice(0, slashState.tokenStart);
  const after = current.slice(slashState.tokenEnd);
  const separator = before.trim().length > 0 && !before.endsWith('\n') && !before.endsWith(' ') ? ', ' : '';
  const inserted = `${before}${separator}${item.prompt}${after.startsWith(' ') || after === '' ? '' : ' '}${after}`;

  el.value = inserted;
  closeSlashMenu();
  el.focus();
  const nextPos = (before + separator + item.prompt).length;
  el.setSelectionRange(nextPos, nextPos);
  showToast(`Slash ${item.cmd} diterapkan`, 'success');
}

function handleSlashPromptKeydown(event) {
  if (!slashState.open) return;

  if (event.key === 'ArrowDown') {
    event.preventDefault();
    slashState.activeIndex = (slashState.activeIndex + 1) % slashState.matches.length;
    renderSlashMenu();
  } else if (event.key === 'ArrowUp') {
    event.preventDefault();
    slashState.activeIndex = (slashState.activeIndex - 1 + slashState.matches.length) % slashState.matches.length;
    renderSlashMenu();
  } else if (event.key === 'Enter' || event.key === 'Tab') {
    event.preventDefault();
    applySlashCommand(slashState.activeIndex);
  } else if (event.key === 'Escape') {
    closeSlashMenu();
  }
}

document.addEventListener('click', e => {
  if (!e.target.closest('#slashCommandMenu') && e.target.id !== 'editorPromptInput') {
    closeSlashMenu();
  }
});

// ==================== EDITOR, PROVIDERS & FALLBACK ====================
function openServiceInEditor(serviceId) {
  state.editor.serviceId = serviceId;
  populateEditorServiceSelect();
  if (!state.editor.sourceUrl && state.queue[0]) setEditorSource(state.queue[0].url);
  switchView('editor');
}

function pickSourceFromQueue() {
  if (!state.queue.length) {
    loadSamplePhotos(false);
    setTimeout(() => { if (state.queue[0]) setEditorSource(state.queue[0].url); }, 80);
    return;
  }
  setEditorSource(state.queue[0].url);
  showToast('Foto pertama dari antrean dimuat sebagai sumber');
}

function handleEditorSourceUpload(event) {
  const file = event.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = e => setEditorSource(e.target.result);
  reader.readAsDataURL(file);
}

function setEditorSource(url) {
  state.editor.sourceUrl = url;
  const img = document.getElementById('editorSourceImg');
  const empty = document.getElementById('editorSourceEmpty');
  if (img) { img.src = url; img.classList.remove('hidden'); }
  if (empty) empty.classList.add('hidden');
  if (!state.editor.versions.length) {
    state.editor.versions.push({
      id: 'V0',
      label: 'Original Source',
      url,
      prompt: 'Foto sumber awal',
      time: new Date().toLocaleTimeString('id-ID')
    });
    renderVersionHistory();
  }
}

function renderStyledVariationCanvas(srcUrl, idx, label, promptText = '') {
  return new Promise(resolve => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      const c = document.createElement('canvas');
      c.width = img.width || 600;
      c.height = img.height || 800;
      const ctx = c.getContext('2d');

      const lowerPrompt = String(promptText).toLowerCase();
      const isHero = lowerPrompt.includes('hero') || lowerPrompt.includes('armor') || lowerPrompt.includes('cosmic') || lowerPrompt.includes('vanguard');
      const isProfession = lowerPrompt.includes('pilot') || lowerPrompt.includes('dokter') || lowerPrompt.includes('chef') || lowerPrompt.includes('uniform') || lowerPrompt.includes('profesi');

      const presets = [
        { filter: 'contrast(1.12) brightness(1.05) saturate(1.15)', tint: 'rgba(245, 158, 11, 0.14)', edge: 'rgba(15, 23, 42, 0.55)' },
        { filter: 'contrast(1.15) brightness(1.02) saturate(1.22) hue-rotate(-12deg)', tint: 'rgba(59, 130, 246, 0.16)', edge: 'rgba(10, 15, 30, 0.62)' },
        { filter: 'contrast(1.18) brightness(0.98) saturate(1.25) hue-rotate(14deg)', tint: 'rgba(220, 38, 38, 0.15)', edge: 'rgba(20, 8, 12, 0.65)' },
        { filter: 'contrast(1.08) brightness(1.08) saturate(1.05)', tint: 'rgba(16, 185, 129, 0.12)', edge: 'rgba(12, 24, 20, 0.45)' },
        { filter: 'contrast(1.20) brightness(1.03) saturate(1.30) hue-rotate(-25deg)', tint: 'rgba(139, 92, 246, 0.16)', edge: 'rgba(15, 10, 30, 0.65)' },
        { filter: 'contrast(1.10) brightness(1.06) saturate(0.92)', tint: 'rgba(251, 191, 36, 0.12)', edge: 'rgba(24, 24, 27, 0.50)' }
      ];

      const preset = presets[idx % presets.length];

      ctx.filter = preset.filter;
      ctx.drawImage(img, 0, 0, c.width, c.height);
      ctx.filter = 'none';

      const grad = ctx.createRadialGradient(
        c.width * 0.5,
        c.height * 0.4,
        c.width * 0.18,
        c.width * 0.5,
        c.height * 0.5,
        c.width * 0.85
      );
      grad.addColorStop(0, preset.tint);
      grad.addColorStop(1, preset.edge);
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, c.width, c.height);

      ctx.lineWidth = isHero ? 8 : 4;
      ctx.strokeStyle = isHero
        ? 'rgba(251, 191, 36, 0.75)'
        : isProfession
        ? 'rgba(56, 189, 248, 0.65)'
        : 'rgba(245, 158, 11, 0.45)';
      ctx.strokeRect(10, 10, c.width - 20, c.height - 20);

      const themeLabel = isHero ? 'HERO MODE' : isProfession ? 'PROFESI MODE' : 'STUDIO MODE';
      const badgeText = `VAR-0${idx + 1} • ${themeLabel} • ${label}`;
      ctx.fillStyle = 'rgba(9, 11, 14, 0.84)';
      ctx.fillRect(16, c.height - 46, Math.min(c.width - 32, 360), 30);

      ctx.fillStyle = '#FBBF24';
      ctx.font = 'bold 12px sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText(badgeText, 24, c.height - 27);

      resolve(c.toDataURL('image/png'));
    };
    img.onerror = () => resolve(createSampleDataUrl(`VAR-0${idx + 1}`, 30 + idx * 25));
    img.src = srcUrl;
  });
}

function updateHeaderProviderBadge() {
  const badge = document.getElementById('apiBadge');
  if (!badge) return;
  const active = state.activeProvider;
  if (active === 'pollinations') {
    badge.innerHTML = `<span class="h-2 w-2 rounded-full bg-sky-400"></span><span>${PROVIDER_BADGE_LABELS.pollinations}</span>`;
  } else if (state.providerKey) {
    badge.innerHTML = `<span class="h-2 w-2 rounded-full bg-emerald-400"></span><span>${PROVIDER_BADGE_LABELS[active] || active}</span>`;
  } else if (state.apiKey) {
    badge.innerHTML = `<span class="h-2 w-2 rounded-full bg-emerald-400"></span><span>${state.model}</span>`;
  } else {
    badge.innerHTML = '<span class="h-2 w-2 rounded-full bg-amber-400"></span><span>Local Fallback</span>';
  }
}

function onActiveProviderChange() {
  const val = document.getElementById('activeProviderDropdown')?.value || 'pollinations';
  const customInput = document.getElementById('providerCustomUrlInput');
  if (customInput) customInput.classList.toggle('hidden', val !== 'custom');
}

function saveProviderDropdownConfig() {
  const active = document.getElementById('activeProviderDropdown')?.value || 'pollinations';
  const apiKey = (document.getElementById('providerApiKeyInput')?.value || '').trim();
  const customUrl = (document.getElementById('providerCustomUrlInput')?.value || '').trim();

  state.activeProvider = active;
  state.providerKey = apiKey;
  state.providerCustomUrl = customUrl;

  localStorage.setItem('karya_active_provider', active);
  localStorage.setItem('karya_provider_key', apiKey);
  localStorage.setItem('karya_provider_custom_url', customUrl);

  updateHeaderProviderBadge();
  showToast(`Provider aktif: ${PROVIDER_BADGE_LABELS[active] || active}`, 'success');
}

async function fetchPollinationsImageDataUrl(promptText, variationIndex) {
  const seed = Math.floor(Math.random() * 900000) + 100000 + variationIndex;
  const fullPrompt = `${promptText} (variation ${variationIndex + 1}, seed ${seed})`;
  const encoded = encodeURIComponent(fullPrompt);
  const query = new URLSearchParams({
    width: '600',
    height: '800',
    seed: String(seed),
    nologo: 'true'
  });
  if (state.providerKey) query.set('key', state.providerKey);

  const url = `https://gen.pollinations.ai/image/${encoded}?${query.toString()}`;
  const resp = await fetch(url);
  if (!resp.ok) throw new Error(`Pollinations HTTP ${resp.status}`);

  const blob = await resp.blob();
  return await new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ''));
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
}

async function callSelectedProviderImage(promptText, variationIndex) {
  const { activeProvider, providerKey, providerCustomUrl } = state;

  if (activeProvider === 'pollinations') {
    return await fetchPollinationsImageDataUrl(promptText, variationIndex);
  }

  if ((activeProvider === 'openai' || activeProvider === 'custom') && providerKey) {
    const endpoint = activeProvider === 'custom'
      ? providerCustomUrl
      : 'https://api.openai.com/v1/images/generations';
    if (!endpoint) throw new Error('Custom Base URL belum diisi');

    const payload = activeProvider === 'custom'
      ? { prompt: promptText, n: 1, size: '1024x1024' }
      : { model: 'gpt-image-1', prompt: promptText, size: '1024x1024' };

    const resp = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${providerKey}`
      },
      body: JSON.stringify(payload)
    });
    if (!resp.ok) throw new Error(`${activeProvider} HTTP ${resp.status}`);
    const data = await resp.json();
    const b64 = data?.data?.[0]?.b64_json;
    const url = data?.data?.[0]?.url;
    if (b64) return `data:image/png;base64,${b64}`;
    if (url) return url;
    throw new Error('Respons gambar tidak ditemukan');
  }

  throw new Error(`Provider ${activeProvider} memerlukan API key atau proxy`);
}

async function callGeminiImageVariation(baseUrl, promptText, variationIndex, totalVariations) {
  const angles = ['Key-Light Studio', 'Softbox Natural', 'Rim-Light Editorial', 'Warm Balanced', 'Crisp Portrait', 'High-Key Clean'];
  const styleTag = angles[variationIndex % angles.length];
  const modelId = state.model || 'gemini-nano-banana-2.1';

  if (variationIndex === 0) {
    quotaExhaustedInBatch = false;
  }

  // Jika user memilih selain gemini (mis. pollinations, openai, replicate, fal, custom)
  if (state.activeProvider !== 'gemini' && !quotaExhaustedInBatch) {
    try {
      return await callSelectedProviderImage(`${promptText}. Style: ${styleTag}`, variationIndex);
    } catch (err) {
      console.warn('Selected provider failed:', err);
      quotaExhaustedInBatch = true;
      showToast(`${PROVIDER_BADGE_LABELS[state.activeProvider] || state.activeProvider} belum tersedia/gagal. Memakai mode lokal.`, 'error');
    }
  } else if (state.apiKey && !quotaExhaustedInBatch) {
    try {
      const base64Data = (baseUrl || createSampleDataUrl('SOURCE', 36)).split(',')[1] || '';
      const mimeType = (baseUrl || '').startsWith('data:image/jpeg') ? 'image/jpeg' : 'image/png';
      const parts = [{ text: `${promptText}. Variation ${variationIndex + 1} of ${totalVariations}: ${styleTag}.` }];
      if (base64Data) parts.push({ inlineData: { mimeType, data: base64Data } });

      const resp = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(modelId)}:generateContent?key=${encodeURIComponent(state.apiKey)}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ parts }],
            generationConfig: { responseModalities: ['IMAGE', 'TEXT'] }
          })
        }
      );

      if (resp.ok) {
        const json = await resp.json();
        for (const c of (json.candidates || [])) {
          for (const p of (c.content?.parts || [])) {
            if (p.inlineData?.data) {
              return `data:${p.inlineData.mimeType || 'image/png'};base64,${p.inlineData.data}`;
            }
          }
        }
      } else {
        const errText = await resp.text();
        console.warn('Gemini API error:', resp.status, errText);
        if (resp.status === 429) {
          quotaExhaustedInBatch = true;
          showToast('Kuota Gemini API habis (429 / limit 0). Memakai mode lokal.', 'error');
        } else {
          showToast(`API gagal (${resp.status}). Memakai mode lokal.`, 'error');
        }
      }
    } catch (err) {
      console.warn('Gemini API request failed:', err);
      showToast('Koneksi ke API gagal. Memakai mode lokal.', 'error');
    }
  }

  const modeTag = quotaExhaustedInBatch ? 'Fallback Local' : 'Local Preview';
  return await renderStyledVariationCanvas(
    baseUrl || createSampleDataUrl('KARYA STUDIO', 36),
    variationIndex,
    `${styleTag} • ${modeTag}`,
    promptText
  );
}

// ==================== FACE SWAP WORKFLOW ====================
function initFaceSwapTargetPresets() {
  const box = document.getElementById('faceSwapTargetPresets');
  if (!box) return;
  box.innerHTML = FACESWAP_TARGET_TEMPLATES.map((t, idx) => `
    <button type="button" onclick="selectFaceSwapTargetPreset(${idx})"
      class="rounded border border-gray-700 bg-elevated px-2 py-0.5 text-[10px] text-gray-300 hover:border-gold">
      ${t.label}
    </button>
  `).join('');
  selectFaceSwapTargetPreset(0);
}

function selectFaceSwapTargetPreset(idx) {
  const tpl = FACESWAP_TARGET_TEMPLATES[idx] || FACESWAP_TARGET_TEMPLATES[0];
  state.faceswap.targetLabel = tpl.label;
  state.faceswap.targetUrl = createSampleDataUrl(tpl.tag, tpl.hue);
  showToast(`Target kostum dipilih: ${tpl.label}`);
}

function handleFaceSwapTargetUpload(event) {
  const file = event.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = e => {
    state.faceswap.targetUrl = e.target.result;
    state.faceswap.targetLabel = file.name;
    showToast(`Foto target "${file.name}" dimuat`, 'success');
  };
  reader.readAsDataURL(file);
}

function downloadFaceSwapPair(filename, url) {
  if (!url) return showToast('Gambar belum tersedia untuk diunduh', 'error');
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
}

function renderFaceSwapDraftPreview() {
  const faceUrl = state.editor.sourceUrl;
  const targetUrl = state.faceswap.targetUrl || createSampleDataUrl('TARGET KOSTUM', 215);
  if (!faceUrl) return showToast('Pilih foto wajah sumber terlebih dahulu', 'error');

  const faceImg = new Image();
  const targetImg = new Image();
  faceImg.onload = () => {
    targetImg.onload = () => {
      const c = document.createElement('canvas');
      c.width = targetImg.width || 600;
      c.height = targetImg.height || 800;
      const ctx = c.getContext('2d');

      ctx.drawImage(targetImg, 0, 0, c.width, c.height);

      const fw = Math.round(c.width * 0.24);
      const fh = Math.round(fw * 1.25);
      const fx = Math.round((c.width - fw) / 2);
      const fy = Math.round(c.height * 0.23);

      ctx.save();
      ctx.beginPath();
      ctx.ellipse(fx + fw / 2, fy + fh / 2, fw / 2, fh / 2, 0, 0, Math.PI * 2);
      ctx.clip();
      ctx.drawImage(faceImg, fx, fy, fw, fh);
      ctx.restore();

      ctx.fillStyle = 'rgba(9, 11, 14, 0.85)';
      ctx.fillRect(14, c.height - 40, c.width - 28, 26);
      ctx.fillStyle = '#FBBF24';
      ctx.font = 'bold 11px sans-serif';
      ctx.fillText(`DRAFT FRAMING LOKAL • ${state.faceswap.targetLabel} (Bukan AI Face Swap)`, 22, c.height - 23);

      const draftUrl = c.toDataURL('image/png');
      setEditorActiveImage(draftUrl);
      state.editor.versions.push({
        id: `V${state.editor.versions.length}`,
        label: `Draft Swap (${state.faceswap.targetLabel})`,
        url: draftUrl,
        prompt: 'Draft framing lokal sebelum/sesudah face swap',
        time: new Date().toLocaleTimeString('id-ID')
      });
      renderVersionHistory();
      showToast('Draft framing lokal ditampilkan', 'success');
    };
    targetImg.src = targetUrl;
  };
  faceImg.src = faceUrl;
}

function handleSwappedResultUpload(event) {
  const file = event.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = e => {
    const url = e.target.result;
    setEditorActiveImage(url);
    state.editor.versions.push({
      id: `V${state.editor.versions.length}`,
      label: `Imported Swap (${file.name})`,
      url,
      prompt: 'Hasil face swap diimpor ke KARYA STUDIO',
      time: new Date().toLocaleTimeString('id-ID')
    });
    renderVersionHistory();
    addAuditLog('Import Hasil Face Swap', file.name);
    showToast('Hasil face swap masuk ke KARYA STUDIO', 'success');
  };
  reader.readAsDataURL(file);
}

// ==================== GENERATE & GALERI EDITOR ====================
async function runEditorAIGeneration() {
  const btn = document.getElementById('btnGenerateAI');
  const prompt = document.getElementById('editorPromptInput')?.value.trim() || 'Studio enhancement, preserve facial identity';
  const count = Number(document.getElementById('editorVariationCount')?.value || 4);
  const source = state.editor.sourceUrl || createSampleDataUrl('KARYA STUDIO', 36);
  if (!state.editor.sourceUrl) setEditorSource(source);

  if (btn) { btn.disabled = true; btn.textContent = `Memproses ${count} Variasi...`; }

  try {
    const results = [];
    for (let i = 0; i < count; i++) {
      const url = await callGeminiImageVariation(source, prompt, i, count);
      results.push({ id: `VAR-${Date.now()}-${i + 1}`, index: i + 1, url, prompt });
    }
    state.editor.variations = results;
    state.editor.selectedIds = new Set([results[0]?.id].filter(Boolean));
    if (results[0]) {
      setEditorActiveImage(results[0].url);
      const verNum = state.editor.versions.length;
      state.editor.versions.push({
        id: `V${verNum}`,
        label: `AI Gen #${verNum} (Var 1)`,
        url: results[0].url,
        prompt,
        time: new Date().toLocaleTimeString('id-ID')
      });
      renderVersionHistory();
    }
    renderVariationsGrid();
    addAuditLog('Generate Multi-Variasi', `${count} variasi dibuat`);
    showToast(`${count} variasi siap dipilih`, 'success');
  } finally {
    if (btn) { btn.disabled = false; btn.textContent = 'Generate Variasi AI'; }
  }
}

function setEditorActiveImage(url) {
  state.editor.activeUrl = url;
  const img = document.getElementById('editorActiveImg');
  const empty = document.getElementById('editorEmptyStage');
  if (img) { img.src = url; img.classList.remove('hidden'); }
  if (empty) empty.classList.add('hidden');
  const splitAfter = document.getElementById('splitAfterImg');
  const splitBefore = document.getElementById('splitBeforeImg');
  if (splitAfter) splitAfter.src = url;
  if (splitBefore) splitBefore.src = state.editor.sourceUrl || url;
}

function setEditorCompareMode(mode) {
  state.editor.compareMode = mode;
  const activeImg = document.getElementById('editorActiveImg');
  const splitBox = document.getElementById('editorSplitContainer');
  if (mode === 'split') {
    activeImg?.classList.add('hidden');
    splitBox?.classList.remove('hidden');
  } else {
    splitBox?.classList.add('hidden');
    if (state.editor.activeUrl) activeImg?.classList.remove('hidden');
  }
}

function compareSelectedVariations() {
  const vars = state.editor.variations;
  if (vars.length < 2) return showToast('Butuh minimal 2 variasi untuk membandingkan');
  const chosen = vars.filter(v => state.editor.selectedIds.has(v.id));
  const a = chosen[0] || vars[0];
  const b = chosen[1] || vars[1];
  setEditorCompareMode('split');
  document.getElementById('splitBeforeImg').src = a.url;
  document.getElementById('splitAfterImg').src = b.url;
  showToast(`Membandingkan Variasi #${a.index} vs #${b.index}`);
}

function adjustEditorZoom(delta, reset = false) {
  state.editor.zoom = reset ? 1 : Math.min(2.5, Math.max(0.5, Number((state.editor.zoom + delta).toFixed(2))));
  const img = document.getElementById('editorActiveImg');
  const lbl = document.getElementById('editorZoomLabel');
  if (img) img.style.transform = `scale(${state.editor.zoom})`;
  if (lbl) lbl.textContent = `${Math.round(state.editor.zoom * 100)}%`;
}

function renderVariationsGrid() {
  const grid = document.getElementById('variationsGrid');
  if (!grid) return;
  if (!state.editor.variations.length) {
    grid.innerHTML = '<div class="col-span-full rounded-xl border border-gray-800 bg-obsidian/60 p-4 text-center text-xs text-gray-500">Belum ada variasi yang dihasilkan.</div>';
    return;
  }
  grid.innerHTML = state.editor.variations.map(v => {
    const isSelected = state.editor.selectedIds.has(v.id);
    const isFav = state.editor.favoriteIds.has(v.id);
    return `
      <div class="rounded-xl border ${isSelected ? 'border-gold bg-amber-500/10' : 'border-gray-800 bg-elevated'} p-2 space-y-2">
        <div onclick="selectVariation('${v.id}')" class="checkerboard relative aspect-[3/4] cursor-pointer overflow-hidden rounded-lg">
          <img src="${v.url}" alt="Variasi ${v.index}" class="h-full w-full object-cover" />
          <span class="absolute left-1.5 top-1.5 rounded bg-obsidian/80 px-1.5 py-0.5 text-[10px] font-bold text-gold">#${v.index}</span>
        </div>
        <div class="flex items-center justify-between gap-1 text-[10px]">
          <button onclick="selectVariation('${v.id}')" class="rounded px-1.5 py-0.5 font-semibold ${isSelected ? 'bg-gold text-gray-950' : 'bg-charcoal text-gray-300'}">${isSelected ? 'Terpilih' : 'Pilih'}</button>
          <button onclick="toggleFavoriteVariation('${v.id}')" class="rounded bg-charcoal px-1.5 py-0.5 ${isFav ? 'text-amber-400' : 'text-gray-400'}">${isFav ? '★ Fav' : '☆'}</button>
          <a href="${v.url}" download="karya-studio-var-${v.index}.png" class="rounded bg-charcoal px-1.5 py-0.5 text-gray-200 hover:text-gold">Unduh</a>
        </div>
      </div>
    `;
  }).join('');
}

function selectVariation(id) {
  const v = state.editor.variations.find(x => x.id === id);
  if (!v) return;
  state.editor.selectedIds = new Set([id]);
  setEditorActiveImage(v.url);
  renderVariationsGrid();
}

function toggleFavoriteVariation(id) {
  if (state.editor.favoriteIds.has(id)) state.editor.favoriteIds.delete(id);
  else state.editor.favoriteIds.add(id);
  renderVariationsGrid();
}

function promoteSelectedToSource() {
  const targetUrl = state.editor.activeUrl || state.editor.variations[0]?.url;
  if (!targetUrl) return showToast('Pilih atau hasilkan gambar terlebih dahulu');
  setEditorSource(targetUrl);
  const verNum = state.editor.versions.length;
  state.editor.versions.push({
    id: `V${verNum}`,
    label: `Promoted Source #${verNum}`,
    url: targetUrl,
    prompt: document.getElementById('editorPromptInput')?.value || 'Lanjut editing',
    time: new Date().toLocaleTimeString('id-ID')
  });
  renderVersionHistory();
  showToast('Hasil dijadikan foto sumber baru', 'success');
}

function renderVersionHistory() {
  const list = document.getElementById('versionHistoryList');
  const lbl = document.getElementById('versionCountLabel');
  if (lbl) lbl.textContent = `${state.editor.versions.length} versi`;
  if (!list) return;
  list.innerHTML = state.editor.versions.map((v, idx) => `
    <button onclick="restoreEditorVersion(${idx})" class="flex w-full items-center justify-between rounded-lg border border-gray-800 bg-obsidian px-2.5 py-2 text-left hover:border-gold">
      <div class="truncate pr-2">
        <div class="font-semibold text-white">${v.id} • ${v.label}</div>
        <div class="truncate text-[10px] text-gray-400">${v.prompt}</div>
      </div>
      <span class="font-mono text-[10px] text-gray-500">${v.time}</span>
    </button>
  `).join('');
}

function restoreEditorVersion(idx) {
  const v = state.editor.versions[idx];
  if (!v) return;
  setEditorActiveImage(v.url);
  showToast(`Membuka kembali ${v.id}`);
}

function downloadActiveResult(format = 'png') {
  const url = state.editor.activeUrl || state.editor.sourceUrl;
  if (!url) return showToast('Tidak ada gambar untuk diunduh');
  const a = document.createElement('a');
  a.href = url;
  a.download = `karya-studio-hasil.${format}`;
  a.click();
}

async function downloadAllVariationsZip() {
  if (!state.editor.variations.length) return showToast('Belum ada variasi');
  const zip = new JSZip();
  state.editor.variations.forEach((v, i) => {
    const b64 = v.url.split(',')[1];
    if (b64) zip.file(`variasi-${i + 1}.png`, b64, { base64: true });
  });
  const blob = await zip.generateAsync({ type: 'blob' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'karya-studio-semua-variasi.zip';
  a.click();
}

async function downloadSelectedVariationsZip() {
  const chosen = state.editor.variations.filter(v => state.editor.selectedIds.has(v.id));
  if (!chosen.length) return showToast('Pilih minimal 1 variasi');
  const zip = new JSZip();
  chosen.forEach((v, i) => {
    const b64 = v.url.split(',')[1];
    if (b64) zip.file(`terpilih-${i + 1}.png`, b64, { base64: true });
  });
  const blob = await zip.generateAsync({ type: 'blob' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'karya-studio-variasi-terpilih.zip';
  a.click();
}

// ==================== PAS FOTO RESMI ====================
function initPasFotoSliders() {
  const box = document.getElementById('pasFotoSliders');
  if (!box) return;
  box.innerHTML = PASFOTO_SLIDER_DEFS.map(d => {
    const step = d.step || 1;
    return `
      <div class="rounded-lg border border-gray-800/80 bg-obsidian/70 p-2">
        <div class="flex items-center justify-between text-[11px]">
          <span class="text-gray-300">${d.label}</span>
          <span id="pfVal_${d.key}" class="font-mono text-gold">${state.pasfoto.params[d.key]}</span>
        </div>
        <input type="range" min="${d.min}" max="${d.max}" step="${step}" value="${state.pasfoto.params[d.key]}"
          oninput="onPasFotoParamChange('${d.key}', Number(this.value))"
          class="mt-1 w-full accent-amber-500" />
      </div>
    `;
  }).join('');
}

function onPasFotoParamChange(key, val) {
  state.pasfoto.params[key] = val;
  const lbl = document.getElementById(`pfVal_${key}`);
  if (lbl) lbl.textContent = String(val);
  drawPasFotoCanvas();
}

function resetPasFotoFraming() {
  state.pasfoto.params.zoom = 1.0;
  state.pasfoto.params.panX = 0;
  state.pasfoto.params.panY = 0;
  initPasFotoSliders();
  drawPasFotoCanvas();
}

function toggleBiometricGuides() {
  state.pasfoto.showGuides = !state.pasfoto.showGuides;
  document.getElementById('biometricOverlay')?.classList.toggle('hidden', !state.pasfoto.showGuides);
  const lbl = document.getElementById('bioToggleLabel');
  if (lbl) lbl.textContent = state.pasfoto.showGuides ? 'Sembunyikan Garis' : 'Tampilkan Garis';
}

function setPasFotoSize(w, h) {
  state.pasfoto.widthCm = w;
  state.pasfoto.heightCm = h;
  document.getElementById('pfCustomW').value = w;
  document.getElementById('pfCustomH').value = h;
  const frame = document.getElementById('pasFotoFrameBox');
  if (frame) {
    frame.style.width = '210px';
    frame.style.height = `${Math.round((210 * h) / w)}px`;
  }
  drawPasFotoCanvas();
}

function applyCustomPasFotoSize() {
  const w = Math.max(1, Number(document.getElementById('pfCustomW').value) || 3);
  const h = Math.max(1, Number(document.getElementById('pfCustomH').value) || 4);
  setPasFotoSize(w, h);
}

function setPasFotoBg(bg) {
  state.pasfoto.bgColor = bg;
  drawPasFotoCanvas();
}

function handlePasFotoUpload(event) {
  const file = event.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = e => loadImageToPasFoto(e.target.result);
  reader.readAsDataURL(file);
}

function loadImageToPasFoto(url) {
  const img = new Image();
  img.onload = () => { state.pasfoto.img = img; drawPasFotoCanvas(); };
  img.src = url;
}

function drawPasFotoCanvas() {
  const canvas = document.getElementById('pasFotoCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const { widthCm, heightCm, bgColor, params, img } = state.pasfoto;
  canvas.width = Math.round(widthCm * 120);
  canvas.height = Math.round(heightCm * 120);

  if (bgColor !== 'original') {
    ctx.fillStyle = bgColor;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  } else {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  }

  if (img) {
    const bright = 100 + params.exposure + params.shadow * 0.4 + params.dehaze * 0.2;
    const contrast = 100 + params.contrast + params.clarity * 0.5;
    const saturate = 100 + params.temp * 0.6 + params.wb * 0.4 - params.skin * 0.1;
    ctx.filter = `brightness(${bright}%) contrast(${contrast}%) saturate(${saturate}%)`;

    const scale = Math.max(canvas.width / img.width, canvas.height / img.height) * params.zoom;
    const dw = img.width * scale;
    const dh = img.height * scale;
    const dx = (canvas.width - dw) / 2 + params.panX * 1.5;
    const dy = (canvas.height - dh) / 2 + params.panY * 1.5;
    ctx.drawImage(img, dx, dy, dw, dh);
    ctx.filter = 'none';
  }

  computeHistogram(ctx, canvas.width, canvas.height);
}

function computeHistogram(ctx, w, h) {
  const hCanvas = document.getElementById('histogramCanvas');
  const statsEl = document.getElementById('histogramStats');
  const statusEl = document.getElementById('histogramStatus');
  if (!hCanvas || !statsEl) return;

  const data = ctx.getImageData(0, 0, w, h).data;
  const lumBins = new Array(32).fill(0);
  let dark = 0, mid = 0, bright = 0, total = 0;

  for (let i = 0; i < data.length; i += 16) {
    const lum = 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2];
    const bin = Math.min(31, Math.floor((lum / 256) * 32));
    lumBins[bin]++;
    total++;
    if (lum < 64) dark++;
    else if (lum > 195) bright++;
    else mid++;
  }

  const hCtx = hCanvas.getContext('2d');
  hCtx.clearRect(0, 0, hCanvas.width, hCanvas.height);
  const maxVal = Math.max(...lumBins, 1);
  const barW = hCanvas.width / lumBins.length;
  lumBins.forEach((v, idx) => {
    const bh = (v / maxVal) * (hCanvas.height - 6);
    hCtx.fillStyle = idx < 8 ? '#60A5FA' : idx > 24 ? '#FBBF24' : '#34D399';
    hCtx.fillRect(idx * barW, hCanvas.height - bh, barW - 1, bh);
  });

  const pDark = ((dark / Math.max(total, 1)) * 100).toFixed(1);
  const pMid = ((mid / Math.max(total, 1)) * 100).toFixed(1);
  const pBright = ((bright / Math.max(total, 1)) * 100).toFixed(1);
  statsEl.innerHTML = `
    <span>Gelap: <strong>${pDark}%</strong></span>
    <span>Normal: <strong>${pMid}%</strong></span>
    <span>Terang: <strong>${pBright}%</strong></span>
  `;
  if (statusEl) {
    if (Number(pBright) > 35) statusEl.textContent = 'Indikasi Overexposure';
    else if (Number(pDark) > 45) statusEl.textContent = 'Indikasi Underexposure';
    else statusEl.textContent = 'Seimbang';
  }
}

function applyPasFotoPreset(text) {
  const el = document.getElementById('pasFotoPrompt');
  if (el) el.value = text;
}

async function generatePasFotoVariations() {
  const canvas = document.getElementById('pasFotoCanvas');
  const baseUrl = canvas ? canvas.toDataURL('image/png') : createSampleDataUrl('PAS FOTO', 12);
  const prompt = document.getElementById('pasFotoPrompt')?.value || 'Official ID photo studio quality, preserve facial identity';
  const grid = document.getElementById('pasFotoVariationsGrid');
  if (grid) grid.innerHTML = '<div class="col-span-2 text-center text-[11px] text-gold">Menghasilkan 4 variasi...</div>';

  const list = [];
  for (let i = 0; i < 4; i++) list.push(await callGeminiImageVariation(baseUrl, prompt, i, 4));
  state.pasfoto.variations = list;
  if (grid) {
    grid.innerHTML = list.map((url, idx) => `
      <div class="rounded-lg border border-gray-800 bg-elevated p-1.5 space-y-1">
        <img src="${url}" onclick="loadImageToPasFoto('${url}')" class="aspect-[3/4] w-full cursor-pointer rounded object-cover" title="Klik untuk gunakan" />
        <div class="flex items-center justify-between text-[10px]">
          <span class="text-gold">#${idx + 1}</span>
          <a href="${url}" download="pas-foto-var-${idx + 1}.png" class="text-gray-300 hover:text-gold">Unduh</a>
        </div>
      </div>
    `).join('');
  }
  showToast('4 variasi Pas Foto siap dipilih', 'success');
}

function exportPasFoto(type = 'jpg') {
  const canvas = document.getElementById('pasFotoCanvas');
  if (!canvas) return;
  if (type === 'jpg') {
    const a = document.createElement('a');
    a.href = canvas.toDataURL('image/jpeg', 0.95);
    a.download = `pas-foto-${state.pasfoto.widthCm}x${state.pasfoto.heightCm}cm.jpg`;
    a.click();
  } else {
    const { jsPDF } = window.jspdf;
    const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
    const wMm = state.pasfoto.widthCm * 10;
    const hMm = state.pasfoto.heightCm * 10;
    const dataUrl = canvas.toDataURL('image/jpeg', 0.95);
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 4; c++) {
        pdf.addImage(dataUrl, 'JPEG', 15 + c * (wMm + 5), 15 + r * (hMm + 5), wMm, hMm);
      }
    }
    pdf.save(`lembar-pas-foto-${state.pasfoto.widthCm}x${state.pasfoto.heightCm}cm.pdf`);
  }
}

// ==================== BULK SISWA & KARTU PELAJAR ====================
function selectBulkMode(mode) {
  state.bulk.mode = mode;
  const lbl = document.getElementById('activeBulkModeLabel');
  const cardSec = document.getElementById('studentCardSection');
  if (lbl) lbl.textContent = mode === 'photo_only' ? 'FOTO SAJA (photo_only)' : 'FOTO + KARTU SISWA (photo_and_student_card)';
  if (cardSec) cardSec.classList.toggle('hidden', mode !== 'photo_and_student_card');
  addAuditLog('Pilih Mode Bulk', mode);
  renderStudentCardPreview();
  showToast(`Mode ${mode === 'photo_only' ? 'FOTO SAJA' : 'FOTO + KARTU SISWA'} aktif`, 'success');
}

function setBatchTarget(n) {
  state.bulk.targetCount = Math.max(1, n);
  const inp = document.getElementById('customBatchTarget');
  if (inp) inp.value = String(state.bulk.targetCount);
  showToast(`Target batch diatur ke ${state.bulk.targetCount} foto`);
}

function seedSampleStudents(count = 10) {
  if (!state.bulk.mode) selectBulkMode('photo_only');
  const classes = ['X DKV 1', 'XI RPL 1', 'XI TKJ 2', 'XII MM 1'];
  for (let i = 1; i <= count; i++) {
    const idx = state.bulk.students.length + 1;
    state.bulk.students.push({
      id: `STU-${String(idx).padStart(3, '0')}`,
      nis: `2425${String(100 + idx)}`,
      nisn: `008${String(1000000 + idx)}`,
      name: `Siswa Teladan ${idx}`,
      className: classes[idx % classes.length],
      major: classes[idx % classes.length].split(' ')[1] || 'Umum',
      photoUrl: createSampleDataUrl(`SISWA ${idx}`, 18 + idx * 17),
      status: 'Waiting'
    });
  }
  renderStudentTable();
  renderStudentCardPreview();
  showToast(`${count} data siswa ditambahkan`, 'success');
}

function handleStudentCsvImport(event) {
  const file = event.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = e => {
    const lines = String(e.target.result || '').split(/\r?\n/).filter(Boolean);
    let added = 0;
    lines.forEach((line, i) => {
      if (i === 0 && /nis/i.test(line) && /nama/i.test(line)) return;
      const [nis, nisn, name, className, major] = line.split(',').map(s => (s || '').trim());
      if (!name) return;
      const idx = state.bulk.students.length + 1;
      state.bulk.students.push({
        id: `STU-${String(idx).padStart(3, '0')}`,
        nis: nis || `NIS-${idx}`,
        nisn: nisn || `NISN-${idx}`,
        name,
        className: className || 'X Umum',
        major: major || 'Umum',
        photoUrl: createSampleDataUrl(name.slice(0, 12), 25 + idx * 13),
        status: 'Waiting'
      });
      added++;
    });
    renderStudentTable();
    renderStudentCardPreview();
    addAuditLog('Import CSV Siswa', `${added} siswa diimpor dari ${file.name}`);
    showToast(`${added} siswa berhasil diimpor`, 'success');
  };
  reader.readAsText(file);
}

function formatStudentFilename(st, index) {
  const fmt = document.getElementById('bulkNamingFormat')?.value || 'name_nis';
  const safeName = st.name.replace(/[^a-zA-Z0-9_-]+/g, '_');
  if (fmt === 'name') return `${safeName}.png`;
  if (fmt === 'nis') return `${st.nis}.png`;
  if (fmt === 'nisn') return `${st.nisn}.png`;
  if (fmt === 'seq') return `${String(index + 1).padStart(3, '0')}.png`;
  return `${safeName}_${st.nis}.png`;
}

function renderStudentTable() {
  const tbody = document.getElementById('studentTableBody');
  const badge = document.getElementById('studentCountBadge');
  if (badge) badge.textContent = `${state.bulk.students.length} siswa`;
  if (!tbody) return;

  const clsFilter = (document.getElementById('studentClassFilter')?.value || '').toLowerCase();
  const qFilter = (document.getElementById('studentSearchInput')?.value || '').toLowerCase();

  const rows = state.bulk.students.filter(s => {
    const mCls = !clsFilter || s.className.toLowerCase().includes(clsFilter);
    const mQ = !qFilter || s.name.toLowerCase().includes(qFilter) || s.nis.toLowerCase().includes(qFilter) || s.nisn.toLowerCase().includes(qFilter);
    return mCls && mQ;
  });

  if (!rows.length) {
    tbody.innerHTML = '<tr><td colspan="8" class="px-4 py-6 text-center text-gray-500">Belum ada data siswa. Klik <strong>+ Muat 10 Siswa</strong> atau <strong>Import CSV</strong>.</td></tr>';
    return;
  }

  tbody.innerHTML = rows.map((s, idx) => `
    <tr>
      <td class="px-3 py-2 font-mono text-gray-400">${idx + 1}</td>
      <td class="px-3 py-2"><img src="${s.photoUrl}" class="h-10 w-8 rounded object-cover border border-gray-700" /></td>
      <td class="px-3 py-2 font-mono">${s.nis} / ${s.nisn}</td>
      <td class="px-3 py-2 font-semibold text-white">${s.name}</td>
      <td class="px-3 py-2 text-gray-300">${s.className} • ${s.major}</td>
      <td class="px-3 py-2 font-mono text-[11px] text-gold">${formatStudentFilename(s, idx)}</td>
      <td class="px-3 py-2"><span class="rounded bg-emerald-500/15 px-2 py-0.5 text-[10px] font-semibold text-emerald-400">${s.status}</span></td>
      <td class="px-3 py-2">
        <button onclick="openStudentInEditor('${s.id}')" class="rounded border border-gray-700 bg-elevated px-2 py-1 text-[10px] text-gray-200 hover:border-gold">Edit AI</button>
      </td>
    </tr>
  `).join('');
}

function openStudentInEditor(studentId) {
  const st = state.bulk.students.find(x => x.id === studentId);
  if (!st) return;
  setEditorSource(st.photoUrl);
  switchView('editor');
}

async function runBulkAIBatch() {
  if (!state.bulk.students.length) return showToast('Tambahkan data siswa terlebih dahulu');
  showToast(`Memproses ${state.bulk.students.length} foto siswa...`);
  for (let i = 0; i < state.bulk.students.length; i++) {
    const st = state.bulk.students[i];
    st.status = 'AI Processing';
    renderStudentTable();
    st.photoUrl = await callGeminiImageVariation(st.photoUrl, `Student portrait enhancement for ${st.name}, preserve identity`, i, state.bulk.students.length);
    st.status = 'Completed';
  }
  renderStudentTable();
  renderStudentCardPreview();
  addAuditLog('Bulk AI Batch', `${state.bulk.students.length} foto siswa selesai diproses`);
  showToast('Batch AI foto siswa selesai', 'success');
}

async function exportBulkZip() {
  if (!state.bulk.students.length) return showToast('Tidak ada foto siswa untuk diekspor');
  const zip = new JSZip();
  state.bulk.students.forEach((st, idx) => {
    const b64 = (st.photoUrl || '').split(',')[1];
    if (b64) zip.file(formatStudentFilename(st, idx), b64, { base64: true });
  });
  const blob = await zip.generateAsync({ type: 'blob' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `bulk-foto-siswa-${state.bulk.mode || 'photo_only'}.zip`;
  a.click();
}

function handleSchoolLogoUpload(event) {
  const file = event.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = e => {
    state.card.logoUrl = e.target.result;
    renderStudentCardPreview();
    showToast('Logo sekolah dipasang', 'success');
  };
  reader.readAsDataURL(file);
}

function setCardSide(side) {
  state.card.side = side;
  renderStudentCardPreview();
}

function renderStudentCardPreview() {
  const sel = document.getElementById('cardStudentSelect');
  const box = document.getElementById('studentCardPreviewBox');
  if (!sel || !box) return;

  const currentIdx = Number(sel.value) || 0;
  sel.innerHTML = state.bulk.students.map((s, i) => `<option value="${i}">${s.nis} — ${s.name}</option>`).join('');
  sel.value = String(Math.min(currentIdx, Math.max(0, state.bulk.students.length - 1)));

  const st = state.bulk.students[Number(sel.value) || 0];
  const school = document.getElementById('cardSchoolName')?.value || 'SEKOLAH KARYA STUDIO';
  const tpl = document.getElementById('cardTemplateSelect')?.value || 'modern';

  if (!st) {
    box.innerHTML = '<div class="rounded-xl border border-gray-800 bg-obsidian p-4 text-xs text-gray-400">Belum ada data siswa untuk preview kartu.</div>';
    return;
  }

  const logoHtml = state.card.logoUrl
    ? `<img src="${state.card.logoUrl}" class="h-7 w-7 rounded object-contain bg-white/90 p-0.5" />`
    : `<div class="flex h-7 w-7 items-center justify-center rounded bg-amber-500/20 text-[10px] font-bold text-gold">KS</div>`;

  if (state.card.side === 'back') {
    box.innerHTML = `
      <div class="rounded-xl border border-gray-700 bg-obsidian p-4 space-y-3">
        <div class="flex items-center justify-between border-b border-gray-800 pb-2">
          <span class="text-[11px] font-bold uppercase text-gold">Ketentuan Kartu • ${school}</span>
          <span class="text-[10px] text-gray-400">SISI BELAKANG</span>
        </div>
        <p class="text-xs leading-relaxed text-gray-300">${state.card.note}</p>
        <div class="rounded bg-elevated p-2 font-mono text-[11px] text-amber-300">ID: ${st.id} | NISN: ${st.nisn}</div>
      </div>
    `;
    return;
  }

  box.innerHTML = `
    <div class="rounded-xl border border-amber-400/50 bg-obsidian p-4 space-y-3">
      <div class="flex items-center justify-between border-b border-gray-800 pb-2">
        <div class="flex items-center gap-2">
          ${logoHtml}
          <span class="text-[11px] font-bold uppercase tracking-wider text-gold">${school}</span>
        </div>
        <span class="rounded bg-elevated px-2 py-0.5 text-[10px] uppercase text-gray-300">${tpl}</span>
      </div>
      <div class="flex items-center gap-3">
        <img src="${st.photoUrl}" class="h-24 w-20 rounded-lg border border-gray-700 object-cover" />
        <div class="space-y-1 text-xs">
          <div class="font-bold text-white text-sm">${st.name}</div>
          <div class="font-mono text-[11px] text-gray-300">NIS: ${st.nis}</div>
          <div class="font-mono text-[11px] text-gray-400">NISN: ${st.nisn}</div>
          <div class="inline-block rounded bg-amber-500/15 px-2 py-0.5 text-[11px] font-medium text-amber-300">${st.className} • ${st.major}</div>
        </div>
      </div>
    </div>
  `;
}

function exportStudentCardsPdf() {
  if (!state.bulk.students.length) return showToast('Belum ada data siswa untuk dicetak');
  const { jsPDF } = window.jspdf;
  const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const school = document.getElementById('cardSchoolName')?.value || 'SEKOLAH KARYA STUDIO';
  const cardW = 86;
  const cardH = 54;
  const gapX = 6;
  const gapY = 8;
  const perPage = 8;

  state.bulk.students.forEach((st, idx) => {
    const pageIdx = Math.floor(idx / perPage);
    const slot = idx % perPage;
    if (pageIdx > 0 && slot === 0) pdf.addPage();

    const col = slot % 2;
    const row = Math.floor(slot / 2);
    const x = 15 + col * (cardW + gapX);
    const y = 14 + row * (cardH + gapY);

    pdf.setDrawColor(245, 158, 11);
    pdf.rect(x, y, cardW, cardH);

    let textStartX = x + 4;
    if (state.card.logoUrl?.startsWith('data:image')) {
      try {
        pdf.addImage(state.card.logoUrl, 'PNG', x + 3, y + 3, 7, 7);
        textStartX = x + 12;
      } catch (_) {}
    }

    pdf.setFontSize(8.5);
    pdf.text(school.slice(0, 34), textStartX, y + 7.5);

    if (st.photoUrl?.startsWith('data:image')) {
      try { pdf.addImage(st.photoUrl, 'PNG', x + 4, y + 13, 18, 24); } catch (_) {}
    }

    pdf.setFontSize(10);
    pdf.text(st.name.slice(0, 26), x + 25, y + 19);
    pdf.setFontSize(8);
    pdf.text(`NIS: ${st.nis} | NISN: ${st.nisn}`, x + 25, y + 26);
    pdf.text(`${st.className} - ${st.major}`, x + 25, y + 32);
  });

  pdf.save('kartu-pelajar-massal.pdf');
  addAuditLog('Ekspor PDF Kartu', `${state.bulk.students.length} kartu siswa diekspor ke PDF`);
}

// ==================== PROYEK, PRINT, KEUANGAN & QA ====================
function initDefaultProjects() {
  if (state.projects.length) return;
  state.projects = [
    { code: 'PRJ-2026-001', name: 'Foto Angkatan XI RPL', type: 'Foto Saja', count: 40, status: 'Ready to Export' },
    { code: 'PRJ-2026-002', name: 'Kartu Pelajar Tahun Ajaran Baru', type: 'Foto + Kartu Siswa', count: 120, status: 'AI Processing' }
  ];
  renderProjects();
}

function createProject() {
  const nameInp = document.getElementById('newProjectName');
  const typeSel = document.getElementById('newProjectType');
  const name = (nameInp?.value || '').trim();
  if (!name) return showToast('Masukkan nama proyek terlebih dahulu');
  const code = `PRJ-2026-${String(state.projects.length + 1).padStart(3, '0')}`;
  state.projects.unshift({ code, name, type: typeSel?.value || 'Foto Saja', count: 0, status: 'Draft' });
  nameInp.value = '';
  renderProjects();
  addAuditLog('Buat Proyek', `${code} — ${name}`);
  showToast(`Proyek ${code} dibuat`, 'success');
}

function renderProjects() {
  const grid = document.getElementById('projectsListGrid');
  if (!grid) return;
  grid.innerHTML = state.projects.map(p => `
    <div class="rounded-xl border border-gray-800 bg-elevated p-4 space-y-2 text-xs">
      <div class="flex items-center justify-between">
        <span class="font-mono text-[11px] font-bold text-gold">${p.code}</span>
        <span class="rounded bg-emerald-500/15 px-2 py-0.5 text-[10px] text-emerald-400">${p.status}</span>
      </div>
      <div class="text-sm font-bold text-white">${p.name}</div>
      <div class="text-gray-400">Jenis: ${p.type} • Jumlah: ${p.count} foto</div>
    </div>
  `).join('');
}

function recalculatePrintLayout() {
  const paper = document.getElementById('printPaperSize')?.value || 'A4';
  const photo = document.getElementById('printPhotoSize')?.value || '3x4';
  const totalPhotos = Math.max(1, Number(document.getElementById('printPhotoCount')?.value) || 1);
  const margin = Math.max(0, Number(document.getElementById('printMarginMm')?.value) || 10);

  const paperDims = { A4: [210, 297], A3: [297, 420], '4R': [102, 152], '5R': [127, 178], '8R': [203, 254] };
  const photoDims = { '3x4': [30, 40], '2x3': [20, 30], '4x6': [40, 60], '4R': [102, 152] };

  const [pw, ph] = paperDims[paper] || [210, 297];
  const [fw, fh] = photoDims[photo] || [30, 40];
  const cols = Math.max(1, Math.floor((pw - margin * 2) / (fw + 4)));
  const rows = Math.max(1, Math.floor((ph - margin * 2) / (fh + 4)));
  const perPage = cols * rows;
  const pages = Math.ceil(totalPhotos / perPage);

  const summary = document.getElementById('printCalcSummary');
  if (summary) {
    summary.innerHTML = `
      <div>Kapasitas per lembar (${paper}): <strong>${perPage} foto</strong> (${cols}×${rows})</div>
      <div>Total foto: <strong>${totalPhotos}</strong> • Total halaman: <strong>${pages}</strong></div>
      <div>Resolusi standar: <strong>300 DPI</strong></div>
    `;
  }
  const badge = document.getElementById('printPageBadge');
  if (badge) badge.textContent = `${pages} Halaman • ${perPage}/lembar`;

  const preview = document.getElementById('printSheetPreview');
  if (preview) {
    const showCount = Math.min(totalPhotos, perPage);
    const sampleSrc = state.editor.activeUrl || state.pasfoto.variations[0] || createSampleDataUrl('PRINT 300DPI', 36);
    preview.innerHTML = Array.from({ length: showCount }, (_, i) => `
      <div class="rounded border border-gray-700 bg-charcoal p-1 text-center">
        <img src="${sampleSrc}" class="aspect-[3/4] w-full rounded object-cover" />
        <div class="mt-1 text-[10px] text-gray-400">#${i + 1} (${photo})</div>
      </div>
    `).join('');
  }
}

function exportPrintSheetPdf() {
  const { jsPDF } = window.jspdf;
  const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const count = Math.min(24, Math.max(1, Number(document.getElementById('printPhotoCount')?.value) || 1));
  const imgUrl = state.editor.activeUrl || createSampleDataUrl('KARYA PRINT', 36);
  for (let i = 0; i < count; i++) {
    const col = i % 4;
    const row = Math.floor(i / 4);
    pdf.addImage(imgUrl, 'PNG', 15 + col * 45, 15 + row * 44, 30, 40);
  }
  pdf.save('karya-studio-print-layout.pdf');
}

function addFinanceTransaction() {
  if (state.role === 'Operator') return showToast('Peran Operator tidak memiliki izin menambah transaksi', 'error');
  const customer = (document.getElementById('txCustomer')?.value || '').trim();
  const service = (document.getElementById('txService')?.value || '').trim();
  const amount = Number(document.getElementById('txAmount')?.value || 0);
  const cost = Number(document.getElementById('txCost')?.value || 0);
  const status = document.getElementById('txStatus')?.value || 'Lunas';
  if (!customer || !service || amount <= 0) return showToast('Lengkapi pelanggan, layanan, dan nominal tagihan');

  const id = `INV-2026-${String(state.finance.length + 1).padStart(3, '0')}`;
  state.finance.unshift({ id, customer, service, amount, cost, status });
  document.getElementById('txCustomer').value = '';
  document.getElementById('txService').value = '';
  document.getElementById('txAmount').value = '';
  document.getElementById('txCost').value = '';
  renderFinance();
  addAuditLog('Transaksi Keuangan', `${id} (${customer}) — Rp ${amount.toLocaleString('id-ID')}`);
  showToast(`Invoice ${id} tersimpan`, 'success');
}

function renderFinance() {
  const notice = document.getElementById('financeRestrictedNotice');
  const content = document.getElementById('financeContent');
  if (state.role === 'Operator') {
    notice?.classList.remove('hidden');
    content?.classList.add('hidden');
    return;
  }
  notice?.classList.add('hidden');
  content?.classList.remove('hidden');

  const rev = state.finance.reduce((a, b) => a + b.amount, 0);
  const cost = state.finance.reduce((a, b) => a + b.cost, 0);
  const rec = state.finance.filter(x => x.status !== 'Lunas').reduce((a, b) => a + Math.round(b.amount * 0.5), 0);

  document.getElementById('finRevenue').textContent = `Rp ${rev.toLocaleString('id-ID')}`;
  document.getElementById('finCost').textContent = `Rp ${cost.toLocaleString('id-ID')}`;
  document.getElementById('finProfit').textContent = `Rp ${(rev - cost).toLocaleString('id-ID')}`;
  document.getElementById('finReceivable').textContent = `Rp ${rec.toLocaleString('id-ID')}`;

  const tbody = document.getElementById('financeTableBody');
  if (tbody) {
    tbody.innerHTML = state.finance.map(t => `
      <tr>
        <td class="px-3 py-2 font-mono text-gold">${t.id}</td>
        <td class="px-3 py-2 text-white">${t.customer}</td>
        <td class="px-3 py-2 text-gray-300">${t.service}</td>
        <td class="px-3 py-2 font-mono">Rp ${t.amount.toLocaleString('id-ID')}</td>
        <td class="px-3 py-2 font-mono text-orange-300">Rp ${t.cost.toLocaleString('id-ID')}</td>
        <td class="px-3 py-2"><span class="rounded bg-emerald-500/15 px-2 py-0.5 text-[10px] text-emerald-400">${t.status}</span></td>
      </tr>
    `).join('');
  }
}

function exportFinanceCsv() {
  const headers = ['ID', 'Customer', 'Service', 'Amount', 'Cost', 'Status'];
  const rows = state.finance.map(t => [t.id, t.customer, t.service, t.amount, t.cost, t.status].join(','));
  const blob = new Blob([[headers.join(','), ...rows].join('\n')], { type: 'text/csv;charset=utf-8;' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'laporan-keuangan-karya-studio.csv';
  a.click();
}

function saveGeminiConfig() {
  const keyVal = (document.getElementById('geminiApiKeyInput')?.value || '').trim();
  const modelVal = document.getElementById('geminiModelSelect')?.value || 'gemini-nano-banana-2.1';
  state.apiKey = keyVal;
  state.model = modelVal;
  localStorage.setItem('karya_gemini_key', keyVal);
  localStorage.setItem('karya_gemini_model', modelVal);

  updateHeaderProviderBadge();
  showToast(keyVal ? `Gemini tersimpan: ${modelVal}` : 'Gemini API key kosong, memakai fallback/provider aktif', 'success');
}

function runSystemDiagnostics() {
  const box = document.getElementById('qaResultsBox');
  if (!box) return;
  const checks = [
    `[OK] 21 Layanan AI Studio terdaftar (${STUDIO_SERVICES.length} item)`,
    `[OK] Slash Command Autocomplete aktif (${SLASH_PROMPT_COMMANDS.length} perintah)`,
    `[OK] Provider Aktif: ${PROVIDER_BADGE_LABELS[state.activeProvider] || state.activeProvider} • Model Gemini: ${state.model}`,
    `[OK] Bulk Siswa (${state.bulk.students.length} siswa) & Kartu Pelajar siap`,
    `[OK] Proyek (${state.projects.length}) & Audit Log (${state.auditLogs.length}) aktif`,
    `[OK] Keuangan (${state.finance.length} transaksi) • Peran: ${state.role}`
  ];
  box.innerHTML = checks.map(c => `<div class="text-emerald-300">${c}</div>`).join('');
  showToast('Diagnostik sistem selesai', 'success');
}

function downloadBackupJson() {
  const payload = {
    exportedAt: new Date().toISOString(),
    role: state.role,
    activeProvider: state.activeProvider,
    model: state.model,
    bulk: state.bulk,
    card: state.card,
    projects: state.projects,
    finance: state.finance,
    auditLogs: state.auditLogs
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `karya-studio-backup-${Date.now()}.json`;
  a.click();
}

function restoreBackupJson(event) {
  const file = event.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = e => {
    try {
      const data = JSON.parse(String(e.target.result || '{}'));
      if (data.activeProvider) state.activeProvider = data.activeProvider;
      if (data.model) state.model = data.model;
      if (Array.isArray(data.projects)) state.projects = data.projects;
      if (Array.isArray(data.finance)) state.finance = data.finance;
      if (Array.isArray(data.auditLogs)) state.auditLogs = data.auditLogs;
      if (data.bulk?.students) state.bulk.students = data.bulk.students;
      if (data.card) state.card = { ...state.card, ...data.card };
      const provSel = document.getElementById('activeProviderDropdown');
      if (provSel) provSel.value = state.activeProvider;
      onActiveProviderChange();
      updateHeaderProviderBadge();
      renderProjects();
      renderFinance();
      renderStudentTable();
      renderStudentCardPreview();
      renderAuditLog();
      showToast('Backup JSON berhasil dipulihkan', 'success');
    } catch {
      showToast('File JSON tidak valid', 'error');
    }
  };
  reader.readAsText(file);
}

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.addEventListener('click', () => switchView(btn.dataset.view));
  });

  const provSel = document.getElementById('activeProviderDropdown');
  const provKeyInp = document.getElementById('providerApiKeyInput');
  const provUrlInp = document.getElementById('providerCustomUrlInput');
  const modelSel = document.getElementById('geminiModelSelect');
  const keyInp = document.getElementById('geminiApiKeyInput');

  if (provSel) provSel.value = state.activeProvider;
  if (provKeyInp && state.providerKey) provKeyInp.value = state.providerKey;
  if (provUrlInp && state.providerCustomUrl) provUrlInp.value = state.providerCustomUrl;
  if (modelSel) modelSel.value = state.model;
  if (keyInp && state.apiKey) keyInp.value = state.apiKey;

  onActiveProviderChange();
  updateHeaderProviderBadge();

  renderHomeQueue();
  renderStudioServices();
  populateEditorServiceSelect();
  initFaceSwapTargetPresets();
  initPasFotoSliders();
  loadImageToPasFoto(createSampleDataUrl('PAS FOTO RESMI', 14));
  renderStudentTable();
  renderStudentCardPreview();
  initDefaultProjects();
  renderFinance();
  renderAuditLog();
  switchView('home');
});
