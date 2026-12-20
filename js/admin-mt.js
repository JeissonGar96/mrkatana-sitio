// Admin > Reuniones 1-1 (rediseño 2026-12-20): resumen arriba, próximas agrupadas por día con foto,
// pasadas con asistencia y estado, grabaciones solo de quien tiene (buscando aparecen todos).
// Reemplaza rAdm1on1, swA1on1, _rA1List y _rAdm1on1Rec de app.html (este archivo carga después).
var MT_IC = {
  edit: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 013 3L7 19l-4 1 1-4z"/></svg>',
  del: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/></svg>',
  chev: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>',
  play: '<svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><polygon points="6,4 20,12 6,20"/></svg>',
  ext: '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M8 7h9v9"/></svg>'
};
function _mtCss() {
  if (document.getElementById('mt-css')) return;
  var st = document.createElement('style'); st.id = 'mt-css';
  st.textContent =
    '.mt-sts{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;margin-bottom:18px;}' +
    '.mt-st{padding:14px 16px;border:1px solid var(--k-line);border-radius:14px;background:var(--c-card);min-width:0;}' +
    '.mt-st b{display:block;font-size:1.25rem;font-weight:700;color:var(--c-text);}.mt-st small{font-size:.74rem;color:var(--c-muted);}' +
    '.mt-bar{display:flex;gap:10px;align-items:center;margin:0 0 18px;}' +
    '.mt-q{flex:1;min-width:0;height:44px;border-radius:12px;border:1px solid var(--k-line);background:var(--c-card);color:var(--c-text);font:400 .88rem inherit;font-family:inherit;padding:0 14px;box-sizing:border-box;outline:none;}' +
    '.mt-q:focus{border-color:var(--c-muted);}' +
    '.mt-btn{height:44px;padding:0 18px;border-radius:12px;border:0;background:rgb(var(--c-btn));color:#fff;font:700 .82rem inherit;font-family:inherit;cursor:pointer;white-space:nowrap;}' +
    '.mt-day{font-size:.64rem;font-weight:700;letter-spacing:1.3px;text-transform:uppercase;color:var(--c-muted);margin:4px 2px 10px;}' +
    '.mt-list{background:var(--c-card);border:1px solid var(--k-line);border-radius:18px;overflow:hidden;margin-bottom:18px;}' +
    '.mt-row{display:grid;grid-template-columns:70px minmax(0,1.6fr) minmax(0,1fr) 130px 170px;gap:14px;align-items:center;padding:12px 20px;border-bottom:1px solid var(--k-line);min-height:52px;}' +
    '.mt-row:last-child{border-bottom:0;}' +
    '.mt-row.p{grid-template-columns:minmax(0,1.6fr) minmax(0,.8fr) 120px 150px 200px;}' +
    '.mt-tm b{display:block;font-size:1rem;font-weight:700;color:var(--c-text);}.mt-tm small{font-size:.72rem;color:var(--c-muted);}' +
    '.mt-who{display:flex;align-items:center;gap:12px;min-width:0;}.mt-who .as-av{width:40px;height:40px;}' +
    '.mt-who div{min-width:0;}.mt-n{font-weight:600;font-size:.88rem;color:var(--c-text);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}' +
    '.mt-s{font-size:.75rem;color:var(--c-muted);margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}' +
    '.mt-c{font-size:.8rem;color:var(--c-text2);white-space:nowrap;}.mt-c a{color:var(--c-text2);text-decoration:none;display:inline-flex;align-items:center;gap:4px;}.mt-c a:hover{color:var(--c-text);}' +
    '.mt-dot{display:inline-flex;align-items:center;gap:7px;font-size:.8rem;color:var(--c-text2);white-space:nowrap;}.mt-dot i{width:7px;height:7px;border-radius:50%;background:var(--c-muted);flex-shrink:0;}' +
    '.mt-dot.ok i{background:rgb(var(--c-ok));}.mt-dot.soon{color:var(--c-text);}.mt-dot.soon i{background:rgb(var(--c-acc));}' +
    '.mt-acts{display:flex;gap:6px;justify-content:flex-end;align-items:center;}' +
    '.mt-go{height:34px;padding:0 14px;border-radius:10px;border:0;background:rgb(var(--c-btn));color:#fff;font:700 .76rem inherit;font-family:inherit;cursor:pointer;}' +
    '.mt-go.o{background:none;border:1px solid var(--k-line);color:var(--c-text2);font-weight:600;}.mt-go.o:hover{color:var(--c-text);border-color:var(--c-muted);}' +
    '.mt-ib{width:34px;height:34px;border-radius:10px;border:1px solid var(--k-line);background:none;color:var(--c-text2);display:inline-flex;align-items:center;justify-content:center;cursor:pointer;flex-shrink:0;}' +
    '.mt-ib:hover{color:var(--c-text);border-color:var(--c-muted);}.mt-ib.bad:hover{color:rgb(var(--c-bad));border-color:rgb(var(--c-bad));}' +
    '.mt-sel{height:34px;border-radius:10px;border:1px solid var(--k-line);background:transparent;color:var(--c-text);font:500 .8rem inherit;font-family:inherit;padding:0 10px;cursor:pointer;width:100%;}' +
    '.mt-auto{font-size:.66rem;color:var(--c-muted);margin-top:3px;}' +
    '.mt-e{padding:34px 20px;text-align:center;font-size:.84rem;color:var(--c-muted);}' +
    '.mt-more{display:flex;align-items:center;gap:12px;justify-content:center;margin:-4px 0 18px;font-size:.76rem;color:var(--c-muted);}' +
    '.mt-note{font-size:.74rem;color:var(--c-muted);margin:-6px 2px 0;}' +
    // Grabaciones
    '.mt-rh{display:flex;align-items:center;gap:12px;padding:12px 20px;cursor:pointer;border-bottom:1px solid var(--k-line);min-height:52px;}' +
    '.mt-rh:hover{background:rgba(var(--c-ov),.025);}.mt-rg:last-child .mt-rh{border-bottom:0;}.mt-rg.open .mt-rh{border-bottom:1px solid var(--k-line);}' +
    '.mt-rh .mt-who{flex:1;}.mt-rh .mt-ch{color:var(--c-muted);transition:transform .2s;display:flex;}.mt-rg.open .mt-ch{transform:rotate(180deg);}' +
    '.mt-rb{display:none;padding:4px 20px 8px 72px;border-bottom:1px solid var(--k-line);}.mt-rg.open .mt-rb{display:block;}' +
    '.mt-rv{display:flex;align-items:center;gap:12px;padding:10px 0;border-bottom:1px solid var(--k-line);}.mt-rv:last-child{border-bottom:0;}' +
    '.mt-pl{width:30px;height:30px;border-radius:9px;border:1px solid var(--k-line);display:flex;align-items:center;justify-content:center;color:var(--c-text2);flex-shrink:0;}' +
    '.mt-rv>div{flex:1;min-width:0;}' +
    '#sch-modal .wp-header-icon,#edit-mtg-modal .wp-header-icon,#recording-modal .wp-header-icon,#adm-rec-edit-modal .wp-header-icon{display:none;}#sch-modal .wp-title,#edit-mtg-modal .wp-title,#recording-modal .wp-title,#adm-rec-edit-modal .wp-title{text-transform:none;font-family:inherit;letter-spacing:0;color:var(--c-text);}#sch-modal .wp-label,#edit-mtg-modal .wp-label,#recording-modal .wp-label,#adm-rec-edit-modal .wp-label{text-transform:none;letter-spacing:0;font-size:.76rem;font-weight:600;color:var(--c-text2);}#sch-modal .wp-btn-primary,#edit-mtg-modal .wp-btn-primary,#recording-modal .wp-btn-primary,#adm-rec-edit-modal .wp-btn-primary{background:rgb(var(--c-btn));color:#fff;}' +
    '.mt-pk{display:flex;align-items:center;gap:10px;padding:10px 12px;border-radius:12px;cursor:pointer;}.mt-pk:hover{background:rgba(var(--c-ov),.05);}.mt-pk .mt-who{flex:1;}.mt-pk .mt-ch{color:var(--c-muted);display:flex;}' +
    '@media(max-width:860px){.mt-sts{grid-template-columns:repeat(2,minmax(0,1fr));}.mt-st{padding:12px 14px;}.mt-st b{font-size:1.1rem;}' +
    '.mt-bar{flex-wrap:wrap;}.mt-bar .mt-btn{width:100%;}' +
    '.mt-row,.mt-row.p{grid-template-columns:minmax(0,1fr) auto;gap:8px 12px;padding:12px 14px;}' +
    '.mt-row .x{display:none;}.mt-row .mt-tm{grid-column:2;grid-row:1;text-align:right;}.mt-row .mt-who{grid-column:1;grid-row:1;}' +
    '.mt-row .mt-ss{grid-column:2;grid-row:1;width:132px;}.mt-row .mt-acts{grid-column:1 / -1;justify-content:flex-start;}.mt-row .mt-acts .mt-sp{flex:1;}' +
    '.mt-rh{padding:12px 14px;}.mt-rb{padding:4px 14px 8px;}}';
  document.head.appendChild(st);
}
function _mtAv(m) { var p = m.profiles || {}; return _asAv({ full_name: p.full_name || 'Alumno', avatar_url: p.avatar_url }); }
function _mtDayKey(d) { return d.getFullYear() + '-' + d.getMonth() + '-' + d.getDate(); }
function _mtDayName(d) {
  var t = new Date(), m = new Date(); m.setDate(t.getDate() + 1);
  if (_mtDayKey(d) === _mtDayKey(t)) return 'Hoy';
  if (_mtDayKey(d) === _mtDayKey(m)) return 'Mañana';
  return d.toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long' });
}
function _mtHr(d) { return d.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' }); }

function rAdm1on1() {
  var c = document.getElementById('a-1on1'); if (!c) return;
  _injectWhopStyles(); _mtCss();
  c.innerHTML =
    '<div id="mt-sts"></div>' +
    '<div class="wp-subtabs a1-tabs">' +
      '<button class="wp-subtab-btn" data-a1="up">Próximas <i id="a1-n-up"></i></button>' +
      '<button class="wp-subtab-btn" data-a1="past">Pasadas <i id="a1-n-past"></i></button>' +
      '<button class="wp-subtab-btn" data-a1="rec">Grabaciones</button>' +
    '</div>' +
    '<div class="mt-bar"><input class="mt-q" id="a1-q" placeholder="Buscar alumno o tema"><button class="mt-btn" id="mt-new" onclick="openSchModal()">+ Programar reunión</button></div>' +
    '<div id="a1on1-list"><div class="mt-list"><div class="mt-e"><span class="spin"></span></div></div></div>' +
    '<div id="a1on1-rec" style="display:none;"></div>';
  c.querySelectorAll('[data-a1]').forEach(function(b) { b.addEventListener('click', function() { swA1on1(b.dataset.a1); }); });
  document.getElementById('a1-q').addEventListener('input', function() {
    _a1Shown = 10;
    if (_a1Tab === 'rec') _mtRecDraw(); else _rA1List();
  });
  swA1on1(_a1Tab === 'rec' ? 'up' : _a1Tab);
}
function swA1on1(tab) {
  _a1Tab = tab;
  document.querySelectorAll('[data-a1]').forEach(function(b) { b.classList.toggle('active', b.dataset.a1 === tab); });
  _tabInk(document.querySelector('.a1-tabs'));
  _a1Shown = 10;
  var l = document.getElementById('a1on1-list'), r = document.getElementById('a1on1-rec'), q = document.getElementById('a1-q'), nb = document.getElementById('mt-new');
  if (l) l.style.display = tab === 'rec' ? 'none' : '';
  if (r) r.style.display = tab === 'rec' ? '' : 'none';
  if (q) { q.value = ''; q.placeholder = tab === 'rec' ? 'Buscar alumno para ver o subir grabaciones' : 'Buscar alumno o tema'; }
  if (nb) nb.style.display = tab === 'rec' ? 'none' : '';
  _tabFx(tab === 'rec' ? r : l);
  if (tab === 'rec') _rAdm1on1Rec(); else _rAdm1on1Load();
}

function _mtStats(up, past) {
  var box = document.getElementById('mt-sts'); if (!box) return;
  var now = Date.now(), wk = now + 7 * 864e5, m30 = now - 30 * 864e5;
  var week = up.filter(function(m) { return new Date(m.scheduled_at) <= wk; }).length;
  var last = past.filter(function(m) { return new Date(m.scheduled_at) >= m30 && (m.status === 'completed' || m.status === 'no_show'); });
  var ok = last.filter(function(m) { return m.status === 'completed'; }).length;
  var pend = past.filter(function(m) { return !m.status || m.status === 'scheduled'; }).length;
  box.innerHTML = '<div class="mt-sts">' +
    '<div class="mt-st"><b>' + up.length + '</b><small>Próximas</small></div>' +
    '<div class="mt-st"><b>' + week + '</b><small>En los próximos 7 días</small></div>' +
    '<div class="mt-st"><b>' + (last.length ? Math.round(ok / last.length * 100) + '%' : '—') + '</b><small>Asistencia (30 días)</small></div>' +
    '<div class="mt-st"><b>' + pend + '</b><small>Sin revisar</small></div></div>';
}

function _rA1List() {
  var el = document.getElementById('a1on1-list'); if (!el) return;
  _mtCss();
  var q = ((document.getElementById('a1-q') || {}).value || '').toLowerCase().trim();
  var up = [], past = [];
  _a1Data.forEach(function(m) { (_mtgDone(m) ? past : up).push(m); });
  up.sort(function(a, b) { return new Date(a.scheduled_at) - new Date(b.scheduled_at); });
  past.sort(function(a, b) { return new Date(b.scheduled_at) - new Date(a.scheduled_at); });
  _mtStats(up, past);
  var pend = past.filter(function(m) { return !m.status || m.status === 'scheduled'; }).length;
  var nu = document.getElementById('a1-n-up'); if (nu) nu.textContent = up.length || '';
  var np = document.getElementById('a1-n-past'); if (np) { np.textContent = pend || ''; np.className = pend ? 'warn' : ''; }
  _tabInk(document.querySelector('.a1-tabs'));
  var isPast = _a1Tab === 'past';
  var rows = (isPast ? past : up).filter(function(m) {
    return !q || ((m.profiles && m.profiles.full_name) || '').toLowerCase().indexOf(q) > -1 || (m.title || '').toLowerCase().indexOf(q) > -1;
  });
  if (!rows.length) {
    el.innerHTML = '<div class="mt-list"><div class="mt-e">' + (q ? 'Sin resultados para "' + _mkEsc(q) + '".' : isPast ? 'Aún no hay reuniones pasadas.' : 'No hay reuniones próximas. Usa "+ Programar reunión" para agendar una.') + '</div></div>';
    return;
  }
  var total = rows.length; rows = rows.slice(0, _a1Shown);
  var edit = function(m) { return '<button class="mt-ib" title="Editar" onclick="openEditMtgModal(\'' + m.id + '\',\'' + encodeURIComponent(m.title || 'Sesión 1-1') + '\',\'' + encodeURIComponent(m.meet_url || '') + '\',\'' + m.scheduled_at + '\')">' + MT_IC.edit + '</button>' +
    '<button class="mt-ib bad" title="Eliminar" onclick="delAdmMtg(\'' + m.id + '\')">' + MT_IC.del + '</button>'; };
  var call = function(m) { return _mtgInApp(m) ? 'En la app' : '<a href="' + _mkEsc(_mkSafeUrl(m.meet_url)) + '" target="_blank" rel="noopener">Link externo ' + MT_IC.ext + '</a>'; };
  var html = '';
  if (!isPast) {
    var groups = [], cur = null;
    rows.forEach(function(m) { var d = new Date(m.scheduled_at), k = _mtDayKey(d); if (!cur || cur.k !== k) { cur = { k: k, d: d, r: [] }; groups.push(cur); } cur.r.push(m); });
    groups.forEach(function(g) {
      html += '<div class="mt-day">' + _mtDayName(g.d) + '</div><div class="mt-list">' + g.r.map(function(m) {
        var d = new Date(m.scheduled_at), name = (m.profiles && m.profiles.full_name) || 'Alumno', inApp = _mtgInApp(m);
        var df = d - new Date(), D = Math.floor(df / 864e5), H = Math.floor(df % 864e5 / 36e5), M = Math.max(0, Math.floor(df % 36e5 / 6e4));
        var when = df <= 0 ? '<span class="mt-dot ok"><i></i>Ahora</span>' : '<span class="mt-dot' + (df < 36e5 ? ' soon' : '') + '"><i></i>En ' + (D > 0 ? D + (D === 1 ? ' día' : ' días') : H > 0 ? H + ' h ' + M + ' min' : M + ' min') + '</span>';
        var near = df < 15 * 6e4;
        if (m.fathom_summary) _mtgSum[m.id] = m;
        return '<div class="mt-row">' +
          '<div class="mt-tm"><b>' + _mtHr(d) + '</b></div>' +
          '<div class="mt-who">' + _mtAv(m) + '<div><div class="mt-n">' + _mkEsc(name) + '</div><div class="mt-s">' + _mkEsc(m.title || 'Sesión 1-1') + '</div></div></div>' +
          '<div class="mt-c x">' + call(m) + '</div>' +
          '<div class="x">' + when + '</div>' +
          '<div class="mt-acts">' + (inApp ? '<button class="mt-go' + (near ? '' : ' o') + '" data-a1join="' + _mkEsc(m.id) + '" data-t="' + _mkEsc(m.title || 'Sesión 1-1') + '" data-n="' + _mkEsc(name) + '">Entrar</button>' : '') + '<span class="mt-sp"></span>' + edit(m) + '</div></div>';
      }).join('') + '</div>';
    });
  } else {
    html += '<div class="mt-list">' + rows.map(function(m) {
      var d = new Date(m.scheduled_at), name = (m.profiles && m.profiles.full_name) || 'Alumno';
      if (m.fathom_summary) _mtgSum[m.id] = m;
      var st = _A1_ST[m.status] ? m.status : 'scheduled';
      var att = m.student_joined_at ? '<span class="mt-dot ok"><i></i>Entró ' + _mtHr(new Date(m.student_joined_at)) + '</span>' : '<span class="mt-dot"><i></i>No entró</span>';
      return '<div class="mt-row p">' +
        '<div class="mt-who">' + _mtAv(m) + '<div><div class="mt-n">' + _mkEsc(name) + '</div><div class="mt-s">' + _mkEsc(m.title || 'Sesión 1-1') + ' · ' + d.toLocaleDateString('es-ES', { day: 'numeric', month: 'short' }) + ', ' + _mtHr(d) + '</div></div></div>' +
        '<div class="mt-c x">' + call(m) + '</div>' +
        '<div class="x">' + att + '</div>' +
        '<div class="mt-ss"><select class="mt-sel a1-st" data-id="' + _mkEsc(m.id) + '">' + ['scheduled', 'completed', 'no_show', 'cancelled'].map(function(k) { return '<option value="' + k + '"' + (k === st ? ' selected' : '') + '>' + _A1_ST[k][0] + '</option>'; }).join('') + '</select>' + (m._auto ? '<div class="mt-auto">Marcada sola</div>' : '') + '</div>' +
        '<div class="mt-acts">' + (m.fathom_summary ? '<button class="mt-go o" onclick="openMtgSummary(\'' + _mkEsc(m.id) + '\')">Resumen</button>' : '') + '<span class="mt-sp"></span>' + edit(m) + '</div></div>';
    }).join('') + '</div>';
  }
  if (total > rows.length) html += '<div class="mt-more"><button class="mt-go o" id="a1-more">Ver más</button><span>Mostrando ' + rows.length + ' de ' + total + '</span></div>';
  if (isPast) html += '<div class="mt-note">Se marcan solas: Completada si el alumno entró y No asistió si no entró. Puedes cambiar el estado cuando quieras.</div>';
  el.innerHTML = html;
  var mb = document.getElementById('a1-more');
  if (mb) mb.addEventListener('click', function() { _a1Shown += 10; _rA1List(); });
  el.querySelectorAll('.a1-st').forEach(function(s) { s.addEventListener('change', function() { setMtgStatus(s.dataset.id, s.value); }); });
  el.querySelectorAll('[data-a1join]').forEach(function(b) { b.addEventListener('click', function() { _lvJoinRoom(b.dataset.a1join, b.dataset.t + ' · ' + b.dataset.n, { meeting: true }); }); });
}

// ── Grabaciones ──
var _mtRec = { st: [], by: {} };
function _rAdm1on1Rec() {
  var el = document.getElementById('a1on1-rec'); if (!el) return;
  _mtCss();
  el.innerHTML = '<div class="mt-list"><div class="mt-e"><span class="spin"></span></div></div>';
  Promise.all([
    _fetchAllStudents(),
    sb.from('recordings_1on1').select('id, student_id, title, video_url, description, recorded_at').order('recorded_at', { ascending: false }).then(function(r) { return r.data || []; })
  ]).then(function(res) {
    _mtRec.st = res[0] || []; _mtRec.by = {};
    res[1].forEach(function(r) { (_mtRec.by[r.student_id] = _mtRec.by[r.student_id] || []).push(r); });
    _mtRecDraw();
  });
}
function _mtRecDraw() {
  var el = document.getElementById('a1on1-rec'); if (!el) return;
  var q = ((document.getElementById('a1-q') || {}).value || '').toLowerCase().trim();
  var list = _mtRec.st.filter(function(s) { return q ? String(s.full_name || '').toLowerCase().indexOf(q) > -1 : (_mtRec.by[s.id] || []).length; });
  list.sort(function(a, b) { var ra = (_mtRec.by[a.id] || [])[0], rb = (_mtRec.by[b.id] || [])[0]; return (rb ? +new Date(rb.recorded_at) : 0) - (ra ? +new Date(ra.recorded_at) : 0); });
  var nRec = Object.keys(_mtRec.by).reduce(function(t, k) { return t + _mtRec.by[k].length; }, 0);
  if (!list.length) {
    el.innerHTML = '<div class="mt-list"><div class="mt-e">' + (q ? 'Sin alumnos con ese nombre.' : 'Todavía no hay grabaciones. Busca un alumno arriba para subirle una.') + '</div></div>';
    return;
  }
  el.innerHTML = (q ? '' : '<div class="mt-day">' + list.length + (list.length === 1 ? ' alumno' : ' alumnos') + ' · ' + nRec + (nRec === 1 ? ' grabación' : ' grabaciones') + '</div>') +
    '<div class="mt-list">' + list.map(function(s) {
      var recs = _mtRec.by[s.id] || [], nm = encodeURIComponent(s.full_name || 'Alumno');
      return '<div class="mt-rg">' +
        '<div class="mt-rh" onclick="this.parentNode.classList.toggle(\'open\')"><div class="mt-who">' + _asAv(s) + '<div><div class="mt-n">' + _mkEsc(s.full_name || 'Sin nombre') + '</div><div class="mt-s">' + (recs.length ? recs.length + (recs.length === 1 ? ' grabación · la última el ' : ' grabaciones · la última el ') + new Date(recs[0].recorded_at).toLocaleDateString('es-ES', { day: 'numeric', month: 'short' }) : 'Sin grabaciones') + '</div></div></div>' +
          '<button class="mt-go o" onclick="event.stopPropagation();openRecordingModal(\'' + s.id + '\',\'' + nm + '\')">+ Subir</button>' + (recs.length ? '<span class="mt-ch">' + MT_IC.chev + '</span>' : '') + '</div>' +
        (recs.length ? '<div class="mt-rb">' + recs.map(function(rec) {
          return '<div class="mt-rv" id="rec-row-' + rec.id + '"><span class="mt-pl">' + MT_IC.play + '</span><div><div class="mt-n" id="rec-title-disp-' + rec.id + '">' + _mkEsc(rec.title || 'Grabación') + '</div><div class="mt-s">' + new Date(rec.recorded_at).toLocaleDateString('es-ES', { day: 'numeric', month: 'short', year: 'numeric' }) + (rec.description ? ' · ' + _mkEsc(rec.description) : '') + '</div></div>' +
            '<button class="mt-ib" title="Editar" onclick="admEditRec(\'' + rec.id + '\',\'' + encodeURIComponent(rec.title || '') + '\',\'' + encodeURIComponent(rec.video_url || '') + '\',\'' + encodeURIComponent(rec.description || '') + '\',\'' + String(rec.recorded_at || '').slice(0, 10) + '\')">' + MT_IC.edit + '</button>' +
            '<button class="mt-ib bad" title="Eliminar" onclick="admDelRec(\'' + rec.id + '\',\'' + s.id + '\')">' + MT_IC.del + '</button></div>';
        }).join('') + '</div>' : '') + '</div>';
    }).join('') + '</div>';
}

// Selector de alumno al programar: con foto, plan y sin colores
function _renderSchModalList(students) {
  var listEl = document.getElementById('sch-modal-list'); if (!listEl) return;
  _mtCss();
  if (!students.length) { listEl.innerHTML = '<div class="mt-e">Sin resultados</div>'; return; }
  listEl.innerHTML = students.map(function(s) {
    var active = s.membership_end && new Date(s.membership_end) > new Date();
    return '<div class="mt-pk" onclick="schSelectStudent(\'' + s.id + '\',\'' + encodeURIComponent(s.full_name || 'Alumno') + '\',' + !!active + ')">' +
      '<div class="mt-who">' + _asAv(s) + '<div><div class="mt-n">' + _mkEsc(s.full_name || 'Sin nombre') + '</div><div class="mt-s">' + _mkEsc(typeof _planName === 'function' ? _planName(s) : (active ? 'Activo' : 'Sin plan')) + '</div></div></div>' +
      '<span class="mt-ch">' + MT_IC.chev.replace('m6 9 6 6 6-6', 'm9 6 6 6-6 6') + '</span></div>';
  }).join('');
}

// Mismo estilo en todo el Admin: pestañas internas como píldoras (igual que las de arriba) con fondo que se desliza,
// y botones redondeados como el resto de la página.
(function() {
  if (document.getElementById('adm-uni-css')) return;
  var st = document.createElement('style'); st.id = 'adm-uni-css';
  st.textContent =
    '.sec-admin .wp-subtabs,.sec-admin .adm-sub{border-bottom:0 !important;gap:8px !important;padding:2px 0 !important;margin-bottom:18px !important;}' +
    '.sec-admin .wp-subtab-btn{border:1px solid var(--k-line) !important;border-radius:30px !important;padding:8px 16px !important;background:transparent !important;color:var(--c-text2) !important;font-size:.82rem !important;font-weight:600 !important;font-family:inherit !important;position:relative;z-index:1;flex-shrink:0;}' +
    '.sec-admin .wp-subtab-btn:hover{color:var(--c-text) !important;}' +
    '.sec-admin .wp-subtab-btn.active{color:var(--c-text) !important;border-color:rgba(var(--c-ov),.22) !important;}' +
    '.sec-admin .wp-subtabs:not(.has-ink) .wp-subtab-btn.active,.sec-admin .adm-sub .wp-subtab-btn.active{background:rgba(var(--c-ov),.09) !important;}' +
    '.sec-admin .wp-subtabs.has-ink .wp-ink{border-bottom:0 !important;background:rgba(var(--c-ov),.09);border-radius:30px !important;z-index:0;}' +
    '.sec-admin .pl-btn,.sec-admin .mt-btn,.sec-admin .mt-go,.sec-admin .al-gmore button,.sec-admin #pp-new{border-radius:30px !important;}' +
    '.sec-admin .mt-btn,.sec-admin .pl-btn{height:40px;padding:0 20px;font-size:.84rem;}' +
    '.sec-admin .mt-ib,.sec-admin .pl-ib,.sec-admin .al-wa{border-radius:50% !important;}' +
    '.sec-admin .al-sort,.sec-admin .al-vw{border-radius:30px !important;}.sec-admin .al-vw button{border-radius:30px !important;}';
  document.head.appendChild(st);
})();
