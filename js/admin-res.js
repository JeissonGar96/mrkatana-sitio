// Admin > Resumen: cómo va la página y a quién escribirle hoy para cerrar ventas.
// Una sola consulta liviana (admin_resumen) cada vez que se abre o se cambia el período.
var _rs = { days: 30, d: null, lead: 'new' };
var RS_LEADS = [
  ['new', 'Nuevos sin comprar', 'Se registraron y todavía no compran'],
  ['hot', 'Gratis muy activos', 'Entraron 3 días o más este mes sin plan de pago'],
  ['kairus', 'Prueba de Kairus', 'Su prueba termina o terminó esta semana'],
  ['exp', 'Por vencer', 'Su plan vence en los próximos 30 días'],
  ['cuotas', 'Cuotas', 'Planes de pago con cuota en los próximos 7 días'],
  ['carts', 'Pago sin terminar', 'Empezaron a pagar y no terminaron']
];
var RS_WA = {
  new: 'Hola {n}, soy Jeisson de Mr Katana. Vi que creaste tu cuenta, ¿cómo te va con la plataforma? ¿Te ayudo con algo?',
  hot: 'Hola {n}, soy Jeisson de Mr Katana. Vi que estás entrando seguido a la plataforma, ¿te gustaría que hablemos de cómo llevar tu trading al siguiente nivel?',
  kairus: 'Hola {n}, soy Jeisson de Mr Katana. ¿Qué tal te fue con la prueba de Kairus?',
  exp: 'Hola {n}, soy Jeisson de Mr Katana. Tu plan vence pronto, ¿quieres que lo renovemos?',
  cuotas: 'Hola {n}, soy Jeisson de Mr Katana. Te escribo por la próxima cuota de tu plan.',
  carts: 'Hola {n}, soy Jeisson de Mr Katana. Vi que intentaste hacer un pago, ¿tuviste algún problema? Te ayudo.'
};
var RS_SRC = { instagram: 'Instagram', tiktok: 'TikTok', youtube: 'YouTube', facebook: 'Facebook', google: 'Google', whatsapp: 'WhatsApp', directo: 'Directo', otro: 'Otros sitios' };
function _rsCss() {
  if (document.getElementById('rs-css')) return;
  var st = document.createElement('style'); st.id = 'rs-css';
  st.textContent =
    '.rs-top{display:flex;align-items:center;justify-content:space-between;gap:12px;margin:0 0 14px;}' +
    '.rs-top h3{margin:0;font-size:1rem;font-weight:700;color:var(--c-text);}.rs-top p{margin:2px 0 0;font-size:.78rem;color:var(--c-muted);}' +
    '.rs-seg{display:inline-flex;background:rgba(var(--c-ov),.05);border:1px solid var(--k-line);border-radius:10px;padding:3px;flex-shrink:0;}' +
    '.rs-seg button{background:none;border:0;color:var(--c-muted);font:600 .76rem inherit;font-family:inherit;padding:6px 12px;border-radius:7px;cursor:pointer;}' +
    '.rs-seg button.on{background:var(--c-card);color:var(--c-text);box-shadow:0 1px 3px rgba(0,0,0,.18);}' +
    '.rs-k{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px;margin-bottom:14px;}' +
    '.rs-kc{background:var(--c-card);border:1px solid var(--k-line);border-radius:16px;padding:16px 18px;}' +
    '.rs-kc span{display:block;font-size:.72rem;color:var(--c-muted);}' +
    '.rs-kc b{display:block;font-size:1.6rem;font-weight:700;letter-spacing:-.6px;color:var(--c-text);margin:6px 0 2px;}' +
    '.rs-kc em{font-style:normal;font-size:.72rem;color:var(--c-muted);}.rs-kc em.up{color:#3fb27f;}.rs-kc em.dn{color:#d9776b;}' +
    '.rs-g{display:grid;grid-template-columns:minmax(0,1.6fr) minmax(0,1fr);gap:14px;margin-bottom:14px;}' +
    '.rs-c{background:var(--c-card);border:1px solid var(--k-line);border-radius:18px;padding:20px;min-width:0;}' +
    '.rs-t{font-size:.64rem;letter-spacing:1.2px;text-transform:uppercase;color:var(--c-muted);margin:0 0 14px;display:flex;justify-content:space-between;gap:8px;}' +
    '.rs-t i{font-style:normal;letter-spacing:0;text-transform:none;font-size:.72rem;}' +
    '.rs-f{display:grid;grid-template-columns:120px minmax(0,1fr) 92px;align-items:center;gap:12px;margin-bottom:12px;font-size:.82rem;color:var(--c-text2);}' +
    '.rs-f .bar{height:28px;border-radius:7px;background:rgba(var(--c-ov),.05);overflow:hidden;}' +
    '.rs-f .bar i{display:block;height:100%;border-radius:7px;background:rgba(var(--c-ov),.16);}' +
    '.rs-f:last-child .bar i{background:rgb(var(--c-btn));}' +
    '.rs-f b{color:var(--c-text);font-size:.95rem;}.rs-f small{color:var(--c-muted);font-size:.72rem;margin-left:4px;}' +
    '.rs-mix{height:10px;border-radius:6px;overflow:hidden;display:flex;background:rgba(var(--c-ov),.07);margin:4px 0 16px;}' +
    '.rs-mix i{display:block;height:100%;}' +
    '.rs-ml{display:flex;justify-content:space-between;align-items:center;padding:9px 0;border-top:1px solid var(--k-line);font-size:.82rem;color:var(--c-text2);}' +
    '.rs-ml u{display:inline-block;width:8px;height:8px;border-radius:50%;margin-right:8px;text-decoration:none;}.rs-ml b{color:var(--c-text);}' +
    '.rs-ch{display:flex;align-items:flex-end;gap:3px;height:120px;padding-top:6px;}' +
    '.rs-ch div{flex:1;height:100%;display:flex;flex-direction:column;justify-content:flex-end;position:relative;min-width:0;}' +
    '.rs-ch .v{background:rgba(var(--c-ov),.13);border-radius:3px 3px 0 0;min-height:2px;}' +
    '.rs-ch .s{position:absolute;left:50%;width:6px;height:6px;margin-left:-3px;border-radius:50%;background:rgb(var(--c-btn));}' +
    '.rs-ax{display:flex;justify-content:space-between;font-size:.66rem;color:var(--c-muted);margin-top:6px;}' +
    '.rs-lg{display:flex;gap:16px;font-size:.72rem;color:var(--c-muted);}.rs-lg u{display:inline-block;width:8px;height:8px;border-radius:2px;margin-right:6px;text-decoration:none;}' +
    '.rs-tabs{display:flex;gap:2px;overflow-x:auto;scrollbar-width:none;border-bottom:1px solid var(--k-line);margin:0 -20px 4px;padding:0 14px;}.rs-tabs::-webkit-scrollbar{display:none;}' +
    '.rs-tabs button{background:none;border:0;border-bottom:2px solid transparent;color:var(--c-muted);font:600 .78rem inherit;font-family:inherit;padding:10px 10px;cursor:pointer;white-space:nowrap;}' +
    '.rs-tabs button span{font-weight:500;margin-left:5px;opacity:.75;}.rs-tabs button.on{color:var(--c-text);border-bottom-color:var(--sl);}' +
    '.rs-why{font-size:.76rem;color:var(--c-muted);margin:10px 0 4px;}' +
    '.rs-row{display:grid;grid-template-columns:36px minmax(0,1fr) auto 38px;gap:12px;align-items:center;padding:11px 0;border-bottom:1px solid var(--k-line);cursor:pointer;}' +
    '.rs-row:last-child{border-bottom:0;}.rs-row:hover .rs-nm{color:var(--sl);}' +
    '.rs-av{width:36px;height:36px;border-radius:50%;background:rgba(var(--c-ov),.08);display:flex;align-items:center;justify-content:center;font-size:.74rem;font-weight:700;color:var(--c-text2);}' +
    '.rs-av{overflow:hidden;}.rs-av img{width:100%;height:100%;object-fit:cover;display:block;}' +
    '.rs-nm{font-size:.86rem;font-weight:600;color:var(--c-text);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}' +
    '.rs-sub{font-size:.74rem;color:var(--c-muted);margin-top:2px;}.rs-dt{font-size:.74rem;color:var(--c-muted);text-align:right;white-space:nowrap;}' +
    '.rs-wa{width:36px;height:36px;border-radius:10px;border:1px solid var(--k-line);display:flex;align-items:center;justify-content:center;color:var(--c-text2);}' +
    '.rs-wa:hover{color:#3fb27f;border-color:#3fb27f;}.rs-wa.off{opacity:.3;pointer-events:none;}' +
    '.rs-src{display:grid;grid-template-columns:96px minmax(0,1fr) 40px;gap:10px;align-items:center;font-size:.8rem;color:var(--c-text2);margin-bottom:10px;}' +
    '.rs-src .bar{height:8px;border-radius:5px;background:rgba(var(--c-ov),.06);overflow:hidden;}.rs-src .bar i{display:block;height:100%;background:rgba(var(--c-ov),.22);border-radius:5px;}' +
    '.rs-src:first-of-type .bar i{background:rgb(var(--c-btn));}.rs-src b{text-align:right;color:var(--c-text);}' +
    '.adm-sub{display:flex;gap:2px;border-bottom:1px solid var(--k-line);margin:0 0 18px;overflow-x:auto;scrollbar-width:none;}.adm-sub::-webkit-scrollbar{display:none;}' +
    '.adm-sub .wp-subtab-btn{background:none;border:none;border-bottom:2px solid transparent;color:var(--c-muted);padding:10px 16px;font-size:.82rem;font-weight:600;font-family:inherit;cursor:pointer;white-space:nowrap;transition:color .15s,border-color .15s;}' +
    '.adm-sub .wp-subtab-btn.active{color:var(--c-text);border-bottom-color:var(--sl);}' +
    '.rs-e{font-size:.8rem;color:var(--c-muted);padding:18px 0;text-align:center;line-height:1.5;}' +
    '.rs-g.rs-g2{grid-template-columns:minmax(0,1fr) minmax(0,1fr);}' +
    '@media(max-width:1000px){.rs-g,.rs-g.rs-g2{grid-template-columns:minmax(0,1fr);}}' +
    '@media(max-width:640px){.rs-k{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;}.rs-kc{padding:14px;}.rs-kc b{font-size:1.35rem;}' +
    '.rs-t i{display:none;}.rs-top{flex-direction:column;align-items:flex-start;}.rs-f{grid-template-columns:96px minmax(0,1fr) 70px;gap:8px;}.rs-c{padding:16px;}.rs-tabs{margin:0 -16px 4px;}' +
    '.rs-row{grid-template-columns:32px minmax(0,1fr) 36px;}.rs-dt{display:none;}.rs-av{width:32px;height:32px;}}';
  document.head.appendChild(st);
}
function _rsN(n) { n = Number(n) || 0; return n.toLocaleString('es-EC'); }
function _rsMoney(n) { n = Number(n) || 0; return '$' + n.toLocaleString('es-EC', { maximumFractionDigits: 0 }); }
function _rsDelta(a, b, money) {
  a = Number(a) || 0; b = Number(b) || 0;
  if (!b) return a ? '<em class="up">Nuevo en este período</em>' : '<em>Sin datos del período anterior</em>';
  var p = Math.round((a - b) / b * 100);
  if (p > 300) return '<em class="up">Antes: ' + (money ? _rsMoney(b) : _rsN(b)) + '</em>';
  return '<em class="' + (p > 0 ? 'up' : p < 0 ? 'dn' : '') + '">' + (p > 0 ? '+' : '') + p + '% vs. período anterior</em>';
}
function _rsAgo(iso) {
  if (!iso) return '';
  var d = Math.round((Date.now() - new Date(iso)) / 86400000);
  if (d < -1) return 'en ' + (-d) + ' días'; if (d === -1) return 'mañana'; if (d === 0) return 'hoy'; if (d === 1) return 'ayer';
  return 'hace ' + d + ' días';
}
function _rsIni(n) { return String(n || '?').trim().split(/\s+/).slice(0, 2).map(function(w) { return w.charAt(0).toUpperCase(); }).join(''); }
function rAdmRes() {
  var c = document.getElementById('a-res'); if (!c) return;
  _rsCss();
  c.innerHTML = '<div class="rs-top"><div><h3>Cómo va tu página</h3><p>Visitas, registros, ventas y a quién escribirle hoy</p></div>' +
    '<div class="rs-seg" id="rs-seg">' + [[7, '7 días'], [30, '30 días'], [90, '90 días']].map(function(o) {
      return '<button data-d="' + o[0] + '" class="' + (o[0] === _rs.days ? 'on' : '') + '">' + o[1] + '</button>'; }).join('') + '</div></div>' +
    '<div id="rs-body"><div class="rs-k">' + [0, 1, 2, 3].map(function() { return '<div class="rs-kc"><span><i class="mk-skel" style="display:inline-block;width:70px;height:10px;"></i></span><b><i class="mk-skel" style="display:inline-block;width:60px;height:22px;"></i></b></div>'; }).join('') + '</div></div>';
  c.querySelectorAll('#rs-seg button').forEach(function(b) {
    b.onclick = function() { _rs.days = +b.getAttribute('data-d'); c.querySelectorAll('#rs-seg button').forEach(function(x) { x.classList.toggle('on', x === b); }); _rsLoad(); };
  });
  _rsLoad();
}
function _rsLoad() {
  sb.rpc('admin_resumen', { p_days: _rs.days }).then(function(r) {
    var box = document.getElementById('rs-body'); if (!box) return;
    if (!r || r.error || !r.data) { box.innerHTML = '<div class="rs-c"><div class="rs-e">No se pudo cargar el resumen. ' + (r && r.error && /admin_resumen/.test(r.error.message || '') ? 'Falta aplicar el SQL del Resumen.' : 'Intenta de nuevo en un momento.') + '</div></div>'; return; }
    _rs.d = r.data; _rsDraw();
  }, function() {});
}
function _rsDraw() {
  var box = document.getElementById('rs-body'), d = _rs.d; if (!box || !d) return;
  var k = d.kpi || {}, f = d.funnel || {}, m = d.mix || {};
  var kc = function(lbl, val, dl) { return '<div class="rs-kc"><span>' + lbl + '</span><b>' + val + '</b>' + dl + '</div>'; };
  var html = '<div class="rs-k">' +
    kc('Visitas a la página', _rsN(k.visits), _rsDelta(k.visits, k.visits_prev)) +
    kc('Cuentas nuevas', _rsN(k.signups), _rsDelta(k.signups, k.signups_prev)) +
    kc('Personas que entraron', _rsN(k.active), _rsDelta(k.active, k.active_prev)) +
    kc('Ventas en la página', _rsMoney(k.sales), '<em>' + _rsN(k.sales_n) + (k.sales_n == 1 ? ' compra' : ' compras') + ' · ' + _rsDelta(k.sales, k.sales_prev, 1).replace(/<\/?em[^>]*>/g, '') + '</em>') +
    '</div>';
  // Embudo
  var fv = Math.max(f.visits || 0, f.signups || 0, 1);
  var step = function(lbl, n, base) { var pct = Math.round((n || 0) / fv * 100); var cv = base ? Math.round((n || 0) / Math.max(base, 1) * 100) + '%' : '';
    return '<div class="rs-f"><span>' + lbl + '</span><div class="bar"><i style="width:' + Math.max(2, pct) + '%"></i></div><div><b>' + _rsN(n) + '</b>' + (cv ? '<small>' + cv + '</small>' : '') + '</div></div>'; };
  var free = Math.max(0, (m.total || 0) - (m.paid || 0));
  var mx = Math.max(m.total || 0, 1);
  html += '<div class="rs-g"><div class="rs-c"><div class="rs-t">Embudo de ventas<i>De cada visita, cuántos avanzan</i></div>' +
    step('Visitaron', f.visits) + step('Crearon cuenta', f.signups, f.visits) + step('Volvieron a entrar', f.back, f.signups) + step('Compraron', f.buyers, f.signups) + '</div>' +
    '<div class="rs-c"><div class="rs-t">Tus alumnos hoy<i>' + _rsN(m.total) + ' cuentas</i></div>' +
    '<div class="rs-mix"><i style="width:' + ((m.clases || 0) / mx * 100) + '%;background:rgb(var(--c-btn));"></i><i style="width:' + (Math.max(0, (m.paid || 0) - (m.clases || 0)) / mx * 100) + '%;background:var(--sl);"></i></div>' +
    '<div class="rs-ml"><span><u style="background:rgb(var(--c-btn))"></u>Con clases (Academia / Mentoría)</span><b>' + _rsN(m.clases) + '</b></div>' +
    '<div class="rs-ml"><span><u style="background:var(--sl)"></u>Con sesiones en vivo</span><b>' + _rsN(m.live) + '</b></div>' +
    '<div class="rs-ml"><span><u style="background:rgba(var(--c-ov),.18)"></u>Cuentas gratis</span><b>' + _rsN(free) + '</b></div></div></div>';
  // Gráfica por día
  var s = d.series || [], mv = Math.max.apply(null, s.map(function(x) { return Math.max(x.v || 0, x.a || 0); }).concat([1])), ms = Math.max.apply(null, s.map(function(x) { return x.s || 0; }).concat([1]));
  html += '<div class="rs-c" style="margin-bottom:14px;"><div class="rs-t">Día a día<span class="rs-lg"><span><u style="background:rgba(var(--c-ov),.2)"></u>Visitas</span><span><u style="background:rgb(var(--c-btn));border-radius:50%"></u>Cuentas nuevas</span></span></div>' +
    '<div class="rs-ch">' + s.map(function(x) {
      return '<div title="' + x.d + ' · ' + (x.v || 0) + ' visitas · ' + (x.s || 0) + ' cuentas nuevas · ' + (x.a || 0) + ' entraron"><i class="v" style="height:' + Math.round((x.v || 0) / mv * 100) + '%"></i>' +
        (x.s ? '<i class="s" style="bottom:' + Math.min(94, Math.round(x.s / ms * 90)) + '%"></i>' : '') + '</div>'; }).join('') + '</div>' +
    '<div class="rs-ax"><span>' + (s[0] ? _rsDay(s[0].d) : '') + '</span><span>Hoy</span></div></div>';
  // A quién escribirle
  var L = d.leads || {};
  html += '<div class="rs-c" style="margin-bottom:14px;"><div class="rs-t">Para cerrar ventas hoy<i>Toca una persona para ver su ficha</i></div>' +
    '<div class="rs-tabs">' + RS_LEADS.map(function(x) { return '<button data-k="' + x[0] + '" class="' + (x[0] === _rs.lead ? 'on' : '') + '">' + x[1] + '<span>' + ((L[x[0]] || []).length) + '</span></button>'; }).join('') + '</div>' +
    '<div id="rs-leads"></div></div>';
  // De dónde vienen
  var src = d.sources || [], tv = src.reduce(function(t, x) { return t + x.n; }, 0) || 1;
  var codes = d.codes || [];
  html += '<div class="rs-g rs-g2"><div class="rs-c"><div class="rs-t">De dónde llegan las visitas</div>' +
    (src.length ? src.slice(0, 7).map(function(x) { return '<div class="rs-src"><span>' + _mkEsc(RS_SRC[x.src] || x.src) + '</span><div class="bar"><i style="width:' + Math.round(x.n / tv * 100) + '%"></i></div><b>' + Math.round(x.n / tv * 100) + '%</b></div>'; }).join('')
      : '<div class="rs-e">Las visitas se empiezan a contar desde hoy.<br>En unos días verás de dónde llega tu gente.</div>') + '</div>' +
    '<div class="rs-c"><div class="rs-t">Ventas por código</div>' +
    (codes.length ? codes.map(function(x) { return '<div class="rs-ml" style="border-top:0;border-bottom:1px solid var(--k-line);"><span>' + _mkEsc(x.k) + ' <span style="color:var(--c-muted);">· ' + x.n + (x.n == 1 ? ' venta' : ' ventas') + '</span></span><b>' + _rsMoney(x.t) + '</b></div>'; }).join('')
      : '<div class="rs-e">No hubo ventas en la página en este período.<br>Las ventas por llamada no aparecen aquí.</div>') + '</div></div>';
  box.innerHTML = html;
  box.querySelectorAll('.rs-tabs button').forEach(function(b) {
    b.onclick = function() { _rs.lead = b.getAttribute('data-k'); box.querySelectorAll('.rs-tabs button').forEach(function(x) { x.classList.toggle('on', x === b); }); _rsLeads(); };
  });
  _rsLeads();
}
function _rsDay(iso) { var p = String(iso).split('-'); return +p[2] + ' ' + ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'][+p[1] - 1]; }
function _rsLeads() {
  var w = document.getElementById('rs-leads'); if (!w || !_rs.d) return;
  var k = _rs.lead, info = RS_LEADS.filter(function(x) { return x[0] === k; })[0], list = (_rs.d.leads || {})[k] || [];
  var sub = function(x) {
    if (k === 'new') return 'Se registró ' + _rsAgo(x.at) + ' · entró ' + (x.days || 0) + (x.days == 1 ? ' día' : ' días');
    if (k === 'hot') return 'Entró ' + x.days + ' días este mes · última vez ' + _rsAgo(x.last);
    if (k === 'kairus') return new Date(x.at) > new Date() ? 'Su prueba termina ' + _rsAgo(x.at) : 'Su prueba terminó ' + _rsAgo(x.at);
    if (k === 'exp') return (x.k === 'live' ? 'Sesiones en vivo' : 'Clases') + ' · vence ' + _rsAgo(x.at);
    if (k === 'cuotas') return 'Cuota ' + (new Date(x.at) < new Date() ? 'atrasada desde ' : 'vence ') + _rsAgo(x.at) + ' · faltan ' + _rsMoney(x.due);
    if (k === 'carts') return 'Intentó pagar ' + _rsMoney(x.due) + ' ' + _rsAgo(x.at);
    return '';
  };
  var wa = function(x) {
    var ph = String((x.pp || '') + (x.ph || '')).replace(/\D/g, '');
    if (ph.length < 8) return '<span class="rs-wa off" title="Sin teléfono">' + MK_IC.wa + '</span>';
    var first = String(x.n || '').trim().split(/\s+/)[0] || '';
    return '<a class="rs-wa" title="Escribir por WhatsApp" target="_blank" rel="noopener" onclick="event.stopPropagation()" href="https://wa.me/' + ph + '?text=' + encodeURIComponent(RS_WA[k].replace('{n}', first)) + '">' + MK_IC.wa + '</a>';
  };
  w.innerHTML = '<div class="rs-why">' + info[2] + '</div>' + (list.length ? list.map(function(x) {
    return '<div class="rs-row"' + (x.id ? ' onclick="viewStudentProfile(\'' + x.id + '\')"' : '') + '><div class="rs-av">' + (x.av ? '<img src="' + _mkEsc(x.av) + '" alt="" loading="lazy">' : _mkEsc(_rsIni(x.n))) + '</div>' +
      '<div style="min-width:0;"><div class="rs-nm">' + _mkEsc(x.n || 'Sin nombre') + '</div><div class="rs-sub">' + sub(x) + '</div></div>' +
      '<div class="rs-dt">' + (x.at || x.last ? _rsDay(String(x.at || x.last).slice(0, 10)) : '') + '</div>' + wa(x) + '</div>';
  }).join('') : '<div class="rs-e">Nadie en esta lista por ahora.</div>');
}
