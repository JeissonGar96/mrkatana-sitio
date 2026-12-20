// Admin > Comunicación (Avisos y Anuncios) y Sitio: mismo estilo que el resto del Admin.
// Reemplaza rAdmAvisos/_avDraw/_avList y rAdmAds; envuelve _mkAdForm. Los envíos y guardados usan las mismas funciones de app.html.
var _CM_TR = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6"/></svg>';
function _cmCss() {
  if (typeof _plCss === 'function') _plCss();
  if (document.getElementById('cm-css')) return;
  var st = document.createElement('style'); st.id = 'cm-css';
  st.textContent =
    '.av-g{display:grid;grid-template-columns:1.1fr .9fr;gap:24px;}@media(max-width:860px){.av-g{grid-template-columns:1fr;}}' +
    '.av-l{display:block;margin:0 0 7px;}' +
    '.av-in{width:100%;box-sizing:border-box;border:1px solid var(--k-line);background:var(--c-bg);padding:11px 13px;font:inherit;font-size:.86rem;color:var(--c-text);margin-bottom:14px;outline:none;}' +
    '.av-in:focus{border-color:rgba(var(--c-acc),.6);}textarea.av-in{height:96px;resize:vertical;line-height:1.5;}' +
    '.av-seg{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:14px;}.av-seg button{border:1px solid var(--k-line);background:none;font:inherit;font-size:.8rem;color:var(--c-text2);cursor:pointer;}' +
    '.av-seg button.on{color:var(--c-text);}' +
    '.av-prv{border:1px solid var(--k-line);border-radius:14px;padding:6px 0;background:var(--c-bg);}.av-prv .nt-it{border:0;}' +
    '.av-t{font-size:.64rem;letter-spacing:1.2px;text-transform:uppercase;color:var(--c-muted);margin:0 0 8px;}' +
    '#a-avisos .av-card{background:var(--c-card);border:1px solid var(--k-line);border-radius:18px;padding:22px;box-shadow:var(--k-sh);margin-bottom:18px;}' +
    '#a-avisos .av-in{border-radius:12px;}' +
    '#a-avisos .av-l{font-size:.76rem;font-weight:600;color:var(--c-text2);}' +
    '#a-avisos .av-seg button{border-radius:30px;padding:8px 16px;font-weight:600;}' +
    '#a-avisos .av-seg button.on{background:rgba(var(--c-ov),.09);border-color:rgba(var(--c-ov),.22);}' +
    '.av-op{display:flex;align-items:center;justify-content:space-between;gap:14px;padding:11px 0;border-top:1px solid var(--k-line);font-size:.84rem;color:var(--c-text);}' +
    '.av-op small{display:block;font-size:.72rem;color:var(--c-muted);margin-top:2px;line-height:1.4;}' +
    '#av-cks{margin:4px 0 14px;border-bottom:1px solid var(--k-line);}' +
    '#a-avisos .av-t{font-size:.64rem;font-weight:700;}' +
    '.cm-once{display:grid;gap:18px;}.cm-once>div{border-top:1px solid var(--k-line);padding-top:16px;}.cm-once>div:first-child{border-top:0;padding-top:0;}' +
    '.cm-once b{display:block;font-size:.88rem;color:var(--c-text);margin-bottom:4px;}.cm-once p{font-size:.8rem;color:var(--c-muted);line-height:1.5;margin:0 0 12px;}' +
    '.cm-once .bt{display:flex;gap:8px;flex-wrap:wrap;}.cm-once .r{font-size:.76rem;color:var(--c-muted);margin-top:8px;}' +
    '.cm-once input[type=file]{font-size:.78rem;color:var(--c-text2);margin-bottom:10px;}' +
    '.ad-th{width:72px;height:44px;border-radius:10px;background:#fff;display:flex;align-items:center;justify-content:center;overflow:hidden;}' +
    '.ad-th img{width:100%;height:100%;object-fit:cover;}.ad-th img.lg{width:auto;height:auto;max-width:86%;max-height:76%;object-fit:contain;}' +
    '.ad-row{grid-template-columns:auto 1fr 90px 44px 34px;}' +
    '.ad-ck{text-align:right;font-size:.8rem;color:var(--c-text2);white-space:nowrap;}.ad-ck b{color:var(--c-text);font-weight:700;}' +
    '#ad-form{display:none;}#ad-form.open{display:block;}' +
    '#ad-form label{text-transform:none !important;letter-spacing:0 !important;font-size:.76rem !important;font-weight:600;color:var(--c-text2) !important;margin:12px 0 6px !important;}' +
    '#ad-form .fi{border-radius:12px;}' +
    // Botones redondos en Comunicación y Sitio, como el resto de la página
    '.sec-admin .abtn2,.sec-admin .hm-btn,.sec-admin .ap-ghost,.sec-admin .ap-pr,.sec-admin .av-btn{border-radius:30px !important;}' +
    '.sec-admin .ap-pr{padding:8px 16px 8px 10px;}.sec-admin .hm-mv button{border-radius:50%;}' +
    '.sec-admin .ap-pr i{border-radius:50%;overflow:hidden;}' +
    // Interruptores de Página de inicio con el mismo look que el resto (antes salían como casillas si no se abría otra pestaña primero)
    '#a-home .wp-toggle{position:relative;display:inline-block;width:38px;height:22px;flex-shrink:0;cursor:pointer;}#a-home .wp-toggle input{opacity:0;width:0;height:0;position:absolute;}' +
    '#a-home .wp-toggle-track{position:absolute;inset:0;background:rgba(var(--c-ov),.15);border-radius:11px;transition:background .2s;}' +
    '#a-home .wp-toggle-track:before{content:"";position:absolute;width:16px;height:16px;left:3px;top:3px;background:#fff;border-radius:50%;transition:transform .2s;}' +
    '#a-home .wp-toggle input:checked + .wp-toggle-track{background:rgb(var(--c-acc));}#a-home .wp-toggle input:checked + .wp-toggle-track:before{transform:translateX(16px);}' +
    '.sec-admin input[type=file]::file-selector-button{border:1px solid var(--k-line);background:none;color:var(--c-text2);border-radius:30px;padding:7px 14px;margin-right:10px;font:inherit;font-weight:600;font-size:.78rem;cursor:pointer;}' +
    // Apariencia: título arriba como en las demás pestañas
    '#a-apar .ap-intro{font-size:.78rem;color:var(--c-muted);line-height:1.45;max-width:620px;}' +
    '#a-apar .ap-intro::before{content:"Apariencia";display:block;font-size:1rem;font-weight:700;color:var(--c-text);margin-bottom:3px;}' +
    '@media(max-width:860px){#a-avisos .av-card{padding:16px;}#av-once summary span+span{display:none;}.ad-th{width:56px;height:36px;}.ad-ck,.ad-top{display:none !important;}.ad-row{grid-template-columns:auto 1fr 44px 34px;}' +
    '.sec-admin .hm-acts{width:100%;flex-wrap:wrap;}.sec-admin .hm-acts .hm-btn{flex:1;justify-content:center;}}';
  document.head.appendChild(st);
}

// ── AVISOS ──
function rAdmAvisos() {
  var box = document.getElementById('a-avisos'); if (!box) return;
  _cmCss();
  var adm = cProfile && cProfile.role === 'admin';
  var gh = 'class="pl-btn o"';
  box.innerHTML =
    '<div class="pl-top"><div class="pl-h"><b>Avisos</b><small>Mensajes que les llegan a la campana, al celular y, si quieres, al correo.</small></div></div>' +
    '<div class="av-card"><div class="av-g"><div>' +
    '<label class="av-l">Título</label><input id="av-ti" class="av-in" maxlength="80" placeholder="Ej: Cambio de horario del en vivo" oninput="_avPrev()">' +
    '<label class="av-l">Mensaje</label><textarea id="av-bo" class="av-in" maxlength="400" placeholder="Escribe el aviso" oninput="_avPrev()"></textarea>' +
    '<label class="av-l">Para</label><div class="av-seg" id="av-seg"></div>' +
    '<div id="av-cks"></div>' +
    '<button class="pl-btn" style="width:100%;justify-content:center;" id="av-go" onclick="_avSend()">Enviar aviso</button>' +
    '</div><div><div class="av-t">Así le llega</div><div class="av-prv" id="av-prv"></div></div></div></div>' +
    '<div class="pl-sec">Enviados</div><div class="pl-list" id="av-list"><div class="pl-e">Cargando...</div></div>' +
    (adm ? '<details class="pl-more" id="av-once"><summary><span>Envíos de una sola vez</span><span style="color:var(--c-muted);">Lanzamiento, contactos de Wix, promo Navidad</span></summary><div class="pl-in cm-once">' +
      '<div><b>Correo de lanzamiento</b><p>Le llega a todos los registrados para invitarlos a la plataforma nueva. Primero mándate una prueba. El envío a todos se puede hacer una sola vez.</p>' +
      '<div class="bt"><button ' + gh + ' onclick="_avLaunch(true,this)">Enviarme una prueba</button><button class="pl-btn" onclick="_avLaunch(false,this)">Enviar a todos (una vez)</button></div><div class="r" id="av-lres"></div></div>' +
      '<div><b>Contactos antiguos de Wix</b><p>Sube el CSV que exportaste de Wix. A cada contacto se le crea una cuenta gratis y le llega un correo para crear su contraseña. Los que ya tienen cuenta se saltan solos. Se puede enviar una sola vez.</p>' +
      '<input type="file" accept=".csv,text/csv" onchange="_avWixFile(this)">' +
      '<div class="bt"><button ' + gh + ' onclick="_avLaunch(true,this,1)">Enviarme una prueba</button><button class="pl-btn" onclick="_avLaunch(false,this,1)">Enviar a contactos antiguos</button></div><div class="r" id="av-wres"></div></div>' +
      '<div><b>Promo Navidad: 50% en la Mentoría</b><p>Ahora se maneja desde Comunicación &gt; Correos (se envía sola cada día). Esto queda solo por si necesitas mandar a mano.</p>' +
      '<div class="bt"><button ' + gh + ' onclick="_avPromo(true,this)">Enviarme una prueba</button><button class="pl-btn" onclick="_avPromo(false,this)">Enviar (máx. 90 hoy)</button></div><div class="r" id="av-pres"></div></div>' +
    '</div></details>' : '');
  var once = document.getElementById('av-once');
  if (once) once.addEventListener('toggle', function() { if (once.open && !once.dataset.ld) { once.dataset.ld = 1; _avPromo(null); } });
  _avDraw(); _avPrev(); _avList();
}
function _avDraw() {
  var sg = document.getElementById('av-seg'); if (!sg) return;
  sg.innerHTML = AV_SEG.map(function(x) { return '<button type="button" class="' + (_av.seg === x[0] ? 'on' : '') + '" onclick="_av.seg=\'' + x[0] + '\';_avDraw()">' + x[1] + '</button>'; }).join('');
  var op = function(k, t, s) { return '<div class="av-op"><div>' + t + (s ? '<small>' + s + '</small>' : '') + '</div><button type="button" class="aj2-t' + (_av[k] ? ' on' : '') + '" aria-label="' + t + '" onclick="_av.' + k + '=!_av.' + k + ';_avDraw()"></button></div>'; };
  document.getElementById('av-cks').innerHTML = op('ban', 'Mostrar arriba en Inicio') + op('push', 'Enviar al celular') +
    op('mail', 'Enviar también por correo', _av.mail ? 'El plan gratis de correos permite 100 al día. Úsalo para avisos importantes.' : '');
}
function _avList() {
  var el = document.getElementById('av-list'); if (!el) return;
  sb.from('notifications').select('id, title, segment, banner, created_at').eq('kind', 'news').order('created_at', { ascending: false }).limit(20).then(function(r) {
    var L = r.data || [], nm = {}; AV_SEG.forEach(function(x) { nm[x[0]] = x[1]; });
    el.innerHTML = L.length ? L.map(function(n) {
      return '<div class="pl-row" style="grid-template-columns:1fr auto 34px;"><div><div class="pl-n">' + _mkEsc(n.title) + '</div><div class="pl-s">' + _mkEsc(nm[n.segment] || n.segment || '') + (n.banner ? ' · En Inicio' : '') + '</div></div>' +
        '<span style="font-size:.78rem;color:var(--c-muted);white-space:nowrap;">' + _ntAgo(n.created_at) + '</span>' +
        '<button class="pl-ib bad" title="Borrar" onclick="_avDel(\'' + n.id + '\')">' + _CM_TR + '</button></div>';
    }).join('') : '<div class="pl-e">Todavía no has enviado avisos.</div>';
  });
}

// ── ANUNCIOS ──
var _adNew = false;
function rAdmAds() {
  var c = document.getElementById('a-ads'); if (!c) return;
  _cmCss();
  c.innerHTML = '<div class="pl-e">Cargando...</div>';
  sb.from('ads').select('*').order('sort_order').then(function(r) {
    if (r.error) { c.innerHTML = '<div class="pl-e">Aún no se ha creado la tabla de anuncios.</div>'; return; }
    var ads = r.data || [], act = ads.filter(function(a) { return a.active; }).length;
    var clk = ads.reduce(function(t, a) { return t + (a.clicks || 0); }, 0);
    var top = ads.slice().sort(function(a, b) { return (b.clicks || 0) - (a.clicks || 0); })[0];
    var rows = ads.length ? ads.map(function(a) {
      var th = a.banner_url ? '<img src="' + _mkEsc(a.banner_url) + '" alt="">' : a.image_url ? '<img class="lg" src="' + _mkEsc(a.image_url) + '" alt="">' : '';
      return '<div class="pl-row c ad-row" data-id="' + a.id + '" data-act="edit">' +
        '<div class="ad-th">' + th + '</div>' +
        '<div><div class="pl-n">' + _mkEsc(a.title) + '</div><div class="pl-s">' + _mkEsc(a.tag || '') + ' · orden ' + (a.sort_order || 0) + '<span class="pl-mo" style="display:none;">' + (a.clicks || 0) + ' clics</span></div></div>' +
        '<div class="ad-ck"><b>' + (a.clicks || 0) + '</b> clics</div>' +
        '<div class="pl-sw"><button class="aj2-t' + (a.active ? ' on' : '') + '" data-act="toggle" data-id="' + a.id + '" title="' + (a.active ? 'Activo' : 'Pausado') + '"></button></div>' +
        '<button class="pl-ib bad" data-act="del" data-id="' + a.id + '" title="Eliminar">' + _CM_TR + '</button></div>';
    }).join('') : '<div class="pl-e">Todavía no hay anuncios. Crea el primero.</div>';
    c.innerHTML =
      '<div class="pl-top"><div class="pl-h"><b>Anuncios</b><small>Se muestran en el carrusel de arriba del Inicio de cada alumno. Toca uno para editarlo.</small></div>' +
      '<button class="pl-btn" id="ad-new">+ Nuevo anuncio</button></div>' +
      '<div class="pl-sts"><div class="pl-st"><b>' + act + '</b><small>Activos</small></div><div class="pl-st"><b>' + clk + '</b><small>Clics en total</small></div>' +
      (top && top.clicks ? '<div class="pl-st ad-top" style="min-width:180px;"><b style="font-size:.92rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + _mkEsc(top.title) + '</b><small>El que más clics tiene</small></div>' : '') + '</div>' +
      '<div class="pl-form" id="ad-form"></div>' +
      '<div class="pl-list">' + rows + '</div>';
    document.getElementById('ad-new').addEventListener('click', function() { _adNew = true; _mkAdForm(null); });
    c.querySelectorAll('[data-act]').forEach(function(b) {
      var a = ads.filter(function(x) { return String(x.id) === b.dataset.id; })[0];
      b.addEventListener('click', function(e) {
        e.stopPropagation();
        if (b.dataset.act === 'toggle') { b.classList.toggle('on'); sb.from('ads').update({ active: !a.active }).eq('id', a.id).then(rAdmAds); }
        else if (b.dataset.act === 'del') { if (confirm('¿Eliminar el anuncio "' + a.title + '"?')) sb.from('ads').delete().eq('id', a.id).then(rAdmAds); }
        else { _adNew = false; _mkAdForm(a); }
      });
    });
    _adNew = false;
  });
}
(function() {
  var o = window._mkAdForm;
  if (typeof o !== 'function') return;
  window._mkAdForm = function(a) {
    var f = document.getElementById('ad-form'); if (!f) return;
    // Sin anuncio y sin tocar "+ Nuevo anuncio" = cerrar el formulario
    if (!a && !_adNew) { f.classList.remove('open'); f.innerHTML = ''; var nb = document.getElementById('ad-new'); if (nb) nb.style.visibility = ''; return; }
    _adNew = false;
    f.classList.add('open');
    o(a);
    var nb2 = document.getElementById('ad-new'); if (nb2) nb2.style.visibility = 'hidden';
    var sv = document.getElementById('ad-save');
    if (sv && !document.getElementById('ad-cancel')) {
      var x = document.createElement('button'); x.className = 'abtn2'; x.id = 'ad-cancel'; x.textContent = 'Cancelar';
      x.setAttribute('style', 'background:transparent !important;color:var(--c-text2) !important;border:1px solid var(--c-line) !important;');
      x.addEventListener('click', function() { _mkAdForm(null); });
      sv.parentNode.appendChild(x);
    }
    f.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };
})();

// Sitio (Apariencia y Página de inicio): solo estilo, se aplica al abrir el Admin
(function() { if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', _cmCss); else _cmCss(); })();
