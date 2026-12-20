// Admin > Planes y ventas (rediseño 2026-12-19): filas limpias que se abren al tocarlas, interruptores en vez de botones,
// formularios plegados y sin emojis. Reemplaza rAdmCodes, loadPlansAdmin, loadCodes, _cdSalesBox, loadDiscordRoles y
// loadStaffPermissions de app.html (este archivo carga después). Mantiene los mismos ids que usan genCode, _cdEdit, etc.
var PL_IC = {
  chev: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 6 6 6-6 6"/></svg>',
  copy: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/></svg>',
  link: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/></svg>',
  del: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/></svg>',
  sync: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 11a8 8 0 0 0-14.6-4.5L4 8M4 4v4h4M4 13a8 8 0 0 0 14.6 4.5L20 16M20 20v-4h-4"/></svg>'
};
function _plE(s) { return typeof _mkEsc === 'function' ? _mkEsc(s == null ? '' : String(s)) : String(s == null ? '' : s); }
function _plMoney(n) { return '$' + Number(n || 0).toLocaleString('en-US'); }
function _plCss() {
  if (document.getElementById('pl-css')) return;
  var st = document.createElement('style'); st.id = 'pl-css';
  st.textContent =
    '.pl-top{display:flex;align-items:flex-end;justify-content:space-between;gap:14px;margin-bottom:16px;flex-wrap:wrap;}' +
    '.pl-h b{display:block;font-size:1rem;font-weight:700;color:var(--c-text);}.pl-h small{display:block;font-size:.78rem;color:var(--c-muted);margin-top:3px;max-width:560px;line-height:1.45;}' +
    '.pl-sts{display:flex;gap:10px;margin-bottom:16px;flex-wrap:wrap;}' +
    '.pl-st{min-width:120px;padding:12px 16px;border:1px solid var(--k-line);border-radius:14px;background:var(--c-card);}' +
    '.pl-st b{display:block;font-size:1.15rem;font-weight:700;color:var(--c-text);}.pl-st small{font-size:.72rem;color:var(--c-muted);}' +
    '.pl-btn{height:40px;padding:0 16px;border-radius:12px;border:0;background:rgb(var(--c-btn));color:#fff;font:700 .8rem inherit;font-family:inherit;cursor:pointer;display:inline-flex;align-items:center;gap:7px;white-space:nowrap;}' +
    '.pl-btn.o{background:none;border:1px solid var(--k-line);color:var(--c-text2);font-weight:600;}.pl-btn.o:hover{color:var(--c-text);border-color:var(--c-muted);}' +
    '.pl-btn:disabled{opacity:.5;cursor:default;}' +
    '.pl-list{background:var(--c-card);border:1px solid var(--k-line);border-radius:18px;box-shadow:var(--k-sh);overflow:hidden;margin-bottom:18px;}' +
    '.pl-row{display:grid;gap:14px;align-items:center;padding:0 20px;min-height:66px;border-bottom:1px solid var(--k-line);font-size:.84rem;color:var(--c-text2);}' +
    '.pl-row:last-child{border-bottom:0;}.pl-row.c{cursor:pointer;transition:background .15s;}.pl-row.c:hover{background:rgba(var(--c-ov),.025);}' +
    '.pl-row.h{min-height:42px;font-size:.62rem;font-weight:700;letter-spacing:1.4px;text-transform:uppercase;color:var(--c-muted);}' +
    '.pl-row>div{min-width:0;}.pl-n{font-weight:600;color:var(--c-text);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}' +
    '.pl-s{font-size:.74rem;color:var(--c-muted);margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}' +
    '.pl-m{font-family:ui-monospace,SFMono-Regular,Menlo,monospace;letter-spacing:.5px;}' +
    '.pl-ch{color:var(--c-muted);display:flex;justify-content:flex-end;}' +
    '.pl-ib{width:34px;height:34px;border-radius:10px;border:1px solid var(--k-line);background:none;color:var(--c-text2);display:inline-flex;align-items:center;justify-content:center;cursor:pointer;flex-shrink:0;}' +
    '.pl-ib:hover{color:var(--c-text);border-color:var(--c-muted);}.pl-ib.bad:hover{color:rgb(var(--c-bad));border-color:rgb(var(--c-bad));}' +
    '.pl-acts{display:flex;gap:6px;justify-content:flex-end;align-items:center;}' +
    '.pl-dot{display:inline-flex;align-items:center;gap:7px;font-size:.8rem;color:var(--c-text2);white-space:nowrap;}.pl-dot i{width:7px;height:7px;border-radius:50%;background:var(--c-muted);}' +
    '.pl-dot.ok i{background:rgb(var(--c-ok));}' +
    '.pl-e{padding:26px 20px;text-align:center;font-size:.82rem;color:var(--c-muted);}' +
    '.pl-sec{font-size:.64rem;letter-spacing:1.3px;text-transform:uppercase;color:var(--c-muted);margin:6px 2px 10px;font-weight:700;}' +
    '.pl-sw{display:inline-flex;align-items:center;gap:10px;justify-content:flex-end;font-size:.78rem;color:var(--c-muted);}' +
    '.pl-form{background:var(--c-card);border:1px solid var(--k-line);border-radius:18px;padding:20px;margin-bottom:18px;}' +
    '.pl-form .pl-ft{display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;}.pl-form .pl-ft b{font-size:.95rem;color:var(--c-text);}' +
    '.pl-seg{display:inline-flex;border:1px solid var(--k-line);border-radius:12px;padding:3px;margin-bottom:16px;}' +
    '.pl-seg label{padding:7px 14px;border-radius:9px;font-size:.8rem;font-weight:600;color:var(--c-muted);cursor:pointer;}' +
    '.pl-seg label:has(input:checked){background:rgba(var(--c-ov),.08);color:var(--c-text);}.pl-seg input{display:none;}' +
    '.pl-more{border:1px solid var(--k-line);border-radius:14px;padding:0 18px;margin-top:4px;}' +
    '.pl-more summary{list-style:none;cursor:pointer;padding:14px 0;font-size:.82rem;color:var(--c-text2);display:flex;justify-content:space-between;}' +
    '.pl-more summary::-webkit-details-marker{display:none;}.pl-more[open] summary{border-bottom:1px solid var(--k-line);margin-bottom:14px;}' +
    '.pl-more .pl-in{padding-bottom:16px;}' +
    // Mismo estilo sobrio para formularios de esta sección y el editor de planes: sin emojis ni títulos en mayúsculas
    '#a-codes .wp-card-icon,#plan-edit-modal .wp-card-icon,#variant-edit-modal .wp-card-icon{display:none;}' +
    '#a-codes .wp-label,#plan-edit-modal .wp-label,#variant-edit-modal .wp-label{text-transform:none;letter-spacing:0;font-size:.76rem;font-weight:600;color:var(--c-text2);}' +
    '#plan-edit-modal .wp-card-title,#variant-edit-modal .wp-card-title{text-transform:none;letter-spacing:0;font-size:.92rem;color:var(--c-text);}' +
    '#plan-edit-modal .wp-title,#variant-edit-modal .wp-title{text-transform:none;font-family:inherit;font-size:1.2rem;letter-spacing:0;color:var(--c-text);}' +
    '#plan-edit-modal .wp-header-icon,#variant-edit-modal .wp-header-icon{display:none;}' +
    '#plan-edit-modal .wp-card,#variant-edit-modal .wp-card{background:none;border-color:var(--k-line);}' +
    '#plan-edit-modal .wp-btn-primary,#variant-edit-modal .wp-btn-primary,#a-codes .wp-btn-primary{background:rgb(var(--c-btn));color:#fff;}' +
    '#plan-edit-modal .wp-btn-add,#variant-edit-modal .wp-btn-add{background:none;border-color:var(--k-line);color:var(--c-text2);}' +
    '#plan-edit-modal .wp-chip:has(input:checked),#variant-edit-modal .wp-chip:has(input:checked),#a-codes .wp-chip:has(input:checked){background:rgba(var(--c-ov),.08);border-color:var(--c-muted);}' +
    // Columnas
    '.pl-r-plan{grid-template-columns:minmax(0,1.6fr) 120px 110px 150px 18px;}' +
    '.pl-r-dc{grid-template-columns:minmax(0,1.4fr) minmax(0,1.2fr) 70px 90px 70px 92px;}' +
    '.pl-r-fr{grid-template-columns:minmax(0,1.4fr) minmax(0,1.3fr) 130px 80px;}' +
    '.pl-r-or{grid-template-columns:minmax(0,1fr) minmax(0,1.3fr) 70px 90px;min-height:50px;}' +
    '.pl-mo{display:none;}.pl-r-dr{grid-template-columns:minmax(0,1fr) 150px;}' +
    '.pl-r-sf{grid-template-columns:minmax(0,1fr) 60px;}' +
    '@media(max-width:860px){.pl-row{padding:12px 16px;gap:6px 12px;}.pl-row.h{display:none;}' +
    '.pl-r-plan{grid-template-columns:minmax(0,1fr) auto 16px;}.pl-r-plan .x,.pl-r-plan>div:nth-child(2){display:none;}' +
    '.pl-r-dc{grid-template-columns:minmax(0,1fr) auto auto;}.pl-mo{display:block !important;}.pl-r-dc .x{display:none;}' +
    '.pl-r-fr{grid-template-columns:minmax(0,1fr) auto;}.pl-r-fr .x,.pl-r-fr>div:nth-child(3){display:none;}' +
    '.pl-r-or{grid-template-columns:minmax(0,1fr) auto;}.pl-r-or .x{display:none;}' +
    '.pl-st{flex:1;min-width:0;padding:10px 12px;}.pl-st b{font-size:1rem;}.pl-top .pl-btn{width:100%;justify-content:center;}.pl-form{padding:16px;}}';
  document.head.appendChild(st);
}
function _plSw(on, fn) { return '<button class="aj2-t' + (on ? ' on' : '') + '" onclick="event.stopPropagation();' + fn + '"></button>'; }

function rAdmCodes() {
  var c = document.getElementById('a-codes'); if (!c) return;
  _injectWhopStyles(); _plCss();
  var canPlans = _staffCan('access_plans'), canDiscord = _staffCan('access_discord'), canCodes = _staffCan('access_codes');
  var canStaffPerms = !cProfile || cProfile.role !== 'staff'; // solo admin
  var defs = [['plans', 'Planes', canPlans], ['pp', 'Planes de pago', _staffCan('access_payplans')], ['codes', 'Códigos', canCodes], ['discord', 'Roles de Discord', canDiscord], ['staff', 'Permisos de Staff', canStaffPerms]];
  var vis = defs.filter(function(s) { return s[2]; });
  if (!vis.length) { c.innerHTML = '<p style="color:var(--c-muted);font-size:.86rem;padding:20px 0;">No tienes permisos habilitados para esta sección.</p>'; return; }
  c.innerHTML =
    '<div class="wp-subtabs">' + vis.map(function(s, i) {
      return '<button class="wp-subtab-btn' + (i === 0 ? ' active' : '') + '" data-subtab="' + s[0] + '" onclick="_switchCodesSubtab(\'' + s[0] + '\')">' + s[1] + '</button>';
    }).join('') + '</div>' +

    '<div id="codes-subtab-plans" class="codes-subtab-panel" style="display:none;">' +
      '<div class="pl-top"><div class="pl-h"><b>Planes</b><small>Lo que se vende en el checkout. Toca un plan para cambiar precio, duración, accesos y roles de Discord. El interruptor lo muestra u oculta en la página.</small></div>' +
      '<button class="pl-btn" onclick="openPlanModal(null)">+ Crear plan</button></div>' +
      '<div id="plans-admin-list"><div class="pl-list"><div class="pl-e"><span class="spin"></span></div></div></div>' +
    '</div>' +

    '<div id="codes-subtab-pp" class="codes-subtab-panel" style="display:none;"><div id="a-pp"></div></div>' +

    '<div id="codes-subtab-codes" class="codes-subtab-panel" style="display:none;">' +
      '<div class="pl-top"><div class="pl-h"><b>Códigos</b><small>Descuentos para campañas y códigos de acceso gratis para dar un plan a alguien.</small></div>' +
      '<button class="pl-btn" id="pl-new-code" onclick="_plCodeForm()">+ Nuevo código</button></div>' +
      '<div id="pl-cd-sts"></div>' +
      '<div class="pl-form" id="pl-cd-form" style="display:none;">' +
        '<div class="pl-ft"><b>Nuevo código</b><button class="pl-ib" onclick="_plCodeForm(false)" title="Cerrar">&times;</button></div>' +
        '<div class="pl-seg">' +
          '<label><input type="radio" name="code-type" value="discount" checked onchange="_toggleCodeType(this.value)">Descuento</label>' +
          '<label><input type="radio" name="code-type" value="free" onchange="_toggleCodeType(this.value)">Acceso gratis</label>' +
        '</div>' +
        '<div class="wp-field wp-grid2">' +
          '<div><label class="wp-label">Nota (para quién o para qué es)</label><input id="code-note" class="wp-input" placeholder="Ej: Juan Pérez · pago 13/03"></div>' +
          '<div><label class="wp-label" id="code-plan-label">Plan al que aplica el descuento</label><select id="code-plan" class="wp-input"><option value="">Cargando...</option></select></div>' +
        '</div>' +
        '<div id="code-free-block" style="display:none;">' +
          '<div class="wp-toggle-row" style="margin-top:6px;">' +
            '<div><span class="wp-toggle-text">Personalizar duración</span><div class="wp-toggle-sub">Apagado = usa la duración normal del plan</div></div>' +
            '<label class="wp-toggle"><input type="checkbox" id="code-custom-dur" onchange="document.getElementById(\'code-custom-dur-opts\').style.display=this.checked?\'\':\'none\';"><span class="wp-toggle-track"></span></label>' +
          '</div>' +
          '<div id="code-custom-dur-opts" style="display:none;margin-top:10px;padding:14px;border:1px solid var(--k-line);border-radius:12px;">' +
            '<div class="wp-toggle-row"><span class="wp-toggle-text">Aplica a Clases</span><label class="wp-toggle"><input type="checkbox" id="code-applies-clases"><span class="wp-toggle-track"></span></label></div>' +
            '<div class="wp-toggle-row"><span class="wp-toggle-text">Aplica a Live</span><label class="wp-toggle"><input type="checkbox" id="code-applies-live"><span class="wp-toggle-track"></span></label></div>' +
            '<div class="wp-field" style="margin-top:12px;"><label class="wp-label">Meses (aplica a lo marcado arriba)</label><input id="code-months" type="number" class="wp-input" value="1" min="1" max="24"></div>' +
          '</div>' +
        '</div>' +
        '<div id="code-discount-block">' +
          '<div class="wp-field wp-grid2" style="margin-top:6px;">' +
            '<div><label class="wp-label">Tipo</label><select id="code-discount-type" class="wp-input"><option value="percent">Porcentaje (%)</option><option value="fixed">Monto fijo ($)</option></select></div>' +
            '<div><label class="wp-label" id="code-discount-value-label">Valor (%)</label><input id="code-discount-value" type="number" class="wp-input" placeholder="Ej: 20"></div>' +
          '</div>' + _cdFields() +
        '</div>' +
        '<button class="wp-btn-primary" id="btn-gen-code" style="margin-top:16px;width:100%;">Crear código</button>' +
      '</div>' +
      '<div id="codes-list"><div class="pl-list"><div class="pl-e"><span class="spin"></span></div></div></div>' +
    '</div>' +

    '<div id="codes-subtab-discord" class="codes-subtab-panel" style="display:none;">' +
      '<div class="pl-top"><div class="pl-h"><b>Roles de Discord</b><small>Los roles encendidos aparecen como opción al elegir qué roles da cada plan. Apaga los que no quieras ofrecer (por ejemplo Moderador o Bot).</small></div>' +
      '<button class="pl-btn o" id="btn-sync-discord-roles">' + PL_IC.sync + '<span>Sincronizar desde Discord</span></button></div>' +
      '<div id="discord-roles-list"><div class="pl-list"><div class="pl-e"><span class="spin"></span></div></div></div>' +
    '</div>' +

    '<div id="codes-subtab-staff" class="codes-subtab-panel" style="display:none;">' +
      '<div class="pl-top"><div class="pl-h"><b>Permisos de Staff</b><small>Lo que puede hacer cualquier cuenta con rol Staff (el rol se asigna en la ficha de cada persona). Se aplica al instante.</small></div></div>' +
      '<div id="staff-perms-list"><div class="pl-list"><div class="pl-e"><span class="spin"></span></div></div></div>' +
    '</div>';

  document.getElementById('code-discount-type').addEventListener('change', function() {
    document.getElementById('code-discount-value-label').textContent = this.value === 'percent' ? 'Valor (%)' : 'Valor ($)';
  });
  document.getElementById('btn-gen-code').addEventListener('click', genCode);
  document.getElementById('btn-sync-discord-roles').addEventListener('click', function() {
    var b = this; b.querySelector('span').textContent = 'Sincronizando...'; b.disabled = true;
    // syncDiscordRoles cambia textContent del botón: lo restauramos al terminar
    var t = setInterval(function() { if (!b.disabled) { clearInterval(t); b.innerHTML = PL_IC.sync + '<span>Sincronizar desde Discord</span>'; } }, 300);
    syncDiscordRoles();
  });
  if (canPlans) loadPlansAdmin(); else if (canCodes) _loadCodePlanOptions();
  if (canDiscord) loadDiscordRoles();
  if (canCodes) loadCodes();
  if (canStaffPerms) loadStaffPermissions();
  document.getElementById('codes-subtab-' + vis[0][0]).style.display = '';
  _tabInk(c.querySelector('.wp-subtabs'));
}
function _plCodeForm(show) {
  var f = document.getElementById('pl-cd-form'); if (!f) return;
  if (show === undefined) show = f.style.display === 'none';
  f.style.display = show ? '' : 'none';
  var b = document.getElementById('pl-new-code'); if (b) b.style.visibility = show ? 'hidden' : '';
  if (show) { var n = document.getElementById('code-note'); if (n) n.focus(); }
}

// ── Planes ──
function _plPrice(p) {
  var vs = (p.variants || []).map(function(v) { return Number(v.price || 0); }).filter(function(n) { return n > 0; });
  if (vs.length) { var mn = Math.min.apply(null, vs), mx = Math.max.apply(null, vs); return mn === mx ? _plMoney(mn) : _plMoney(mn) + ' – ' + _plMoney(mx); }
  return _plMoney(p.price);
}
function loadPlansAdmin() {
  var c = document.getElementById('plans-admin-list'); if (!c) return;
  _loadPlansCache(function(plans) {
    var codeSel = document.getElementById('code-plan');
    if (codeSel) codeSel.innerHTML = plans.map(function(p) { return '<option value="' + p.id + '">' + _plE(p.name) + ' (' + _plPrice(p) + ')</option>'; }).join('') || '<option value="">Sin planes creados</option>';
    var rows = plans.map(function(p) {
      var nv = (p.variants || []).length;
      return '<div class="pl-row pl-r-plan c" onclick="openPlanModal(\'' + p.id + '\')">' +
        '<div><div class="pl-n">' + _plE(p.name) + '</div><div class="pl-s pl-mo" style="color:var(--c-text2)">' + _plPrice(p) + ' · ' + (p.active ? 'Visible' : 'Oculto') + '</div><div class="pl-s">' + _plE(p.description || p.period || '') + '</div></div>' +
        '<div style="color:var(--c-text);font-weight:600;">' + _plPrice(p) + '</div>' +
        '<div class="x">' + (nv ? nv + ' opcion' + (nv > 1 ? 'es' : '') : _plE(p.period || '—')) + '</div>' +
        '<div class="pl-sw"><span class="x">' + (p.active ? 'Visible' : 'Oculto') + '</span>' + _plSw(p.active, "togglePlan('" + p.id + "'," + !!p.active + ")") + '</div>' +
        '<div class="pl-ch">' + PL_IC.chev + '</div></div>';
    }).join('');
    c.innerHTML = '<div class="pl-list">' +
      (plans.length ? '<div class="pl-row pl-r-plan h"><div>Plan</div><div>Precio</div><div class="x">Opciones</div><div style="text-align:right;">En la página</div><div></div></div>' + rows
        : '<div class="pl-e">Todavía no hay planes. Crea el primero con "+ Crear plan".</div>') + '</div>' +
      '<details class="pl-more"><summary><span>Probar cobro automático ($1)</span>' + PL_IC.chev + '</summary><div class="pl-in">' +
        '<div style="font-size:.78rem;color:var(--c-muted);margin-bottom:12px;">Cobra $1 a la tarjeta guardada de esa cuenta, como lo hará la renovación. Úsalo solo con tus cuentas de prueba.</div>' +
        '<div style="display:flex;gap:8px;"><input id="rn-test-em" class="wp-input" placeholder="Correo de la cuenta de prueba" style="flex:1;"><button class="pl-btn o" id="rn-test-go">Cobrar $1</button></div>' +
        '<div id="rn-test-out" style="font-size:.76rem;color:var(--c-muted);margin-top:8px;"></div></div></details>';
    var tb = document.getElementById('rn-test-go');
    if (tb) tb.onclick = function() {
      var em = document.getElementById('rn-test-em').value.trim(), out = document.getElementById('rn-test-out');
      if (!em) return;
      if (!confirm('¿Cobrar $1 a la tarjeta guardada de ' + em + '?')) return;
      tb.disabled = true; out.textContent = 'Cobrando...';
      _cwCall({ action: 'renew_test', email: em }).then(function(r) {
        tb.disabled = false;
        out.textContent = r && r.ok ? 'Listo: Whop aceptó el cobro (' + (r.status || 'enviado') + '). En unos segundos debe sumarse 1 mes de en vivo a esa cuenta.' : 'No se pudo cobrar: ' + ((r && r.error) || 'error');
      });
    };
  });
}

// ── Códigos ──
function _plCdSales(code) {
  return _cdStats.filter(function(x) { return x.code === code; }).reduce(function(a, x) { a.n += Number(x.sales || 0); a.t += Number(x.total || 0); return a; }, { n: 0, t: 0 });
}
function _cdSalesBox() {} // la tabla de ventas ahora va dentro de loadCodes
function loadCodes() {
  var c = document.getElementById('codes-list'); if (!c) return;
  _plCss();
  Promise.all([sb.from('access_codes').select('*').order('created_at', { ascending: false }), sb.rpc('code_stats')]).then(function(rr) {
    var r = rr[0]; _cdStats = (rr[1] && rr[1].data) || []; _cdAll = r.data || [];
    var dc = _cdAll.filter(function(x) { return x.code_type === 'discount'; }), fr = _cdAll.filter(function(x) { return x.code_type !== 'discount'; });
    var now = Date.now();
    var act = dc.filter(function(x) { return !x.is_used && !(x.ends_at && now > new Date(x.ends_at).getTime()); }).length;
    var tot = _cdStats.reduce(function(a, x) { a.n += Number(x.sales || 0); a.t += Number(x.total || 0); return a; }, { n: 0, t: 0 });
    var sts = document.getElementById('pl-cd-sts');
    if (sts) sts.innerHTML = '<div class="pl-sts"><div class="pl-st"><b>' + act + '</b><small>Descuentos activos</small></div><div class="pl-st"><b>' + tot.n + '</b><small>Ventas con código o link</small></div><div class="pl-st"><b>' + _plMoney(tot.t) + '</b><small>Cobrado así</small></div></div>';

    var h = '<div class="pl-sec">Descuentos</div><div class="pl-list">';
    if (!dc.length) h += '<div class="pl-e">Sin códigos de descuento. Crea uno con "+ Nuevo código".</div>';
    else {
      h += '<div class="pl-row pl-r-dc h"><div>Código</div><div class="x">Descuento</div><div>Ventas</div><div class="x">Cobrado</div><div class="x">Activo</div><div></div></div>';
      h += dc.map(function(cd, i) {
        var s = _plCdSales(cd.code), val = cd.discount_type === 'percent' ? Number(cd.discount_value) + '%' : _plMoney(cd.discount_value);
        var stt = _cdState(cd).replace(/<[^>]+>/g, '');
        return '<div class="pl-row pl-r-dc c" data-cd="' + i + '">' +
          '<div><div class="pl-n pl-m">' + _plE(cd.code) + '</div><div class="pl-s pl-mo">' + val + ' · ' + _plE(_cdPlanName(cd.plan)) + '</div><div class="pl-s">' + _plE(stt) + ' · ' + _plE(_cdRange(cd)) + (cd.notes ? ' · ' + _plE(cd.notes) : '') + '</div></div>' +
          '<div class="x"><div style="color:var(--c-text);">' + val + '</div><div class="pl-s">' + _plE(_cdPlanName(cd.plan)) + '</div></div>' +
          '<div>' + s.n + (cd.max_uses ? '<span class="pl-s"> de ' + cd.max_uses + '</span>' : '') + '</div>' +
          '<div class="x">' + _plMoney(s.t) + '</div>' +
          '<div class="x">' + _plSw(!cd.is_used, '_plCdPause(' + i + ')') + '</div>' +
          '<div class="pl-acts"><button class="pl-ib" title="Crear link con el código" data-lk="' + i + '">' + PL_IC.link + '</button><span class="pl-ch">' + PL_IC.chev + '</span></div></div>';
      }).join('');
    }
    h += '</div><div class="pl-sec">Acceso gratis</div><div class="pl-list">';
    if (!fr.length) h += '<div class="pl-e">Sin códigos de acceso gratis.</div>';
    else {
      h += '<div class="pl-row pl-r-fr h"><div>Código</div><div class="x">Qué da</div><div>Estado</div><div></div></div>';
      h += fr.map(function(cd) {
        var parts = []; if (cd.applies_clases) parts.push('Clases'); if (cd.applies_live) parts.push('Live');
        var det = _plE(_cdPlanName(cd.plan)) + ' · ' + (cd.custom_duration ? cd.months + ' mes' + (cd.months === 1 ? '' : 'es') + ' (' + (parts.join(' + ') || '—') + ')' : 'duración del plan');
        var used = cd.used_at ? new Date(cd.used_at).toLocaleDateString('es-ES', { day: 'numeric', month: 'short' }) : '';
        return '<div class="pl-row pl-r-fr">' +
          '<div><div class="pl-n pl-m">' + _plE(cd.code) + '</div><div class="pl-s">' + _plE(cd.notes || 'Sin nota') + '</div><div class="pl-s pl-mo">' + (cd.is_used ? 'Usado' + (used ? ' el ' + used : '') : 'Disponible') + '</div></div>' +
          '<div class="x">' + det + '</div>' +
          '<div><span class="pl-dot' + (cd.is_used ? '' : ' ok') + '"><i></i>' + (cd.is_used ? 'Usado' + (used ? ' el ' + used : '') : 'Disponible') + '</span></div>' +
          '<div class="pl-acts"><button class="pl-ib" title="Copiar" onclick="navigator.clipboard.writeText(\'' + _plE(cd.code) + '\').then(function(){tst(\'✓ Copiado\')})">' + PL_IC.copy + '</button>' +
          '<button class="pl-ib bad" title="Eliminar" onclick="dCode(\'' + cd.id + '\')">' + PL_IC.del + '</button></div></div>';
      }).join('');
    }
    h += '</div>';
    var rows = _cdStats.slice().sort(function(a, b) { return b.sales - a.sales; });
    var oname = function(o) { var f = CD_ORIG.filter(function(x) { return x[0] === o; })[0]; return f ? f[2] : (o === 'directo' ? 'Sin link (escrito a mano)' : o); };
    h += '<div class="pl-sec">Ventas por origen</div><div class="pl-list">' + (rows.length ?
      '<div class="pl-row pl-r-or h"><div>Código</div><div class="x">De dónde vino</div><div>Ventas</div><div class="x">Cobrado</div></div>' +
      rows.map(function(x) { return '<div class="pl-row pl-r-or"><div><div class="pl-n pl-m">' + _plE(x.code || 'Sin código') + '</div><div class="pl-s pl-mo">' + _plE(oname(x.origin)) + ' · ' + _plMoney(x.total) + '</div></div><div class="x">' + _plE(oname(x.origin)) + '</div><div>' + x.sales + '</div><div class="x">' + _plMoney(x.total) + '</div></div>'; }).join('')
      : '<div class="pl-e">Todavía no hay ventas con código o con link de campaña.</div>') + '</div>';
    c.innerHTML = h;
    c.querySelectorAll('[data-cd]').forEach(function(el) { el.onclick = function() { _cdEdit(dc[+el.dataset.cd]); }; });
    c.querySelectorAll('[data-lk]').forEach(function(el) { el.onclick = function(e) { e.stopPropagation(); _cdLinks(dc[+el.dataset.lk]); }; });
    window._plDc = dc;
  });
}
function _plCdPause(i) { var cd = (window._plDc || [])[i]; if (cd) _cdPause(cd); }
function _toggleCodeType(type) {
  document.getElementById('code-free-block').style.display = type === 'free' ? '' : 'none';
  document.getElementById('code-discount-block').style.display = type === 'discount' ? '' : 'none';
  document.getElementById('code-plan-label').textContent = type === 'free' ? 'Plan que activa' : 'Plan al que aplica el descuento';
}

// ── Roles de Discord ──
function loadDiscordRoles() {
  var c = document.getElementById('discord-roles-list'); if (!c) return;
  sb.from('discord_roles').select('*').order('sort_order').then(function(r) {
    if (r.error) { c.innerHTML = '<div class="pl-list"><div class="pl-e">Aún no se ha creado la tabla de roles de Discord.</div></div>'; return; }
    var d = r.data || [];
    if (!d.length) { c.innerHTML = '<div class="pl-list"><div class="pl-e">Sin roles todavía. Toca "Sincronizar desde Discord".</div></div>'; return; }
    var on = d.filter(function(x) { return x.active; }).length;
    c.innerHTML = '<div class="pl-sts"><div class="pl-st"><b>' + on + ' de ' + d.length + '</b><small>Roles disponibles para los planes</small></div></div>' +
      '<div class="pl-list"><div class="pl-row pl-r-dr h"><div>Rol</div><div style="text-align:right;">Disponible</div></div>' +
      d.map(function(role) {
        return '<div class="pl-row pl-r-dr"><div class="pl-n" style="display:flex;align-items:center;gap:10px;"><i style="width:9px;height:9px;border-radius:50%;flex-shrink:0;background:' + _plE(role.color || '#5865F2') + ';"></i>' + _plE(String(role.name || '').replace(/^[^\p{L}\p{N}]+/u, '')) + '</div>' +
          '<div class="pl-sw">' + _plSw(role.active, "toggleDiscordRole('" + role.id + "'," + !!role.active + ")") + '</div></div>';
      }).join('') + '</div>';
  });
}

// ── Permisos de Staff ──
function loadStaffPermissions() {
  var c = document.getElementById('staff-perms-list'); if (!c) return;
  sb.from('staff_permissions').select('*').eq('id', 1).single().then(function(r) {
    if (r.error || !r.data) { c.innerHTML = '<div class="pl-list"><div class="pl-e">Aún no se ha creado la tabla de permisos.</div></div>'; return; }
    var perms = r.data;
    c.innerHTML = '<div class="pl-list">' + STAFF_PERMS.map(function(p) {
      return '<div class="pl-row pl-r-sf"><div><div class="pl-n">' + p.label + '</div><div class="pl-s">' + p.sub + '</div></div>' +
        '<div class="pl-sw"><button class="aj2-t' + (perms[p.key] ? ' on' : '') + '" onclick="this.classList.toggle(\'on\');toggleStaffPerm(\'' + p.key + '\',this.classList.contains(\'on\'))"></button></div></div>';
    }).join('') + '</div>';
  });
}
