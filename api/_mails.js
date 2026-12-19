// api/_mails.js
// Admin > Correos: lista de los correos automáticos (con cuántas veces salió cada uno y su vista previa)
// y correos propios del admin (pega el HTML, elige a quién y cuándo, y se envían solos).
// - bump(sb, key, n): suma n envíos al contador de un correo (tabla mail_stats, función mail_bump).
// - api(req, res): /api/notify-live?mails=1 (solo admin): list, preview, count, test, draft, on, pause, del.
// - tick(sb): lo llama _notif.run cada 5 min. Solo LEE si no hay nada que enviar (no gasta Disk IO).
// Límite de Resend gratis: 100 al día. Los correos propios usan como máximo CAP al día (incluye los automáticos).

const crypto = require('crypto');
const { createClient } = require('@supabase/supabase-js');
const M = require('./_mail');

const SB_URL = 'https://rxyezbyvwqwihggechsc.supabase.co';
const SITE = 'https://www.mrkatanafx.com';
const FROM = 'Mr Katana FX <noreply@mrkatanafx.com>';
const DAY = 100, CAP = 90; // deja 10 para los automáticos importantes (cobros, en vivo)
const EC = -5 * 3600e3;
const today = () => new Date(Date.now() + EC).toISOString().slice(0, 10);
const bajaKey = e => crypto.createHmac('sha256', process.env.SUPABASE_SERVICE_KEY || 'x').update(e).digest('hex').slice(0, 24);
const bajaUrl = e => SITE + '/api/notify-live?baja=' + encodeURIComponent(e) + '&k=' + bajaKey(e);

// Correos automáticos de la plataforma. sample() arma la vista previa con datos de ejemplo
// (mismo diseño y textos que el envío real; si cambias un correo, cambia también su ejemplo aquí).
const n0 = 'Carlos', P = M.p, B = M.b;
const AUTO = [
  { key: 'live', who: 'Alumnos con acceso al en vivo (y tú), que no apagaron el aviso por correo.', name: 'En vivo ahora', when: 'Cuando empieza un en vivo', subject: 'En vivo ahora: Sesión de Nueva York',
    sample: () => M.page({ art: 'live', eyebrow: 'En vivo ahora', title: 'Sesión de Nueva York', sub: 'Acaba de empezar. Entra desde tu panel.',
      body: P('Hola ' + n0 + ', ya estamos operando en vivo. Entra ahora y sigue la sesión desde la plataforma, sin otros links.', true), cta: 'Entrar al en vivo', url: SITE + '/app/sesiones' }) },
  { key: 'week', who: 'Cuentas gratis con foto de perfil que no apagaron los avisos de en vivo. Solo si esa semana hubo en vivos.', name: 'Resumen de la semana', when: 'Sábados 6 pm, a cuentas gratis', subject: 'Esta semana hubo 3 en vivos y te los perdiste',
    sample: () => M.page({ art: 'week', eyebrow: 'Resumen de la semana', title: 'Esta semana hubo<br>3 en vivos', sub: 'Esto es lo que operamos en directo.',
      body: P('Hola ' + n0 + ', esta semana operamos en vivo 3 veces:') + M.bl(['Sesión de Nueva York', 'Nueva York: oro', 'Cierre semanal']) + P('Para entrar a los próximos, únete con la Mentoría o compra el acceso a los en vivo.'), cta: 'Ver opciones', url: SITE + '/app/sesiones' }) },
  { key: 'aviso', who: 'El grupo que elijas al mandar un aviso en Admin > Avisos con la opción de correo.', name: 'Aviso por correo', when: 'Cuando mandas un aviso con correo', subject: 'Cambio de horario del en vivo',
    sample: () => M.page({ art: 'aviso', eyebrow: 'Mr Katana FX', title: 'Cambio de horario del en vivo', body: P('Este jueves el en vivo empieza a las 9 am.'), cta: 'Abrir la plataforma', url: SITE + '/app' }) },
  { key: 'ren', who: 'Alumnos con renovación automática encendida, 5 días antes del cobro. Una vez por cobro.', name: 'Tu renovación es pronto', when: '5 días antes de renovar', subject: 'Tu renovación es el 24 dic',
    sample: () => M.page({ art: 'ren', eyebrow: 'Tu membresía', title: 'Tu renovación es el<br>24 dic', sub: 'No tienes que hacer nada.',
      body: P(n0 + ', se renuevan tus clases en vivo con tu tarjeta guardada:') + M.box([['Servicio', 'Clases en vivo'], ['Fecha', '24 dic'], ['Monto', '$100 USD']]) + P('Si prefieres no renovar, apágalo antes de esa fecha en Ajustes, Membresía y pagos.'), cta: 'Ver mi membresía', url: SITE + '/app/perfil' }) },
  { key: 'renf', who: 'La persona a la que su banco le rechazó la renovación. Se reintenta 3 veces.', name: 'No pudimos cobrar la renovación', when: 'Si el banco rechaza la renovación', subject: 'No pudimos cobrar tu renovación',
    sample: () => M.page({ art: 'renf', eyebrow: 'Tu membresía', title: 'No pudimos cobrar<br>tu renovación', sub: 'Tu banco no aprobó el pago.',
      body: P(n0 + ', intentamos cobrar ' + B('$100 USD') + ' para renovar tus clases en vivo, pero tu banco no lo aprobó.') + P('Lo intentaremos de nuevo en 2 días. Si quieres, puedes renovar ahora con otra tarjeta desde tu panel.'), cta: 'Renovar desde mi panel', url: SITE + '/app/sesiones', note: 'Después de 3 intentos se apaga la renovación automática.' }) },
  { key: 'cuo', who: 'Alumnos con plan de pago, 5 días antes de cada cuota. Una vez por cuota.', name: 'Tu cuota es pronto', when: '5 días antes de cada cuota', subject: 'Tu cuota 2 de 3 es el 24 dic',
    sample: () => M.page({ art: 'cuo', eyebrow: 'Tu plan de pago', title: 'Tu cuota 2 de 3 es el<br>24 dic', sub: 'Se cobra sola con tu tarjeta guardada.',
      body: P(n0 + ', este es el detalle de tu próxima cuota:') + M.box([['Programa', 'Mentoría'], ['Cuota', '2 de 3'], ['Fecha', '24 dic'], ['Monto', '$200 USD']]) + P('No tienes que hacer nada. Si quieres usar otra tarjeta, cámbiala en Ajustes, Membresía y pagos.'), cta: 'Ver mi membresía', url: SITE + '/app/perfil' }) },
  { key: 'cuof', who: 'La persona a la que su banco le rechazó una cuota.', name: 'No pudimos cobrar la cuota', when: 'Si el banco rechaza una cuota', subject: 'No pudimos cobrar tu cuota 2 de 3',
    sample: () => M.page({ art: 'cuof', eyebrow: 'Tu plan de pago', title: 'No pudimos cobrar<br>tu cuota 2 de 3', sub: 'Tu banco no aprobó el pago.',
      body: P(n0 + ', intentamos cobrar ' + B('$200 USD') + ' (cuota 2 de 3 de Mentoría), pero tu banco no lo aprobó.') + P('Lo intentaremos de nuevo en 2 días. Si quieres usar otra tarjeta, cámbiala en Ajustes, Membresía y pagos.'), cta: 'Ver mi membresía', url: SITE + '/app/perfil' }) },
  { key: 'rank', who: 'Al inicio del mes, quien aún no eligió su cuenta del ranking y no tiene avisos en el celular.', name: 'Entra al ranking del mes', when: 'A inicio de mes, si no eligió cuenta', subject: 'Conecta tu cuenta y entra al ranking de diciembre',
    sample: () => M.page({ art: 'aviso', eyebrow: 'Ranking de diciembre', title: 'Conecta tu cuenta y entra al ranking de diciembre', body: P('Conecta gratis tu cuenta de Exness o Funding Pips en el Journal y elígela para participar: cuentan tus operaciones desde el 1 de diciembre.'), cta: 'Conectar mi cuenta', url: SITE + '/app' }) },
  { key: 'kairus', who: 'Quien está en el día 6 de su prueba gratis de Kairus. Una sola vez.', name: 'Tu prueba de Kairus termina', when: 'El día 6 de la prueba gratis', subject: 'Tu prueba de Kairus termina mañana',
    sample: () => M.page({ art: 'aviso', eyebrow: 'Indicador Kairus', title: 'Tu prueba termina<br>mañana', sub: 'Te queda un día de Kairus gratis.',
      body: P('Hola ' + B(n0) + ', mañana termina tu prueba gratis de ' + B('Kairus') + ' y TradingView te quitará el acceso.', true) + P('Si te sirvió, actívalo desde ' + B('Herramientas') + ' para seguir usándolo. Si lo compras hoy, el tiempo se suma al final de tu prueba y no pierdes ningún día.', true), cta: 'Activar Kairus', url: SITE + '/app/herramientas/kairus', note: 'Desde $75 al mes.' }) },
  { key: 'wixr', who: 'Contactos de Wix que a los 30 días aún no crearon su contraseña.', name: 'Crea tu contraseña', when: 'Contactos de Wix, al mes sin entrar', subject: 'No olvides crear tu contraseña',
    sample: () => M.page({ art: 'aviso', eyebrow: 'Mr Katana FX', title: 'Tu cuenta gratis<br>te está esperando', body: P('Hola, hace un mes te dejamos una cuenta gratis en la nueva plataforma de Mr Katana. Solo falta que crees tu contraseña para empezar a usar el journal automático, el ranking con premios y el calendario económico.', true), cta: 'Crear mi contraseña', url: SITE + '/login', note: 'Toma menos de un minuto.' }) },
  { key: 'wixw', who: 'Contactos de Wix que a los 53 días aún no entraron (su cuenta se cierra a los 60).', name: 'Tu cuenta se cerrará', when: 'Contactos de Wix, a los 53 días sin entrar', subject: 'Tu cuenta de Mr Katana se cerrará el 26 dic',
    sample: () => M.page({ art: 'aviso', eyebrow: 'Mr Katana FX', title: 'Tu cuenta se cerrará<br>por inactividad', body: P('Hola, hace casi 2 meses te dejamos una cuenta gratis en la nueva plataforma de Mr Katana, pero todavía no has entrado. Si no la activas, la cerraremos el ' + B('26 dic') + ' y borraremos tus datos.', true) + P('Si quieres conservarla, solo crea tu contraseña. Toma menos de un minuto.', true), cta: 'Crear mi contraseña', url: SITE + '/login' }) },
  { key: 'navidad', who: 'Registrados que no tienen la Academia ni el lifetime, sin bajas. Cada persona una sola vez.', name: 'Promo Navidad 50%', when: 'Campaña: la envías tú desde Avisos', subject: 'Última promoción: la Mentoría a $300 por Navidad', campaign: true, sample: () => M.navidad('#') },
  { key: 'launch', who: 'Todos los registrados, una sola vez.', name: 'Lanzamiento de la plataforma', when: 'Una sola vez (ya se envió)', subject: 'Ya abrimos tu nueva plataforma de trading', done: true, sample: () => M.launch('users') },
  { key: 'wix', who: 'Los contactos antiguos de Wix del archivo que subiste, una sola vez.', name: 'Contactos antiguos de Wix', when: 'Una sola vez (ya se envió)', subject: 'Actualizamos nuestra página: tu cuenta gratis ya está lista', done: true, sample: () => M.launch('wix', '#', 'correo@ejemplo.com') }
];

const svc = sb => sb || (process.env.SUPABASE_SERVICE_KEY ? createClient(SB_URL, process.env.SUPABASE_SERVICE_KEY, { auth: { persistSession: false } }) : null);
// Suma al contador y guarda a quién le llegó (historial en mail_log)
async function bump(sb, key, n, to) {
  if (!n || !(sb = svc(sb))) return;
  try { await sb.rpc('mail_bump', { k: key, n, d: today() }); } catch (e) { /* el contador nunca frena un envío */ }
  const list = [].concat(to || []).flat().filter(Boolean).slice(0, n);
  if (list.length) { try { await sb.from('mail_log').insert(list.map(e => ({ key, email: String(e).trim().toLowerCase() }))); } catch (e) {} }
}
// ¿Está activo este correo automático? (se pausa en Admin > Correos)
async function on(sb, key) {
  if (!(sb = svc(sb))) return true;
  try { const r = await sb.from('mail_stats').select('paused').eq('key', key).maybeSingle(); return !(r.data && r.data.paused); } catch (e) { return true; }
}

// Personas de un grupo (mismas reglas que Admin > Avisos), sin bajas ni quienes apagaron "Avisos de Mr Katana"
async function audience(sb, aud, since) {
  let q = sb.from('profiles').select('id, email, full_name, role, membership_end, live_end, created_at').not('email', 'is', null);
  if (since) q = q.gt('created_at', since);
  const pr = (await q).data || [];
  const ids = pr.map(p => p.id);
  const set = {}; if (ids.length) ((await sb.from('user_settings').select('id, notify_news').in('id', ids)).data || []).forEach(s => { set[s.id] = s; });
  const th = ((await sb.from('site_settings').select('theme').eq('id', 6).maybeSingle()).data || {}).theme || {};
  const bajas = new Set((th.bajas || []).map(e => String(e).toLowerCase()));
  const now = Date.now(), seen = new Set();
  return pr.filter(p => {
    const e = String(p.email).trim().toLowerCase();
    if (!e || seen.has(e) || bajas.has(e) || (set[p.id] && set[p.id].notify_news === false)) return false;
    const team = p.role === 'admin' || p.role === 'staff';
    if (team) return false;
    const mem = p.membership_end && new Date(p.membership_end + 'T23:59:59Z').getTime() >= now, live = p.live_end && new Date(p.live_end).getTime() > now;
    if (aud === 'paid' && !(mem || live)) return false;
    if (aud === 'free' && (mem || live)) return false;
    seen.add(e); return true;
  }).map(p => ({ e: String(p.email).trim().toLowerCase(), n: String(p.full_name || '').split(' ')[0], t: p.created_at }));
}

const escH = s => String(s || '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
function render(c, to) {
  let html = String(c.html || '').replace(/\{\{\s*nombre\s*\}\}/gi, escH(to.n || ''));
  const foot = '<div style="text-align:center;font-family:Helvetica,Arial,sans-serif;font-size:11px;color:#8a8e9c;padding:16px 10px 24px;">¿No quieres recibir estos correos? <a href="' + bajaUrl(to.e) + '" style="color:#8a8e9c;">Darme de baja</a></div>';
  html = /<\/body>/i.test(html) ? html.replace(/<\/body>/i, foot + '</body>') : html + foot;
  return { from: FROM, to: [to.e], subject: String(c.subject || '').replace(/\{\{\s*nombre\s*\}\}/gi, to.n || ''), html, headers: { 'List-Unsubscribe': '<' + bajaUrl(to.e) + '>' } };
}
async function resend(batch) {
  if (!batch.length || !process.env.RESEND_API_KEY) return 0;
  const r = await fetch('https://api.resend.com/emails/batch', { method: 'POST', headers: { Authorization: 'Bearer ' + process.env.RESEND_API_KEY.trim(), 'Content-Type': 'application/json' }, body: JSON.stringify(batch) }).catch(() => null);
  return r && r.ok ? batch.length : 0;
}
// Promo Navidad (NAVIDAD50): registrados sin clases activas, sin bajas ni "Avisos de Mr Katana" apagado.
// Los ya enviados se guardan en site_settings id 7 (theme.navidad), así nadie la recibe dos veces.
async function navidadList(sb) {
  const off = new Set(((((await sb.from('site_settings').select('theme').eq('id', 6).maybeSingle()).data || {}).theme || {}).bajas || []).map(e => String(e).toLowerCase()));
  const st = ((await sb.from('site_settings').select('theme').eq('id', 7).maybeSingle()).data || {}).theme || {};
  const noNews = new Set(((await sb.from('user_settings').select('id, notify_news').eq('notify_news', false)).data || []).map(s => s.id));
  const now = Date.now(), seen = new Set();
  const pr = (await sb.from('profiles').select('id, email, full_name, role, plan, membership_end').order('created_at')).data || [];
  const all = pr.filter(p => p.email && p.role !== 'admin' && p.role !== 'staff' && !noNews.has(p.id) && !/^formacion/.test(p.plan || '') && !(p.membership_end && new Date(p.membership_end).getTime() > now))
    .map(p => ({ e: p.email.trim().toLowerCase(), n: String(p.full_name || '').trim() })).filter(p => !off.has(p.e) && !seen.has(p.e) && seen.add(p.e));
  return { all, done: new Set(st.navidad || []), st };
}
const budget = async sb => Math.max(0, CAP - await sentToday(sb));
const sentToday = async sb => ((await sb.from('mail_stats').select('sent').eq('key', 'd:' + today()).maybeSingle()).data || {}).sent || 0;

// Envía lo que esté en la cola de un correo, sin pasar el cupo del día
async function drain(sb, c, budget) {
  const q = c.queue || [];
  const take = q.slice(0, Math.max(0, Math.min(budget, 100)));
  const sent = take.length ? await resend(take.map(t => render(c, t))) : 0;
  const rest = sent ? q.slice(take.length) : q;
  const upd = { queue: rest.length ? rest : null, updated_at: new Date().toISOString() };
  if (sent) { upd.sent = (c.sent || 0) + sent; upd.last_at = new Date().toISOString(); }
  if (!rest.length && (c.mode === 'now' || c.mode === 'at')) { upd.active = false; upd.done = true; }
  await sb.from('mail_custom').update(upd).eq('id', c.id);
  if (sent) await bump(sb, 'c:' + c.id, sent, take.map(t => t.e));
  return sent;
}

async function tick(sb) {
  const rows = (await sb.from('mail_custom').select('*').eq('active', true)).data || [];
  if (!rows.length) return 0;
  let budget = CAP - await sentToday(sb), out = 0;
  const now = new Date(), ec = new Date(now.getTime() + EC), day = today();
  for (const c of rows) {
    if (budget <= 0) break;
    if (!c.queue || !c.queue.length) {
      let fill = null, extra = {};
      if (c.mode === 'at' && c.run_at && new Date(c.run_at) <= now && !c.last_run) { fill = await audience(sb, c.aud); extra.last_run = day; }
      if (c.mode === 'week' && ec.getUTCDay() === (c.wd || 0) && ec.getUTCHours() >= (c.hr || 0) && c.last_run !== day) { fill = await audience(sb, c.aud); extra.last_run = day; }
      if (c.mode === 'signup') {
        const cut = now.getTime() - 5 * 60e3;
        const list = (await audience(sb, c.aud, c.since || c.created_at)).filter(p => new Date(p.t).getTime() <= cut);
        if (list.length) { fill = list; extra.since = new Date(Math.max(...list.map(p => new Date(p.t).getTime()))).toISOString(); }
      }
      if (!fill) continue;
      await sb.from('mail_custom').update(Object.assign({ queue: fill.length ? fill : null }, extra)).eq('id', c.id);
      c.queue = fill; Object.assign(c, extra);
      if (!fill.length) continue;
    }
    const s = await drain(sb, c, budget); budget -= s; out += s;
  }
  return out;
}

const FIELDS = ['name', 'subject', 'html', 'aud', 'mode', 'run_at', 'wd', 'hr'];
async function list(sb) {
  const st = {}; ((await sb.from('mail_stats').select('key, sent, last_at, paused')).data || []).forEach(s => { st[s.key] = s; });
  const cu = (await sb.from('mail_custom').select('id, name, subject, html, aud, mode, run_at, wd, hr, active, done, sent, last_at, queue').order('created_at', { ascending: false })).data || [];
  const nv = await navidadList(sb);
  return {
    today: (st['d:' + today()] || {}).sent || 0, cap: DAY, left: Math.max(0, CAP - ((st['d:' + today()] || {}).sent || 0)),
    campaigns: [{ key: 'navidad', name: 'Promo Navidad 50%', sub: 'Mentoría a $300 con el código NAVIDAD50, hasta el 31 de diciembre', total: nv.all.length, sent: nv.all.filter(p => nv.done.has(p.e)).length, last: nv.st.navidad_at || null }],
    auto: AUTO.filter(a => !a.campaign).map(a => ({ key: a.key, name: a.name, when: a.when, active: !a.done && !(st[a.key] || {}).paused, campaign: !!a.campaign, sent: (st[a.key] || {}).sent || 0, last: (st[a.key] || {}).last_at || null })),
    custom: cu.map(c => Object.assign({}, c, { queue: undefined, pending: (c.queue || []).length }))
  };
}

async function api(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'method' });
  if (!process.env.SUPABASE_SERVICE_KEY) return res.status(500).json({ error: 'missing_keys' });
  const sb = createClient(SB_URL, process.env.SUPABASE_SERVICE_KEY, { auth: { persistSession: false } });
  const tok = String(req.headers.authorization || '').replace(/^Bearer /, '');
  const u = tok ? (await sb.auth.getUser(tok)).data : null;
  if (!u || !u.user) return res.status(401).json({ error: 'auth' });
  const me = (await sb.from('profiles').select('role, email, full_name').eq('id', u.user.id).maybeSingle()).data;
  if (!me || me.role !== 'admin') return res.status(403).json({ error: 'admin' });
  const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});
  const act = body.act, m = body.mail || {};
  if (act === 'list') return res.status(200).json(await list(sb));
  if (act === 'preview') {
    const a = AUTO.find(x => x.key === body.key); if (!a) return res.status(404).json({ error: 'no' });
    return res.status(200).json({ name: a.name, subject: a.subject, html: a.sample() });
  }
  if (act === 'auto') {
    const a = AUTO.find(x => x.key === body.key); if (!a) return res.status(404).json({ error: 'no' });
    const lg = (await sb.from('mail_log').select('email, sent_at').eq('key', a.key).order('sent_at', { ascending: false }).limit(200)).data || [];
    const em = [...new Set(lg.map(x => x.email))], nm = {};
    if (em.length) ((await sb.from('profiles').select('email, full_name').in('email', em)).data || []).forEach(p => { nm[String(p.email).toLowerCase()] = p.full_name; });
    return res.status(200).json({ key: a.key, name: a.name, when: a.when, who: a.who, done: !!a.done, paused: !(await on(sb, a.key)),
      log: lg.map(x => ({ e: x.email, n: nm[x.email] || '', at: x.sent_at })) });
  }
  if (act === 'toggle') {
    const a = AUTO.find(x => x.key === body.key); if (!a || a.done || a.campaign) return res.status(400).json({ error: 'no' });
    const r = await sb.from('mail_stats').upsert({ key: a.key, paused: !body.on }, { onConflict: 'key' });
    if (r.error) return res.status(500).json({ error: r.error.message });
    return res.status(200).json({ ok: true, list: await list(sb) });
  }
  if (act === 'who') {
    const left = await budget(sb);
    if (body.key === 'navidad') {
      const nv = await navidadList(sb); let i = 0;
      const rows = nv.all.map(p => { if (nv.done.has(p.e)) return Object.assign(p, { s: 0 }); const d = i < left ? 1 : 2 + Math.floor((i - left) / CAP); i++; return Object.assign(p, { s: d }); });
      return res.status(200).json({ list: rows, sent: nv.done.size, at: nv.st.navidad_at || null, today: Math.min(left, rows.filter(r => r.s).length) });
    }
    const rows = await audience(sb, body.aud || 'all');
    return res.status(200).json({ list: rows.map((p, i) => ({ e: p.e, n: p.n, s: i < left ? 1 : 2 + Math.floor((i - left) / CAP) })), sent: 0, today: Math.min(left, rows.length) });
  }
  if (act === 'count') return res.status(200).json({ n: (await audience(sb, body.aud || 'all')).length });
  if (act === 'test') {
    const ok = await resend([render(m, { e: String(me.email).toLowerCase(), n: String(me.full_name || '').split(' ')[0] })]);
    if (ok) await bump(sb, 'test', 1);
    return res.status(ok ? 200 : 500).json({ ok: !!ok });
  }
  if (act === 'del') { if (m.id) await sb.from('mail_custom').delete().eq('id', m.id); return res.status(200).json({ ok: true, list: await list(sb) }); }
  const row = {}; FIELDS.forEach(k => { if (m[k] !== undefined) row[k] = m[k] === '' ? null : m[k]; });
  row.name = String(row.name || row.subject || 'Correo').slice(0, 60);
  row.updated_at = new Date().toISOString();
  if (act === 'pause') { row.active = false; row.queue = null; }
  if (act === 'on') {
    row.active = true; row.done = false; row.last_run = null; row.queue = null;
    if (row.mode === 'signup') row.since = new Date().toISOString();
    if (row.mode === 'now') row.queue = await audience(sb, row.aud || 'all');
  }
  const r = m.id ? await sb.from('mail_custom').update(row).eq('id', m.id).select('*').single() : await sb.from('mail_custom').insert(row).select('*').single();
  if (r.error) return res.status(500).json({ error: r.error.message });
  if (act === 'on' && row.mode === 'now' && r.data.queue && r.data.queue.length) await drain(sb, r.data, CAP - await sentToday(sb));
  return res.status(200).json({ ok: true, list: await list(sb) });
}

module.exports = { bump, on, api, tick, AUTO, navidadList, budget };
