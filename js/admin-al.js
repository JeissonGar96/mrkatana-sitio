// Admin > Alumnos (rediseño 2026-12-19): lista con último ingreso y WhatsApp, ficha con actividad, compras y notas de venta.
// Reemplaza rAdmSt, _asTabs, _renderStudents y viewStudentProfile de app.html (este archivo carga después).
var _al = { x: {}, sort: 'new', more: false, view: (function() { try { return localStorage.getItem('mk-al-view') || 'list'; } catch (e) { return 'list'; } })() };
var AL_IC = {
  wa: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 20.5l1.3-4.1A8.5 8.5 0 1 1 7.6 19.3z"/><path d="M9 8.5c0 3.5 3 6.5 6.5 6.5l1-1.6-2-1-1 1c-1.2-.5-2.3-1.6-2.8-2.8l1-1-1-2z"/></svg>',
  mail: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
  list: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M8 6h13M8 12h13M8 18h13M3.5 6h.01M3.5 12h.01M3.5 18h.01"/></svg>',
  grid: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><rect x="3.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.5"/></svg>',
  copy: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/></svg>'
};
function _alCss() {
  if (document.getElementById('al-css')) return;
  var st = document.createElement('style'); st.id = 'al-css';
  st.textContent =
    '.al-bar{display:flex;gap:10px;align-items:center;margin-bottom:6px;flex-wrap:wrap;}.al-bar .as-search{flex:1;min-width:220px;}' +
    '.al-sort{height:44px;border-radius:12px;border:1px solid var(--k-line);background:var(--c-card);color:var(--c-text2);font:500 .82rem inherit;font-family:inherit;padding:0 12px;cursor:pointer;}' +
    '#a-st .as-head,#a-st .as-row{grid-template-columns:minmax(220px,2.1fr) 1.3fr 1fr 1fr 1fr 40px 18px;}' +
    '.al-wa{width:36px;height:36px;border-radius:10px;border:1px solid var(--k-line);display:flex;align-items:center;justify-content:center;color:var(--c-text2);background:none;}' +
    '.al-wa:hover{color:#3fb27f;border-color:#3fb27f;}.al-wa.off{opacity:.25;pointer-events:none;}' +
    '.al-ls{font-size:.82rem;color:var(--c-text2);}.al-ls.old{color:var(--c-muted);}' +
    '.al-vw{display:inline-flex;border:1px solid var(--k-line);border-radius:12px;padding:3px;height:44px;box-sizing:border-box;background:var(--c-card);}' +
    '.al-vw button{width:38px;border:0;border-radius:9px;background:none;color:var(--c-muted);display:flex;align-items:center;justify-content:center;cursor:pointer;}' +
    '.al-vw button.on{background:rgba(var(--c-ov),.08);color:var(--c-text);}' +
    '.al-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:14px;}' +
    '.al-card{background:var(--c-card);border:1px solid var(--k-line);border-radius:18px;padding:16px 16px 14px;cursor:pointer;text-align:center;transition:border-color .15s,transform .15s;min-width:0;}' +
    '.al-card:hover{border-color:rgba(var(--c-ov),.22);transform:translateY(-1px);}' +
    '.al-ct{display:flex;justify-content:space-between;align-items:center;height:30px;}.al-ct .al-wa{width:30px;height:30px;border-radius:9px;}' +
    '.al-card .as-av{width:76px;height:76px;font-size:1.6rem;margin:2px auto 12px;}' +
    '.al-card .as-nm{font-size:.95rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}' +
    '.al-cp{font-size:.78rem;color:var(--c-muted);margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}' +
    '.al-ci{display:grid;grid-template-columns:1fr 1fr;margin-top:14px;border-radius:12px;background:rgba(var(--c-ov),.035);text-align:left;}' +
    '.al-ci div{padding:9px 12px;min-width:0;}.al-ci div+div{border-left:1px solid var(--k-line);}' +
    '.al-ci small{display:block;font-size:.66rem;color:var(--c-muted);}.al-ci b{display:block;font-size:.8rem;font-weight:600;color:var(--c-text);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}' +
    '.al-sh{display:none;}.al-ci b.old{color:var(--c-muted);font-weight:500;}' +
    '.al-cm{font-size:.74rem;color:var(--c-muted);margin-top:10px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}' +
    '.al-gmore{text-align:center;margin-top:16px;}.al-gmore button{height:40px;padding:0 18px;border-radius:12px;border:1px solid var(--k-line);background:none;color:var(--c-text2);font:600 .8rem inherit;font-family:inherit;cursor:pointer;}' +
    '.al-ob{border:1px solid var(--k-line);border-radius:14px;padding:0 14px;}.al-ob .al-or{align-items:center;padding:12px 0;}.al-ob .al-or div{min-width:0;}.al-ob .al-or div b{display:block;font-weight:600;font-size:.84rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}.al-ob .al-or small{display:block;font-size:.72rem;color:var(--c-muted);margin-top:2px;}.al-ob .al-or>b{flex-shrink:0;}' +
    '.al-lines{display:flex;flex-wrap:wrap;gap:6px 18px;font-size:.82rem;color:var(--c-text2);}.al-lines b{color:var(--c-text);}' +
    // Ficha
    '.afa.al-f{width:min(640px,100%);}' +
    '.al-meta{font-size:.82rem;color:var(--c-muted);margin:3px 0 10px;}' +
    '.al-qa{display:flex;justify-content:center;gap:8px;margin:14px 0 2px;}' +
    '.al-qa a,.al-qa button{height:36px;padding:0 14px;border-radius:10px;border:1px solid var(--k-line);background:none;color:var(--c-text2);font:600 .78rem inherit;font-family:inherit;display:inline-flex;align-items:center;gap:7px;cursor:pointer;text-decoration:none;}' +
    '.al-qa a:hover,.al-qa button:hover{color:var(--c-text);border-color:var(--c-muted);}.al-qa .wa:hover{color:#3fb27f;border-color:#3fb27f;}' +
    '.al-k{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));margin:18px 28px 4px;border:1px solid var(--k-line);border-radius:14px;}' +
    '.al-k div{padding:12px 14px;border-left:1px solid var(--k-line);min-width:0;}.al-k div:first-child{border-left:0;}' +
    '.al-k b{display:block;font-size:.95rem;font-weight:700;color:var(--c-text);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}.al-k small{display:block;font-size:.7rem;color:var(--c-muted);margin-top:2px;}' +
    '.al-sec{margin:4px 0 18px;}.al-st{font-size:.64rem;letter-spacing:1.2px;text-transform:uppercase;color:var(--c-muted);margin:0 0 10px;display:flex;justify-content:space-between;}' +
    '.al-st i{font-style:normal;letter-spacing:0;text-transform:none;font-size:.72rem;}' +
    '.al-hm{display:grid;grid-template-columns:repeat(35,minmax(0,1fr));gap:3px;}.al-hm i{aspect-ratio:1;border-radius:3px;background:rgba(var(--c-ov),.07);}.al-hm i.on{background:rgb(var(--c-btn));}' +
    '.al-pr{display:flex;align-items:center;gap:12px;font-size:.82rem;color:var(--c-text2);}.al-pr .bar{flex:1;height:8px;border-radius:5px;background:rgba(var(--c-ov),.07);overflow:hidden;}.al-pr .bar i{display:block;height:100%;background:rgb(var(--c-btn));border-radius:5px;}' +
    '.al-g{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;}.al-g div{border:1px solid var(--k-line);border-radius:12px;padding:12px;}.al-g b{display:block;font-size:1.05rem;color:var(--c-text);}.al-g small{font-size:.72rem;color:var(--c-muted);}' +
    '.al-or{display:flex;justify-content:space-between;gap:10px;padding:10px 0;border-bottom:1px solid var(--k-line);font-size:.82rem;color:var(--c-text2);}.al-or:last-child{border-bottom:0;}.al-or b{color:var(--c-text);}' +
    '.al-nt textarea{width:100%;min-height:170px;resize:vertical;border-radius:12px;border:1px solid var(--k-line);background:var(--c-bg);color:var(--c-text);font:400 .88rem/1.5 inherit;font-family:inherit;padding:12px 14px;box-sizing:border-box;}' +
    '.al-nt p{font-size:.76rem;color:var(--c-muted);margin:8px 0 0;}' +
    '.al-e{font-size:.8rem;color:var(--c-muted);padding:6px 0;}' +
    '@media(max-width:1100px){#a-st .as-head,#a-st .as-row{grid-template-columns:minmax(200px,2fr) 1.2fr 1fr 1fr 40px 18px;}#a-st .al-c-end{display:none;}}' +
    '@media(max-width:860px){.al-f .wp-subtabs{justify-content:center !important;margin:16px 16px 0 !important;}.al-f .wp-subtab-btn{padding:10px 12px !important;}.al-g b{font-size:.98rem;}.al-g small{font-size:.68rem;line-height:1.25;display:block;}.al-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;}.al-card{padding:12px 10px;border-radius:16px;}.al-card .as-av{width:60px;height:60px;margin-bottom:10px;}.al-cm{display:none;}.al-ci{grid-template-columns:1fr;}.al-ci div{padding:7px 10px;display:flex;justify-content:space-between;align-items:baseline;gap:6px;}.al-ci div+div{border-left:0;border-top:1px solid var(--k-line);}.al-ci small{font-size:.68rem;flex-shrink:0;}.al-ci b{font-size:.74rem;}.al-lg{display:none;}.al-sh{display:inline !important;}.al-ct .as-st{font-size:.72rem;}.al-bar .as-search{min-width:0;flex-basis:100%;}.al-sort{flex:1;}.al-k{grid-template-columns:repeat(3,minmax(0,1fr)) !important;}.al-k div:nth-child(3){border-left:1px solid var(--k-line) !important;}.al-k div{border-top:0 !important;padding:10px !important;}.al-k b{font-size:.82rem !important;}#a-st .as-row{grid-template-columns:minmax(0,1fr) auto 36px 16px;}#a-st .al-c-ls{display:none;}.al-k{grid-template-columns:repeat(2,minmax(0,1fr));margin:16px 16px 4px;}.al-k div:nth-child(3){border-left:0;}.al-k div:nth-child(n+3){border-top:1px solid var(--k-line);}.al-hm{gap:2px;}.al-g{grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;}.al-g div{padding:10px 8px;}}';
  document.head.appendChild(st);
}
function _alAgo(day) {
  if (!day) return 'Nunca';
  var t = new Date(); t.setHours(0, 0, 0, 0);
  var p = String(day).split('-'), d = new Date(+p[0], +p[1] - 1, +p[2]);
  var n = Math.round((t - d) / 864e5);
  return n <= 0 ? 'Hoy' : n === 1 ? 'Ayer' : 'Hace ' + n + ' días';
}
function _alDays(day) { if (!day) return 9999; var p = String(day).split('-'); var t = new Date(); t.setHours(0, 0, 0, 0); return Math.round((t - new Date(+p[0], +p[1] - 1, +p[2])) / 864e5); }
function _alWa(s, txt) {
  var ph = String((s.phone_prefix || '') + (s.phone || '')).replace(/\D/g, '');
  if (ph.length < 8) return '';
  var first = String(s.full_name || '').trim().split(/\s+/)[0] || '';
  return 'https://wa.me/' + ph + '?text=' + encodeURIComponent(txt || ('Hola ' + first + ', soy Jeisson de Mr Katana. '));
}
function _alMoney(n) { return '$' + (Number(n) || 0).toLocaleString('es-EC', { maximumFractionDigits: 0 }); }

function rAdmSt() {
  var c = document.getElementById('a-st'); if (!c) return;
  _injectWhopStyles(); _alCss();
  c.innerHTML =
    '<div class="al-bar"><div class="as-search">' + AS_IC.search + '<input id="st-search" placeholder="Buscar por nombre, correo o país" oninput="filterStudents(this.value)"></div>' +
    '<select class="al-sort" id="al-sort" aria-label="Ordenar">' + [['new', 'Más recientes'], ['last', 'Último ingreso'], ['end', 'Vencen primero'], ['name', 'Nombre']].map(function(o) {
      return '<option value="' + o[0] + '"' + (_al.sort === o[0] ? ' selected' : '') + '>' + o[1] + '</option>'; }).join('') + '</select>' +
    '<div class="al-vw" id="al-vw"><button data-v="list" title="Lista" aria-label="Ver en lista">' + AL_IC.list + '</button><button data-v="grid" title="Cuadrícula" aria-label="Ver en cuadrícula">' + AL_IC.grid + '</button></div>' +
    '<div class="as-count" id="as-count"></div></div>' +
    '<div class="wp-subtabs" id="as-tabs"></div>' +
    '<div id="st-t"><span class="spin"></span></div>';
  c.querySelectorAll('#al-vw button').forEach(function(b) {
    b.classList.toggle('on', b.dataset.v === _al.view);
    b.onclick = function() { _al.view = b.dataset.v; try { localStorage.setItem('mk-al-view', _al.view); } catch (e) {} c.querySelectorAll('#al-vw button').forEach(function(x) { x.classList.toggle('on', x === b); }); filterStudents((document.getElementById('st-search') || {}).value || ''); };
  });
  document.getElementById('al-sort').onchange = function() { _al.sort = this.value; filterStudents((document.getElementById('st-search') || {}).value || ''); };
  var extra = cProfile && cProfile.role === 'admin' ? sb.rpc('admin_alumnos_extra').then(function(r) {
    _al.x = {}; ((r && r.data) || []).forEach(function(x) { _al.x[x.id] = x; });
  }, function() {}) : Promise.resolve();
  _loadPlansCache(function() {
    Promise.all([_fetchAllStudents(), extra]).then(function(res) {
      window._allStudents = res[0] || [];
      _asTabs();
      _renderStudents(window._allStudents);
    });
  });
}
function _alGroup(s, g) {
  if (g === 'new') return s.created_at && Date.now() - new Date(s.created_at) < 7 * 864e5;
  if (g === 'idle') { var x = _al.x[s.id]; return s.role !== 'admin' && _alDays(x && x.last) >= 14; }
  return _asGroup(s) === g;
}
function _asTabs() {
  var all = window._allStudents || [];
  var G = [['all', 'Todos'], ['act', 'Activos'], ['soon', 'Vencen pronto'], ['exp', 'Vencidos'], ['free', 'Gratis'], ['new', 'Nuevos'], ['idle', 'Sin entrar 14+ días']];
  if (!Object.keys(_al.x).length) G = G.filter(function(g) { return g[0] !== 'idle'; });
  var w = document.getElementById('as-tabs'); if (!w) return;
  w.innerHTML = G.map(function(t) {
    var n = t[0] === 'all' ? all.length : all.filter(function(s) { return _alGroup(s, t[0]); }).length;
    return '<button class="wp-subtab-btn' + (_asFilter === t[0] ? ' active' : '') + '" onclick="_asSetFilter(\'' + t[0] + '\')">' + t[1] + '<small>' + n + '</small></button>';
  }).join('');
  _tabInk(w);
}
function filterStudents(query) {
  var q = (query || '').toLowerCase();
  _renderStudents((window._allStudents || []).filter(function(s) {
    return !q || [s.full_name, s.email, s.country].some(function(v) { return String(v || '').toLowerCase().indexOf(q) >= 0; });
  }));
}
function _renderStudents(data, showAll) {
  var t = document.getElementById('st-t'); if (!t) return;
  _alCss();
  if (showAll) _al.more = true;
  var q = (document.getElementById('st-search') || {}).value || '';
  data = (data || []).filter(function(s) { return _asFilter === 'all' || _alGroup(s, _asFilter); });
  var endOf = function(s) { var a = s.membership_end ? new Date(s.membership_end) : null, b = s.live_end ? new Date(s.live_end) : null; return (b && (!a || b > a)) ? b : a; };
  data.sort(function(a, b) {
    if (_al.sort === 'name') return String(a.full_name || '').localeCompare(String(b.full_name || ''));
    if (_al.sort === 'last') return _alDays((_al.x[a.id] || {}).last) - _alDays((_al.x[b.id] || {}).last);
    if (_al.sort === 'end') { var ea = endOf(a), eb = endOf(b), n = Date.now(); ea = ea && ea > n ? +ea : 9e15; eb = eb && eb > n ? +eb : 9e15; return ea - eb; }
    return new Date(b.created_at || 0) - new Date(a.created_at || 0);
  });
  var cnt = document.getElementById('as-count'); if (cnt) cnt.textContent = data.length + (data.length === 1 ? ' alumno' : ' alumnos');
  if (!data.length) { t.innerHTML = '<div class="as-list"><div class="as-empty">' + (q ? 'Sin resultados para "' + _mkEsc(q) + '"' : 'No hay alumnos en este grupo.') + '</div></div>'; return; }
  var hasX = Object.keys(_al.x).length > 0;
  var visible = (_al.more || q) ? data : data.slice(0, _al.view === 'grid' ? 24 : 25);
  if (_al.view === 'grid') {
    t.innerHTML = '<div class="al-grid">' + visible.map(function(s) {
      var en = s.membership_end ? new Date(s.membership_end) : null, liveEn = s.live_end ? new Date(s.live_end) : null;
      if (liveEn && (!en || liveEn > en)) en = liveEn;
      var stt = _asState(s), x = _al.x[s.id] || {}, wa = _alWa(s);
      var vence = !en ? '—' : (en.getFullYear() >= 2099 ? 'De por vida' : _asDate(en));
      return '<div class="al-card" onclick="viewStudentProfile(\'' + s.id + '\')">' +
        '<div class="al-ct"><span class="as-st ' + stt.k + '"><i></i>' + stt.t + '</span>' +
          (wa ? '<a class="al-wa" href="' + wa + '" target="_blank" rel="noopener" title="Escribir por WhatsApp" onclick="event.stopPropagation()">' + AL_IC.wa + '</a>' : '<span class="al-wa off">' + AL_IC.wa + '</span>') + '</div>' +
        _asAv(s) + '<div class="as-nm">' + _mkEsc(s.full_name || 'Sin nombre') + '</div><div class="al-cp">' + _mkEsc(_planName(s)) + '</div>' +
        '<div class="al-ci"><div><small>' + (hasX ? '<span class="al-lg">Último ingreso</span><span class="al-sh">Entró</span>' : 'País') + '</small><b' + (hasX && _alDays(x.last) >= 14 ? ' class="old"' : '') + '>' + (hasX ? _alAgo(x.last) : _mkEsc(s.country || '—')) + '</b></div><div><small>Vence</small><b>' + vence + '</b></div></div>' +
        '<div class="al-cm">' + _mkEsc(s.email || '') + (s.country ? ' · ' + _mkEsc(s.country) : '') + '</div></div>';
    }).join('') + '</div>' +
      (!q && data.length > 24 && !_al.more ? '<div class="al-gmore"><button onclick="_renderStudents(window._allStudents, true)">Ver todos (' + data.length + ')</button></div>' : '');
    return;
  }
  t.innerHTML = '<div class="as-list"><div class="as-head"><div>Alumno</div><div>Plan</div><div>Estado</div><div class="al-c-ls">' + (hasX ? 'Último ingreso' : 'Discord') + '</div><div class="al-c-end">Vence</div><div></div><div></div></div>' +
    visible.map(function(s) {
      var en = s.membership_end ? new Date(s.membership_end) : null, today = new Date();
      var liveEn = s.live_end ? new Date(s.live_end) : null, liveAct = liveEn && liveEn > today;
      if (s.role !== 'admin' && !en && liveEn) { en = liveEn; liveAct = false; }
      var stt = _asState(s), x = _al.x[s.id] || {};
      var vence = !en ? '—' : (en.getFullYear() >= 2099 ? 'De por vida' : _asDate(en));
      var ls = hasX ? '<span class="al-ls' + (_alDays(x.last) >= 14 ? ' old' : '') + '">' + _alAgo(x.last) + '</span>' : '<span class="al-ls">' + (s.discord_id ? 'Conectado' : '—') + '</span>';
      var wa = _alWa(s);
      return '<div class="as-row" onclick="viewStudentProfile(\'' + s.id + '\')">' +
        '<div class="as-who">' + _asAv(s) + '<div style="min-width:0;"><div class="as-nm">' + _mkEsc(s.full_name || 'Sin nombre') + '</div><div class="as-em">' + _mkEsc(s.email || '') + (s.country ? ' · ' + _mkEsc(s.country) : '') + '</div></div></div>' +
        '<div class="as-c-plan"><div class="as-tx">' + _mkEsc(_planName(s)) + '</div>' + (liveAct ? '<div class="as-sub">+ En vivo hasta ' + _asDate(liveEn) + '</div>' : '') + '</div>' +
        '<div><span class="as-st ' + stt.k + '"><i></i>' + stt.t + '</span></div>' +
        '<div class="al-c-ls">' + ls + '</div>' +
        '<div class="al-c-end as-tx" style="color:var(--c-text2);">' + vence + '</div>' +
        (wa ? '<a class="al-wa" href="' + wa + '" target="_blank" rel="noopener" title="Escribir por WhatsApp" onclick="event.stopPropagation()">' + AL_IC.wa + '</a>' : '<span class="al-wa off">' + AL_IC.wa + '</span>') +
        '<div class="as-go">' + AS_IC.go + '</div></div>';
    }).join('') +
    (!q && data.length > 25 && !_al.more ? '<div class="as-more"><button onclick="_renderStudents(window._allStudents, true)">Ver todos (' + data.length + ')</button></div>' : '') +
  '</div>';
}

function viewStudentProfile(id) {
  _injectWhopStyles(); _alCss();
  var cached = (window._allStudents || []).find(function(s) { return s.id === id; });
  var isAdm = cProfile && cProfile.role === 'admin';
  Promise.all([_fetchStudent(id), isAdm ? sb.rpc('admin_alumno', { p_id: id }).then(function(r) { return (r && r.data) || null; }, function() { return null; }) : null]).then(function(res) {
    var p = res[0], X = res[1];
    if (!p) return tst('No se encontró el perfil', 1);
    if (cached) p = Object.assign({}, cached, p);
    var today = new Date(), stt = _asState(p), since = p.created_at || p.membership_start;
    var active = p.membership_end && new Date(p.membership_end) > today;
    var liveActive = p.live_end && new Date(p.live_end) > today;
    var plan = _planName(p), xl = _al.x[p.id] || {};
    var age = p.age || (p.date_of_birth ? (function() { var b = new Date(p.date_of_birth), a = today.getFullYear() - b.getFullYear(); if (today.getMonth() < b.getMonth() || (today.getMonth() === b.getMonth() && today.getDate() < b.getDate())) a--; return a; })() : null);
    var nm = encodeURIComponent(p.full_name || 'Alumno');
    var phone = p.phone ? (p.phone_prefix ? '+' + String(p.phone_prefix).replace(/\D/g, '') + ' ' : '') + p.phone : '';
    var wa = _alWa(p);
    var endTxt = function(d) { if (!d) return 'Sin plan'; d = new Date(d); return d.getFullYear() >= 2099 ? 'De por vida' : _asDate(d); };
    var ends = [p.membership_end, p.live_end].filter(function(d) { return d && new Date(d) > today; }).sort();
    var lastDay = X && X.days && X.days.length ? X.days[X.days.length - 1] : xl.last;
    var paid = X ? (X.orders || []).reduce(function(t, o) { return t + Number(o.total || 0); }, 0) : xl.paid;

    // Resumen: actividad de las últimas 5 semanas, avance del curso, journal y compras
    var resumen = '';
    if (X) {
      var lp = X.lessons_total ? Math.round(X.lessons / X.lessons_total * 100) : 0;
      var pn = {}; (window._allPlans || []).forEach(function(pl) { pn[pl.id] = pl.name; });
      resumen =
        '<div class="al-sec"><div class="al-st">Avance del curso</div><div class="al-pr"><div class="bar"><i style="width:' + lp + '%"></i></div><span>' + X.lessons + ' de ' + X.lessons_total + ' lecciones</span></div></div>' +
        '<div class="al-sec al-g"><div><b>' + X.total_days + '</b><small>Días en la página</small></div><div><b>' + X.journal + '</b><small>' + (X.journal === 1 ? 'Cuenta en journal' : 'Cuentas en journal') + '</small></div><div><b>' + X.mtgs + '</b><small>' + (X.mtgs === 1 ? 'Reunión 1-1' : 'Reuniones 1-1') + '</small></div></div>' +
        '<div class="al-sec"><div class="al-st">Compras' + ((X.orders || []).length ? '<i>' + _alMoney(paid) + ' en total</i>' : '') + '</div>' + ((X.orders || []).length ? '<div class="al-ob">' + X.orders.map(function(o) {
          var it = (o.items || [])[0] || {}, name = it.name || pn[it.plan_id] || it.plan_id || 'Compra';
          return '<div class="al-or"><div><b>' + _mkEsc(name) + '</b><small>' + _asDate(new Date(o.at)) + '</small></div><b>' + _alMoney(o.total) + '</b></div>'; }).join('') + '</div>'
          : '<div class="al-e">Todavía no ha comprado en la página.</div>') + '</div>';
    }
    var accesos =
      _afToggle('stud-clases-toggle', 'Clases', p.membership_end ? 'Plan actual: ' + _mkEsc(plan) : 'Sin plan asignado', active, 'toggleStudentClases(\'' + p.id + '\',this.checked)') +
      _afToggle('stud-live-toggle', 'Sesiones en vivo', 'Activar aparte del plan', liveActive, 'toggleStudentLive(\'' + p.id + '\',this.checked)') +
      _afToggle('stud-1on1-toggle', 'Reuniones 1-1', 'Activar aparte del plan', !!p.access_1on1, 'toggleStudent1on1(\'' + p.id + '\',this.checked)') +
      (p.role === 'admin' || !isAdm ? '' : _afToggle('stud-staff-toggle', 'Miembro del Staff', 'Acceso al admin según Permisos de Staff', p.role === 'staff', 'toggleStudentStaff(\'' + p.id + '\',this.checked)')) +
      '<div class="cb-adm" id="cb-adm"></div>';
    var datos = [['Edad', age ? age + ' años' : '—'], ['País', _mkEsc(p.country || '—')], ['Teléfono', phone ? _mkEsc(phone) : '—'],
      ['Experiencia', _mkEsc(p.trading_experience || '—')], ['Discord', p.discord_id ? 'Conectado' : 'No conectado'], ['Alumno desde', since ? _asDate(new Date(since)) : '—']];
    var bDel = _staffCan('delete_students') ? '<div class="afa-dz" data-id="' + p.id + '"><div><b>Eliminar alumno</b><small>Borra su cuenta, compras y progreso. No se puede deshacer.</small></div><button class="afa-dzb" onclick="_afDelAsk(this)">Eliminar</button></div>' : '';
    var notas = '<div class="al-nt"><textarea id="al-notes" placeholder="Qué hablaron, qué le interesa, objeciones, cuándo volver a escribirle...">' + _mkEsc((X && X.notes) || p.notes || '') + '</textarea><p id="al-notes-st">Solo tú ves estas notas. Se guardan solas.</p></div>';

    var tabs = (X ? [['res', 'Resumen']] : []).concat([['acc', 'Accesos']], isAdm ? [['nt', 'Notas']] : [], [['dat', 'Datos']], p.bio ? [['bio', 'Sobre el alumno']] : []);
    var ov = _afOpen('afa al-f',
      '<div class="afa-cv"></div><div class="afa-hd">' + _asAv(p) + '<div class="afa-nm">' + _mkEsc(p.full_name || 'Sin nombre') + '</div>' +
        '<div class="al-meta">' + _mkEsc(p.email || '') + (p.country ? ' · ' + _mkEsc(p.country) : '') + '</div><span class="as-st ' + stt.k + '"><i></i>' + stt.t + '</span>' +
        '<div class="al-qa">' + (wa ? '<a class="wa" href="' + wa + '" target="_blank" rel="noopener">' + AL_IC.wa + 'WhatsApp</a>' : '') +
'</div></div>' +
      '<div class="al-k"><div><b>' + _mkEsc(plan) + '</b><small>Plan</small></div><div><b>' + (ends.length ? endTxt(ends[ends.length - 1]) : 'Sin plan') + '</b><small>Vence</small></div>' +
        '<div><b>' + (X || xl.last !== undefined ? _alAgo(lastDay) : '—') + '</b><small>Último ingreso</small></div></div>' +
      '<div class="wp-subtabs">' + tabs.map(function(t, i) { return '<button class="wp-subtab-btn' + (i ? '' : ' active') + '" onclick="_afaTab(this,\'' + t[0] + '\')">' + t[1] + '</button>'; }).join('') + '</div>' +
      '<div class="afa-bd">' +
        (X ? '<div class="afa-pn" data-k="res">' + resumen + '</div>' : '') +
        '<div class="afa-pn" data-k="acc"' + (X ? ' style="display:none"' : '') + '>' + accesos + '</div>' +
        (isAdm ? '<div class="afa-pn" data-k="nt" style="display:none">' + notas + '</div>' : '') +
        '<div class="afa-pn" data-k="dat" style="display:none"><div class="af-dl">' + datos.map(function(d) { return '<div><span>' + d[0] + '</span><b>' + d[1] + '</b></div>'; }).join('') + '</div>' + bDel + '</div>' +
        (p.bio ? '<div class="afa-pn af-bio" data-k="bio" style="display:none">' + _mkEsc(p.bio) + '</div>' : '') +
      '</div>' +
      '<div class="afa-ft"><button class="af-b gh" onclick="openRecordingModal(\'' + p.id + '\',\'' + nm + '\')">' + AS_IC.rec + 'Subir grabación</button>' +
        '<button class="af-b pri" onclick="openScheduleModal(\'' + p.id + '\',\'' + nm + '\')">' + AS_IC.cal + 'Programar 1-1</button></div>');
    _tabInk(ov.querySelector('.wp-subtabs'));
    if (typeof _cbAdm === 'function') _cbAdm(p);
    var ta = ov.querySelector('#al-notes'), tmr = null;
    if (ta) ta.addEventListener('input', function() {
      clearTimeout(tmr); var stEl = ov.querySelector('#al-notes-st'); stEl.textContent = 'Guardando...';
      tmr = setTimeout(function() { _updateStudent(p.id, { notes: ta.value }).then(function(r) { stEl.textContent = r && r.error ? 'No se pudo guardar. Intenta de nuevo.' : 'Guardado.'; }); }, 700);
    });
  });
}
