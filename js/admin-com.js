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
    '.cm-ob h4{margin:0 40px 6px 0;font-size:1rem;}.cm-ob p{font-size:.82rem;color:var(--c-muted);line-height:1.5;margin:0 0 14px;}' +
    '.cm-ob .bt{display:flex;gap:8px;flex-wrap:wrap;}.cm-ob .r{font-size:.78rem;color:var(--c-muted);margin-top:10px;}.cm-ob input[type=file]{font-size:.78rem;color:var(--c-text2);margin-bottom:14px;}' +
    // Anuncios: tarjetas con la vista real
    '.ad-g{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px;}' +
    '.ad-c{background:var(--c-card);border:1px solid var(--k-line);border-radius:18px;overflow:hidden;cursor:pointer;box-shadow:var(--k-sh);transition:border-color .15s,transform .15s;}' +
    '.ad-c:hover{border-color:rgba(var(--c-ov),.2);transform:translateY(-1px);}.ad-c.off .ad-pv{opacity:.45;filter:grayscale(.6);}' +
    '.ad-pv{padding:12px 12px 0;}.ad-pv .mk-ads{zoom:.62;margin:0;pointer-events:none;}' +
    '.ad-ft{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:14px 16px;}' +
    '.ad-ph{display:flex;align-items:center;justify-content:center;min-height:150px;color:rgba(255,255,255,.7);font-size:.9rem;}' +
    // Editor
    '.ae-md .mk-modal-box{max-width:1000px;padding:24px;}.ae-md h4{margin:0 40px 18px 0;font-size:1.1rem;}' +
    '.ae-g{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.15fr);gap:26px;align-items:start;}' +
    '.ae-r{position:sticky;top:0;}.ae-t{font-size:.76rem;font-weight:600;color:var(--c-text2);margin-bottom:8px;}' +
    '.ae-pv .mk-ads{zoom:.8;margin:0;}.ae-n{font-size:.74rem;color:var(--c-muted);margin:10px 0 0;line-height:1.45;}' +
    '.ae-l{display:block;font-size:.76rem;font-weight:600;color:var(--c-text2);margin:14px 0 7px;}.ae-l:first-child{margin-top:0;}' +
    '.ae-in{width:100%;box-sizing:border-box;border:1px solid var(--k-line);background:var(--c-bg);border-radius:12px;padding:11px 13px;font:inherit;font-size:.86rem;color:var(--c-text);outline:none;}' +
    '.ae-in:focus{border-color:rgba(var(--c-acc),.6);}textarea.ae-in{resize:vertical;font-family:ui-monospace,Menlo,monospace;font-size:.75rem;}' +
    '.ae-seg{display:flex;flex-wrap:wrap;gap:8px;}.ae-seg button{border:1px solid var(--k-line);background:none;border-radius:30px;padding:8px 15px;font:inherit;font-size:.8rem;font-weight:600;color:var(--c-text2);cursor:pointer;}' +
    '.ae-seg button.on{background:rgba(var(--c-ov),.09);border-color:rgba(var(--c-ov),.22);color:var(--c-text);}' +
    '.ae-up{display:flex;align-items:center;gap:14px;border:1px dashed rgba(var(--c-ov),.2);border-radius:14px;padding:14px;cursor:pointer;font-size:.84rem;font-weight:600;color:var(--c-text);}' +
    '.ae-up:hover{border-color:rgba(var(--c-acc),.6);}.ae-up input{display:none;}.ae-up small{display:block;font-weight:400;font-size:.72rem;color:var(--c-muted);margin-top:2px;}' +
    '.ae-up img{width:120px;height:44px;object-fit:cover;border-radius:8px;flex-shrink:0;}.ae-up.lg img{width:64px;height:44px;object-fit:contain;background:#fff;padding:4px;box-sizing:border-box;}' +
    '.ae-code{margin-top:10px;}.ae-code summary{font-size:.76rem;color:var(--c-muted);cursor:pointer;margin-bottom:8px;}' +
    '.ae-foot{display:flex;justify-content:space-between;align-items:center;gap:10px;margin-top:22px;padding-top:16px;border-top:1px solid var(--k-line);flex-wrap:wrap;}.ae-foot>div{display:flex;gap:8px;}' +
    '.ae-foot .pl-btn{border-radius:30px;}.ae-del{background:none;border:0;color:var(--c-muted);font:inherit;font-size:.8rem;cursor:pointer;padding:0;}.ae-del:hover{color:rgb(var(--c-bad));}' +
    // Botones redondos en Comunicación y Sitio, como el resto de la página
    '.sec-admin .abtn2,.sec-admin .hm-btn,.sec-admin .ap-ghost,.sec-admin .ap-pr,.sec-admin .av-btn{border-radius:30px !important;}' +
    '.sec-admin .ap-pr{padding:8px 16px 8px 10px;}.sec-admin .hm-mv button{border-radius:50%;}' +
    '.sec-admin .ap-pr i{border-radius:50%;overflow:hidden;}' +
    // Interruptores de Página de inicio con el mismo look que el resto (antes salían como casillas si no se abría otra pestaña primero)
    '#a-home .wp-toggle{position:relative;display:inline-block;width:38px;height:22px;flex-shrink:0;cursor:pointer;}#a-home .wp-toggle input{opacity:0;width:0;height:0;position:absolute;}' +
    '#a-home .wp-toggle-track{position:absolute;inset:0;background:rgba(var(--c-ov),.15);border-radius:11px;transition:background .2s;}' +
    '#a-home .wp-toggle-track:before{content:"";position:absolute;width:16px;height:16px;left:3px;top:3px;background:#fff;border-radius:50%;transition:transform .2s;}' +
    '#a-home .wp-toggle input:checked + .wp-toggle-track{background:rgb(var(--c-acc));}#a-home .wp-toggle input:checked + .wp-toggle-track:before{transform:translateX(16px);}' +
    '.sec-admin input[type=file]::file-selector-button,.cm-ob input[type=file]::file-selector-button{border:1px solid var(--k-line);background:none;color:var(--c-text2);border-radius:30px;padding:7px 14px;margin-right:10px;font:inherit;font-weight:600;font-size:.78rem;cursor:pointer;}' +
    // Apariencia: título arriba como en las demás pestañas
    '#a-apar .ap-intro{font-size:.78rem;color:var(--c-muted);line-height:1.45;max-width:620px;}' +
    '#a-apar .ap-intro::before{content:"Apariencia";display:block;font-size:1rem;font-weight:700;color:var(--c-text);margin-bottom:3px;}' +
    '@media(max-width:860px){#a-avisos .av-card{padding:16px;}.ad-g{grid-template-columns:1fr;}.ad-pv .mk-ads{zoom:.5;}.ae-md .mk-modal-box{padding:18px;max-height:92vh;}.ae-g{grid-template-columns:1fr;gap:16px;}.ae-r{position:static;order:-1;}.ae-pv .mk-ads{zoom:.5;}.ae-foot>div{flex:1;}.ae-foot .pl-btn{flex:1;justify-content:center;}' +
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
    '';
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

// ── ANUNCIOS: tarjetas con la vista real del anuncio + editor en ventana con vista previa en vivo ──
var AD_TAGS = ['Broker recomendado', 'Empresa de fondeo', 'Promoción'];
function _cmAdHtml(a, logo, ban) {
  ban = ban != null ? ban : a.banner_url; logo = logo != null ? logo : a.image_url;
  if (a.mode === 'img' || (a.mode == null && ban)) {
    return '<div class="mk-ads"><div class="mk-ad mk-ad-img on">' + (ban ? '<img src="' + _mkEsc(ban) + '" alt="">' : '<div class="ad-ph">Aquí va tu banner (1200 × 300 px)</div>') + '</div></div>';
  }
  return '<div class="mk-ads"><div class="mk-ad on"><div style="flex:1;min-width:0;">' +
    (a.tag ? '<span class="mk-ad-tag">' + _mkEsc(a.tag) + '</span>' : '') +
    '<div class="mk-ad-tit">' + _mkEsc(a.title || 'Título del anuncio') + '</div>' +
    (a.subtitle ? '<div class="mk-ad-sub">' + _mkEsc(a.subtitle) + '</div>' : '') +
    '<span class="mk-ad-cta">' + _mkEsc(a.cta_text || 'Abrir cuenta') + ' →</span></div>' +
    (logo ? '<div class="mk-ad-logo"><img src="' + _mkEsc(logo) + '" alt=""></div>' : '') + '</div></div>';
}
var _adL = [];
function rAdmAds() {
  var c = document.getElementById('a-ads'); if (!c) return;
  _cmCss();
  c.innerHTML = '<div class="pl-e">Cargando...</div>';
  sb.from('ads').select('*').order('sort_order').then(function(r) {
    if (r.error) { c.innerHTML = '<div class="pl-e">Aún no se ha creado la tabla de anuncios.</div>'; return; }
    var ads = _adL = r.data || [], act = ads.filter(function(a) { return a.active; }).length;
    var clk = ads.reduce(function(t, a) { return t + (a.clicks || 0); }, 0);
    c.innerHTML =
      '<div class="pl-top"><div class="pl-h"><b>Anuncios</b><small>Se muestran en el carrusel de arriba del Inicio de cada alumno. Toca uno para editarlo.</small></div>' +
      '<button class="pl-btn" onclick="_adEd(null)">+ Nuevo anuncio</button></div>' +
      '<div class="pl-sts"><div class="pl-st"><b>' + act + '</b><small>Activos</small></div><div class="pl-st"><b>' + clk.toLocaleString('es') + '</b><small>Clics en total</small></div></div>' +
      (ads.length ? '<div class="ad-g">' + ads.map(function(a, i) {
        return '<div class="ad-c' + (a.active ? '' : ' off') + '" onclick="_adEd(' + i + ')"><div class="ad-pv">' + _cmAdHtml(a) + '</div>' +
          '<div class="ad-ft"><div style="min-width:0;"><div class="pl-n">' + _mkEsc(a.title) + '</div><div class="pl-s">' + _mkEsc(a.tag || '') + ' · ' + (a.clicks || 0) + ' clics' + (a.active ? '' : ' · Pausado') + '</div></div>' +
          '<button class="aj2-t' + (a.active ? ' on' : '') + '" title="' + (a.active ? 'Pausar' : 'Activar') + '" onclick="event.stopPropagation();_adTg(' + i + ',this)"></button></div></div>';
      }).join('') + '</div>' : '<div class="pl-list"><div class="pl-e">Todavía no hay anuncios. Crea el primero.</div></div>');
  });
}
function _adTg(i, b) { var a = _adL[i]; b.classList.toggle('on'); sb.from('ads').update({ active: !a.active }).eq('id', a.id).then(rAdmAds); }
var _ae = null;
function _adEd(i) {
  _cmCss();
  var a = i == null ? { tag: AD_TAGS[0], cta_text: 'Abrir cuenta', sort_order: _adL.length, active: true } : Object.assign({}, _adL[i]);
  a.mode = a.banner_url ? 'img' : 'text';
  _ae = { a: a, ban: a.banner_url || '', logo: a.image_url || '', banFile: null, logoFile: null };
  var md = document.createElement('div'); md.className = 'mk-modal ae-md'; md.id = 'ae-md';
  md.innerHTML = '<div class="mk-modal-box" role="dialog" aria-modal="true"><button class="mk-modal-x" aria-label="Cerrar">×</button>' +
    '<h4>' + (a.id ? 'Editar anuncio' : 'Nuevo anuncio') + '</h4><div class="ae-g"><div id="ae-f"></div>' +
    '<div class="ae-r"><div class="ae-t">Así lo ven los alumnos en Inicio</div><div class="ae-pv" id="ae-pv"></div>' +
    '<p class="ae-n">' + (a.id ? (a.clicks || 0) + ' clics desde que lo creaste.' : 'El anuncio aparece apenas lo guardes.') + '</p></div></div>' +
    '<div class="ae-foot">' + (a.id ? '<button class="ae-del" onclick="_adDel()">Eliminar anuncio</button>' : '<span></span>') +
    '<div><button class="pl-btn o" onclick="_adClose()">Cancelar</button><button class="pl-btn" id="ae-save" onclick="_adSave()">' + (a.id ? 'Guardar cambios' : 'Crear anuncio') + '</button></div></div></div>';
  md.addEventListener('click', function(e) { if (e.target === md || e.target.classList.contains('mk-modal-x')) _adClose(); });
  document.body.appendChild(md);
  _aeForm();
}
function _adClose() { var m = document.getElementById('ae-md'); if (m) m.remove(); _ae = null; }
function _aeForm() {
  var a = _ae.a, f = document.getElementById('ae-f'); if (!f) return;
  var img = a.mode === 'img';
  var inp = function(k, lbl, ph, max) { return '<label class="ae-l">' + lbl + '</label><input class="ae-in" data-k="' + k + '" maxlength="' + (max || 140) + '" placeholder="' + ph + '" value="' + _mkEsc(a[k] || '') + '" oninput="_ae.a[this.dataset.k]=this.value;_aePv()">'; };
  var drop = function(k, lbl, hint, url) { return '<label class="ae-l">' + lbl + '</label><label class="ae-up' + (url ? ' has' : '') + (k === 'logo' ? ' lg' : '') + '">' +
    (url ? '<img src="' + _mkEsc(url) + '" alt="">' : '') + '<span>' + (url ? 'Cambiar imagen' : 'Subir imagen') + '<small>' + hint + '</small></span>' +
    '<input type="file" accept="image/*" onchange="_aeFile(\'' + k + '\',this)"></label>'; };
  f.innerHTML =
    '<label class="ae-l">Formato</label><div class="ae-seg">' + [['text', 'Texto y botón'], ['img', 'Solo imagen']].map(function(x) {
      return '<button type="button" class="' + (a.mode === x[0] ? 'on' : '') + '" onclick="_ae.a.mode=\'' + x[0] + '\';_aeForm()">' + x[1] + '</button>'; }).join('') + '</div>' +
    '<label class="ae-l">Tipo</label><div class="ae-seg">' + AD_TAGS.map(function(t) {
      return '<button type="button" class="' + (a.tag === t ? 'on' : '') + '" onclick="_ae.a.tag=\'' + t + '\';_aeForm()">' + t + '</button>'; }).join('') + '</div>' +
    (img ? drop('ban', 'Banner', 'Recomendado 1200 × 300 px', _ae.ban) +
      '<details class="ae-code"><summary>¿Te dieron un código HTML? (Exness, fondeo...)</summary><textarea class="ae-in" rows="3" placeholder="Pega aquí el código" oninput="_aeCode(this.value)"></textarea><div class="ae-n" id="ae-cmsg">Sacamos de ahí el enlace y la imagen solos.</div></details>' +
      inp('title', 'Nombre (solo lo ves tú)', 'Ej: Exness terminal', 90)
    : inp('title', 'Título', 'Abre tu cuenta con ... y opera desde $0 de comisión', 90) +
      inp('subtitle', 'Texto corto (opcional)', 'Bono exclusivo para alumnos de Mr Katana', 140) +
      inp('cta_text', 'Texto del botón', 'Abrir cuenta', 30) +
      drop('logo', 'Logo de la empresa', 'Se muestra a la derecha, en fondo blanco', _ae.logo)) +
    inp('url', 'Enlace (tu link de afiliado)', 'https://...', 500) +
    '<label class="ae-l">Posición en el carrusel</label><input class="ae-in" type="number" min="0" style="max-width:120px;" value="' + (a.sort_order || 0) + '" oninput="_ae.a.sort_order=parseInt(this.value,10)||0">';
  _aePv();
}
function _aePv() {
  var el = document.getElementById('ae-pv'); if (!el || !_ae) return;
  var a = _ae.a;
  el.innerHTML = _cmAdHtml({ mode: a.mode, tag: a.tag, title: a.title, subtitle: a.subtitle, cta_text: a.cta_text }, a.mode === 'img' ? '' : _ae.logo, a.mode === 'img' ? _ae.ban : '');
}
function _aeFile(k, inp) {
  var f = inp.files && inp.files[0]; if (!f) return;
  _ae[k + 'File'] = f; _ae[k] = URL.createObjectURL(f); _aeForm();
}
function _aeCode(code) {
  var msg = document.getElementById('ae-cmsg'); code = String(code || '').trim(); if (!code || !msg) return;
  var doc = new DOMParser().parseFromString(code, 'text/html');
  var lk = doc.querySelector('a[href]'), im = doc.querySelector('img[src]');
  var href = lk && /^https?:\/\//i.test(lk.getAttribute('href')) ? lk.getAttribute('href') : '';
  var src = im && /^https:\/\//i.test(im.getAttribute('src')) ? im.getAttribute('src') : '';
  if (href) { _ae.a.url = href; var u = document.querySelector('#ae-f [data-k=url]'); if (u) u.value = href; }
  if (src) { _ae.ban = src; _ae.banFile = null; var up = document.querySelector('#ae-f .ae-up'); if (up) { up.classList.add('has'); var im2 = up.querySelector('img'); if (!im2) { im2 = document.createElement('img'); up.insertBefore(im2, up.firstChild); } im2.src = src; } _aePv(); }
  msg.textContent = href && src ? 'Listo: encontramos el enlace y la imagen.' : 'No encontramos ' + (!href && !src ? 'ni el enlace ni la imagen' : !href ? 'el enlace' : 'la imagen') + '. Si el código trae "script" o "iframe", pide la versión de imagen o sube tú la imagen.';
}
async function _aeUp(file, pre) {
  var path = 'ads/' + pre + Date.now() + '.' + file.name.split('.').pop();
  var up = await sb.storage.from('course-images').upload(path, file, { upsert: true });
  if (up.error) throw up.error;
  return sb.storage.from('course-images').getPublicUrl(path).data.publicUrl;
}
async function _adSave() {
  var a = _ae.a, img = a.mode === 'img', btn = document.getElementById('ae-save');
  var title = String(a.title || '').trim(), url = String(a.url || '').trim();
  if (img && !_ae.ban) { tst('Sube la imagen del banner o pega el código', 1); return; }
  if (img && !title) title = 'Banner ' + a.tag;
  if (!title) { tst('Escribe el título', 1); return; }
  if (!/^https?:\/\//i.test(url)) { tst('El enlace debe empezar con https://', 1); return; }
  var lbl = btn.textContent; btn.disabled = true; btn.textContent = 'Guardando...';
  try {
    var logo = img ? (a.image_url || null) : (_ae.logoFile ? await _aeUp(_ae.logoFile, '') : (_ae.logo || null));
    var ban = img ? (_ae.banFile ? await _aeUp(_ae.banFile, 'banner-') : _ae.ban) : null;
    var p = { tag: a.tag, title: title, subtitle: img ? null : (String(a.subtitle || '').trim() || null), cta_text: String(a.cta_text || '').trim() || 'Abrir cuenta',
      url: url, image_url: logo, banner_url: ban, sort_order: a.sort_order || 0 };
    var r = await (a.id ? sb.from('ads').update(p).eq('id', a.id) : sb.from('ads').insert(Object.assign({ active: true }, p)));
    if (r.error) throw r.error;
    tst(a.id ? 'Anuncio actualizado' : 'Anuncio creado'); _adClose(); rAdmAds();
  } catch (e) { tst('No se pudo guardar: ' + (e.message || e), 1); btn.disabled = false; btn.textContent = lbl; }
}
function _adDel() {
  var a = _ae && _ae.a; if (!a || !a.id) return;
  if (!confirm('¿Eliminar el anuncio "' + a.title + '"?')) return;
  sb.from('ads').delete().eq('id', a.id).then(function(r) { if (r.error) tst('No se pudo eliminar', 1); else { tst('Anuncio eliminado'); _adClose(); rAdmAds(); } });
}

// ── CORREOS: los envíos de una sola vez (lanzamiento y contactos de Wix) viven aquí, no en Avisos ──
var CM_ONCE = {
  launch: ['Correo de lanzamiento', 'Le llega a todos los registrados para invitarlos a la plataforma nueva. Primero mándate una prueba. El envío a todos se puede hacer una sola vez (si ya se hizo, no se vuelve a mandar).'],
  wix: ['Contactos antiguos de Wix', 'Sube el CSV que exportaste de Wix. A cada contacto se le crea una cuenta gratis y le llega un correo para crear su contraseña. Los que ya tienen cuenta se saltan solos. Se puede enviar una sola vez.']
};
function _cmOnce(k) {
  var o = CM_ONCE[k], w = k === 'wix' ? 1 : 0;
  var md = document.createElement('div'); md.className = 'mk-modal';
  md.innerHTML = '<div class="mk-modal-box cm-ob" role="dialog" aria-modal="true"><button class="mk-modal-x" aria-label="Cerrar">×</button>' +
    '<h4>' + o[0] + '</h4><p>' + o[1] + '</p>' + (w ? '<input type="file" accept=".csv,text/csv" onchange="_avWixFile(this)">' : '') +
    '<div class="bt"><button class="pl-btn o" onclick="_avLaunch(true,this' + (w ? ',1' : '') + ')">Enviarme una prueba</button><button class="pl-btn" onclick="_avLaunch(false,this' + (w ? ',1' : '') + ')">' + (w ? 'Enviar a contactos antiguos' : 'Enviar a todos') + '</button></div>' +
    '<div class="r" id="' + (w ? 'av-wres' : 'av-lres') + '"></div></div>';
  md.addEventListener('click', function(e) { if (e.target === md || e.target.classList.contains('mk-modal-x')) md.remove(); });
  document.body.appendChild(md);
}
(function() {
  var o = window._mlDraw; if (typeof o !== 'function') return;
  window._mlDraw = function() {
    o.apply(this, arguments);
    var box = document.getElementById('a-mails'); if (!box || !box.querySelector('.ml-list') || !(cProfile && cProfile.role === 'admin')) return;
    _cmCss();
    var row = function(k) { return '<div class="ml-row" onclick="_cmOnce(\'' + k + '\')"><div class="ml-who"><span class="ml-ic">' + (window.ML_IC || '') + '</span><div><div class="ml-nm">' + CM_ONCE[k][0] + '</div><div class="ml-sb">Se envía una sola vez · toca para abrir</div></div></div><div class="ml-num"></div><div class="ml-dt"></div><div class="ml-tgc"><span class="ml-sb">Una vez</span></div></div>'; };
    var d = document.createElement('div');
    d.innerHTML = '<div class="ml-sec"><div><div class="ml-st">Envíos de una sola vez</div><div class="ml-ss">Correos especiales que ya usaste al lanzar la página. Quedan aquí por si los necesitas.</div></div></div><div class="ml-list">' + row('launch') + row('wix') + '</div>';
    while (d.firstChild) box.appendChild(d.firstChild);
  };
})();

// Sitio (Apariencia y Página de inicio): solo estilo, se aplica al abrir el Admin
(function() { if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', _cmCss); else _cmCss(); })();
