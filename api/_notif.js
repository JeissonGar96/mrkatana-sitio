// api/_notif.js
// Notificaciones de la app: las guarda en la tabla notifications (campana) y las manda al celular.
// - add(sb, filas): guarda avisos (no repite gracias a la columna dedupe)
// - run(req): lo llama /api/notify-live?tick=1 cada 5 minutos (Supabase pg_cron) y la app al abrirse.
//   Revisa fechas (1-1 mañana, accesos por vencer), calendario, journal y ranking, y manda al celular
//   lo que todavía no se mandó. Con ?push=1 solo manda lo pendiente (lo usa Admin al enviar un anuncio).
// No necesita clave: todo es idempotente y el tick tiene freno de 3 minutos.

const webpush = require('web-push');
const { createClient } = require('@supabase/supabase-js');
const M = require('./_mail');

const SB_URL = 'https://rxyezbyvwqwihggechsc.supabase.co';
const VAPID_PUBLIC = 'BFq0c3NiHS9LLzjgZJImePJ7dXBAvG-EYgRF8v8tI4jWfwdVLEDI7BetU4bfVhs9fhKZQ88nAVsmq9ZhyXh18oc';
const SITE = 'https://www.mrkatanafx.com';
const PREF = { class: 'notify_class', mtg: 'notify_mtg', exp: 'notify_pay', pay: 'notify_pay', cal: 'notify_calendar', journal: 'notify_journal', rank: 'notify_rank', news: 'notify_news' };
const MES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
const DIA = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
const EC = -5 * 3600e3, MX = -6 * 3600e3; // Ecuador y Ciudad de México (sin horario de verano)

const ymd = (ms, off) => new Date(ms + off).toISOString().slice(0, 10);
function fecha(iso) { // "jueves 6 nov · 4:00 pm" (hora de Ecuador)
  const d = new Date(new Date(iso).getTime() + EC);
  let h = d.getUTCHours(), m = d.getUTCMinutes(), ap = h >= 12 ? 'pm' : 'am'; h = h % 12 || 12;
  return DIA[d.getUTCDay()] + ' ' + d.getUTCDate() + ' ' + MES[d.getUTCMonth()].slice(0, 3) + ' · ' + h + ':' + String(m).padStart(2, '0') + ' ' + ap;
}

async function add(sb, rows) {
  rows = [].concat(rows || []).filter(Boolean);
  if (!rows.length) return 0;
  const r = await sb.from('notifications').upsert(rows, { onConflict: 'dedupe', ignoreDuplicates: true });
  if (r.error) console.log('notif add', r.error.message);
  return rows.length;
}

// ¿Quiénes reciben un aviso de grupo? (igual que notif_seg_ok en la base)
function inSeg(p, seg, set) {
  const now = Date.now(), team = p.role === 'admin' || p.role === 'staff';
  const mem = p.membership_end && new Date(p.membership_end + 'T23:59:59Z').getTime() >= now;
  const live = p.live_end && new Date(p.live_end).getTime() > now;
  if (seg === 'all') return true;
  if (seg === 'paid') return team || mem || live;
  if (seg === 'live') return team || live;
  if (seg === 'free') return !team && !mem && !live;
  if (seg === 'course') return team || (p.membership_end && new Date(p.membership_end).getTime() > now);
  if (seg === 'cal') return !(set[p.id] && set[p.id].notify_calendar === false);
  return false;
}
const wants = (set, uid, kind) => {
  const k = PREF[kind], s = set[uid];
  return !s || !k || s[k] !== false;
};

// Manda al celular (y por correo los anuncios que lo piden) lo que aún no se mandó
async function pushPending(sb) {
  const now = new Date().toISOString(), since = new Date(Date.now() - 3 * 3600e3).toISOString();
  const cl = await sb.from('notifications').update({ pushed_at: now }).is('pushed_at', null).gte('created_at', since).select('*');
  const list = (cl.data || []);
  if (!list.length) return { pushed: 0 };
  const people = (await sb.from('profiles').select('id, email, full_name, role, membership_end, live_end')).data || [];
  const set = {}; ((await sb.from('user_settings').select('*')).data || []).forEach(s => { set[s.id] = s; });
  // Varias clases nuevas juntas: un solo aviso
  const cls = list.filter(n => n.kind === 'class'), msgs = [];
  list.filter(n => n.kind !== 'class' || cls.length < 3).forEach(n => msgs.push(n));
  if (cls.length >= 3) msgs.push({ id: 'cls', kind: 'class', segment: 'course', title: cls.length + ' clases nuevas en el curso', body: 'Entra a verlas en el curso.', link: 'clases' });
  const sends = []; // { uid, n }
  const mails = []; // anuncios por correo
  msgs.forEach(n => {
    const ids = n.user_id ? [n.user_id] : people.filter(p => inSeg(p, n.segment, set)).map(p => p.id);
    if (!(n.data && n.data.nopush)) ids.filter(uid => wants(set, uid, n.kind)).forEach(uid => sends.push({ uid, n }));
    if (n.kind === 'news' && n.email && !n.user_id) people.filter(p => p.email && inSeg(p, n.segment, set) && wants(set, p.id, 'news')).forEach(p => mails.push({ p, n }));
  });
  let pushed = 0, mailed = 0;
  if (process.env.VAPID_PRIVATE_KEY && sends.length) {
    webpush.setVapidDetails('mailto:soporte@mrkatanafx.com', VAPID_PUBLIC, process.env.VAPID_PRIVATE_KEY.trim());
    const uids = [...new Set(sends.map(s => s.uid))];
    const subs = (await sb.from('push_subscriptions').select('id, user_id, endpoint, p256dh, auth').in('user_id', uids)).data || [];
    const byU = {}; subs.forEach(s => { (byU[s.user_id] = byU[s.user_id] || []).push(s); });
    await Promise.all(sends.flatMap(({ uid, n }) => (byU[uid] || []).map(s => {
      const msg = JSON.stringify({ title: n.title, body: n.body || (n.kind === 'mtg' && n.data && n.data.at ? fecha(n.data.at) + ' con Mr Katana' : 'Mr Katana FX'), url: '/app/' + (n.link === 'journal' ? 'herramientas' : (n.link || '')), tag: n.kind + '-' + n.id });
      return webpush.sendNotification({ endpoint: s.endpoint, keys: { p256dh: s.p256dh, auth: s.auth } }, msg, { TTL: 3600 })
        .then(() => { pushed++; })
        .catch(e => { if (e.statusCode === 404 || e.statusCode === 410) return sb.from('push_subscriptions').delete().eq('id', s.id); });
    })));
  }
  if (process.env.RESEND_API_KEY && mails.length && await require('./_mails').on(sb, 'aviso')) {
    const esc = s => String(s || '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
    const html = n => M.page({ art: 'aviso', eyebrow: 'Mr Katana FX', title: esc(n.title), body: '<div style="white-space:pre-line;">' + M.p(esc(n.body)) + '</div>', cta: 'Abrir la plataforma', url: SITE + '/app' });
    for (let i = 0; i < mails.length; i += 100) {
      const part = mails.slice(i, i + 100);
      const batch = await require('./_mails').apply(sb, 'aviso', part.map(({ p, n }) => ({ from: 'Mr Katana FX <noreply@mrkatanafx.com>', to: [p.email], subject: n.title, html: html(n) })),
        (m, j) => ({ titulo: esc(part[j].n.title), mensaje: esc(part[j].n.body), nombre: esc(String(part[j].p.full_name || '').split(' ')[0]) }));
      const r = await fetch('https://api.resend.com/emails/batch', { method: 'POST', headers: { Authorization: 'Bearer ' + process.env.RESEND_API_KEY.trim(), 'Content-Type': 'application/json' }, body: JSON.stringify(batch) }).catch(() => null);
      if (r && r.ok) mailed += batch.length;
    }
    await require('./_mails').bump(sb, 'aviso', mailed, mails.map(m => m.p.email));
  }
  return { pushed, mailed, items: list.length };
}

// Reunión 1-1 en las próximas 24 horas
async function mtgSoon(sb) {
  const now = Date.now();
  const r = await sb.from('meetings_1on1').select('id, student_id, scheduled_at, status, created_at')
    .gt('scheduled_at', new Date(now).toISOString()).lte('scheduled_at', ymd(now + 24 * 3600e3, EC) + 'T23:59:59-05:00'); // hasta el fin de mañana (hora Ecuador)
  return add(sb, (r.data || []).filter(m => m.student_id && m.status !== 'cancelled' && new Date(m.created_at).getTime() < now - 2 * 3600e3).map(m => ({
    user_id: m.student_id, kind: 'mtg', link: 'reuniones', data: { at: m.scheduled_at, mtg: m.id },
    title: ymd(new Date(m.scheduled_at).getTime(), EC) === ymd(now, EC) ? 'Tu reunión 1-1 es hoy' : 'Tu reunión 1-1 es mañana',
    body: fecha(m.scheduled_at) + ' con Mr Katana', dedupe: 'mtg1d:' + m.id + ':' + m.scheduled_at
  })));
}

// Reunión 1-1 en 30 minutos
async function mtg30(sb) {
  const now = Date.now();
  const r = await sb.from('meetings_1on1').select('id, student_id, scheduled_at, status')
    .gt('scheduled_at', new Date(now).toISOString()).lte('scheduled_at', new Date(now + 35 * 60e3).toISOString());
  return add(sb, (r.data || []).filter(m => m.student_id && m.status !== 'cancelled').map(m => ({
    user_id: m.student_id, kind: 'mtg', link: 'reuniones', data: { at: m.scheduled_at, mtg: m.id },
    title: 'Tu reunión 1-1 empieza en ' + Math.max(1, Math.round((new Date(m.scheduled_at).getTime() - now) / 60000)) + ' min',
    body: 'Entra desde la pestaña 1-1 cuando sea la hora.', dedupe: 'mtg30:' + m.id + ':' + m.scheduled_at
  })));
}

// Accesos por vencer: 7 días y 1 día antes
async function expiring(sb) {
  const now = Date.now(), until = new Date(now + 7 * 864e5);
  const [pr, ar] = await Promise.all([
    sb.from('profiles').select('id, role, membership_end, live_end, live_plan')
      .or('membership_end.lte.' + until.toISOString().slice(0, 10) + ',live_end.lte.' + until.toISOString()),
    sb.from('auto_renew').select('user_id, live, active')
  ]);
  const auto = {}; (ar.data || []).forEach(a => { if (a.active) auto[a.user_id] = a; });
  const rows = [];
  (pr.data || []).forEach(p => {
    if (p.role === 'admin' || p.role === 'staff') return;
    const one = (end, kind, label) => {
      const left = (end - now) / 864e5; if (!(left > 0 && left <= 7)) return;
      const w = left <= 1.05 ? 1 : 7; if (w === 7 && left <= 1.05) return;
      const day = new Date(end).toISOString().slice(0, 10);
      const renew = kind === 'l' && auto[p.id] && auto[p.id].live;
      rows.push({ user_id: p.id, kind: 'exp', link: 'perfil', dedupe: 'exp' + w + ':' + kind + ':' + p.id + ':' + day,
        title: 'Tu acceso a ' + label + (w === 1 ? ' vence mañana' : ' vence en 7 días'),
        body: renew ? 'Se renueva solo con tu tarjeta guardada.' : 'Renuévalo desde Ajustes > Membresía para no perderlo.' });
    };
    if (p.membership_end && p.membership_end < '2090-01-01') one(new Date(p.membership_end + 'T23:59:59-05:00').getTime(), 'm', 'las clases');
    if (p.live_end) one(new Date(p.live_end).getTime(), 'l', 'En vivo');
  });
  return add(sb, rows);
}

// Noticia de alto impacto en 30 minutos (solo para quien lo activó)
async function calendar(sb, origin) {
  const r = await fetch(origin + '/api/calendar', { signal: AbortSignal.timeout(9000) }).then(x => x.json()).catch(() => null);
  if (!r || !Array.isArray(r.events)) return 0;
  const now = Date.now(), rows = [];
  r.events.forEach(e => {
    if (e.impact !== 'high' || !e.isoDate) return;
    const m = String(e.time || '').match(/(\d{1,2}):(\d{2})\s*([AP])M/i); if (!m) return;
    let h = (+m[1]) % 12 + (/p/i.test(m[3]) ? 12 : 0);
    const at = Date.parse(e.isoDate + 'T' + String(h).padStart(2, '0') + ':' + m[2] + ':00-05:00');
    const mins = Math.round((at - now) / 60000);
    if (!(mins > 0 && mins <= 35)) return;
    rows.push({ segment: 'cal', kind: 'cal', link: 'dash', title: 'Noticia de alto impacto en ' + mins + ' min',
      body: (e.currency || 'USD') + ' · ' + e.name + ' a las ' + e.time, dedupe: 'cal:' + e.isoDate + ':' + e.name });
  });
  return add(sb, rows);
}

// Journal: a las 8 pm (Ecuador), quien no operó ni marcó "No operé" hoy
async function journal(sb) {
  const now = Date.now(), ecH = new Date(now + EC).getUTCHours(), day = ymd(now, MX), dow = new Date(day + 'T12:00:00Z').getUTCDay();
  if (ecH < 20 || dow === 0 || dow === 6) return 0;
  const acc = (await sb.from('journal_accounts').select('id, user_id, server')).data || [];
  const users = [...new Set(acc.filter(a => !/trial/i.test(a.server || '')).map(a => a.user_id))];
  if (!users.length) return 0;
  const start = new Date(day + 'T00:00:00-06:00').toISOString();
  const [tr, jd] = await Promise.all([
    sb.from('journal_trades').select('user_id, open_time, close_time').in('user_id', users).gte('close_time', start).limit(5000),
    sb.from('journal_days').select('user_id, no_trade').in('user_id', users).eq('day', day)
  ]);
  const mins = {}; (tr.data || []).forEach(t => { mins[t.user_id] = (mins[t.user_id] || 0) + (new Date(t.close_time) - new Date(t.open_time)) / 60000; });
  const nt = {}; (jd.data || []).forEach(j => { if (j.no_trade) nt[j.user_id] = 1; });
  // Quien no lo llenó: recordatorio. Quien sí: felicitación.
  return add(sb, users.map(u => (mins[u] >= 5 || nt[u]) ? {
    user_id: u, kind: 'journal', link: 'journal', dedupe: 'jok:' + u + ':' + day, title: '¡Journal de hoy completo!',
    body: mins[u] >= 5 ? 'Registraste tu día de trading. Sigue así para subir en el ranking.' : 'Marcaste "No operé" y cuidaste tu racha. Bien hecho.' } : {
    user_id: u, kind: 'journal', link: 'journal', dedupe: 'jr:' + u + ':' + day, title: '¿Operaste hoy?',
    body: 'Registra tu trade o marca "No operé" antes de medianoche para no perder tu punto del ranking.' }));
}

// Ranking: una vez al día (desde las 8 am Ecuador). Avisa si subiste de puesto y el cierre del mes.
async function ranking(sb) {
  const now = Date.now(), ecH = new Date(now + EC).getUTCHours(), today = ymd(now, MX), month = today.slice(0, 7);
  if (ecH < 8) return 0;
  const st = ((await sb.from('notif_state').select('v').eq('k', 'rank').maybeSingle()).data || {}).v || {};
  if (st.day === today) return 0;
  const sc = await sb.rpc('journal_rank_scores');
  if (sc.error) return 0;
  const L = (sc.data || []).slice().sort((a, b) => b.score - a.score || b.days - a.days);
  const pos = {}; L.forEach(x => { pos[x.user_id] = 1 + L.filter(y => y.score > x.score || (y.score === x.score && y.days > x.days)).length; });
  const rows = [];
  if (st.month && st.month !== month && st.pos) {
    const mi = +st.month.slice(5, 7) - 1;
    Object.keys(st.pos).forEach(u => rows.push({ user_id: u, kind: 'rank', link: 'dash', dedupe: 'rkm:' + u + ':' + st.month,
      title: 'Cerraste ' + MES[mi] + ' en el puesto ' + st.pos[u] + ' del ranking', body: 'Empieza un mes nuevo: todos arrancan de cero.' }));
  } else if (st.month === month && st.pos) {
    L.forEach(x => { const was = st.pos[x.user_id]; if (was && pos[x.user_id] < was && x.score > 0) rows.push({ user_id: x.user_id, kind: 'rank', link: 'dash', dedupe: 'rk:' + x.user_id + ':' + today,
      title: 'Subiste al puesto ' + pos[x.user_id] + ' del ranking', body: 'Llevas ' + x.days + (x.days === 1 ? ' día' : ' días') + ' operando este mes.' }); });
  }
  await sb.from('notif_state').upsert({ k: 'rank', v: { day: today, month, pos }, at: new Date().toISOString() });
  return add(sb, rows);
}

// Cuentas creadas desde contactos antiguos de Wix (user_metadata.source = 'wix') que nunca entraron:
// 1 vez por semana (lunes desde las 10am Ecuador). A los 30 días: recordatorio. A los 53 días: aviso de cierre
// (se cierra en 7 días). A los 60 días y con el aviso enviado hace 6+ días: se borra la cuenta.
// Si la persona entra aunque sea una vez (last_sign_in_at), nunca se toca. Solo cuentas de Wix.
let wixDay = '';
async function wixClean(sb) {
  const now = new Date(Date.now() + EC), today = now.toISOString().slice(0, 10);
  if (now.getUTCDay() !== 1 || now.getUTCHours() < 10 || wixDay === today) return 'skip';
  const st = ((await sb.from('notif_state').select('v').eq('k', 'wix').maybeSingle()).data || {}).v || {};
  wixDay = today;
  if (st.day === today) return 'skip';
  await sb.from('notif_state').upsert({ k: 'wix', v: { day: today }, at: new Date().toISOString() });
  const users = [];
  for (let page = 1; page < 50; page++) {
    const { data, error } = await sb.auth.admin.listUsers({ page, perPage: 1000 });
    if (error) throw error;
    const l = (data && data.users) || [];
    users.push(...l.filter(u => (u.user_metadata || {}).source === 'wix' && !u.last_sign_in_at));
    if (l.length < 1000) break;
  }
  const th = ((await sb.from('site_settings').select('theme').eq('id', 6).maybeSingle()).data || {}).theme || {};
  const off = new Set(th.bajas || []);
  const D = 864e5, out = { remind: 0, warn: 0, deleted: 0 }, mails = [];
  const fmt = t => { const d = new Date(t + EC); return d.getUTCDate() + ' de ' + MES[d.getUTCMonth()]; };
  for (const u of users) {
    const md = u.user_metadata || {}, age = (Date.now() - new Date(u.created_at).getTime()) / D, email = String(u.email || '').toLowerCase();
    const crear = SITE + '/login?crear=' + encodeURIComponent(email);
    if (age >= 60 && md.wix_warn && Date.now() - new Date(md.wix_warn).getTime() >= 6 * D) {
      const { count } = await sb.from('purchases').select('id', { count: 'exact', head: true }).eq('user_id', u.id);
      if (count) continue; // por seguridad: si tiene algo comprado o asignado, no se borra
      const r = await sb.auth.admin.deleteUser(u.id).catch(e => ({ error: e }));
      if (!r.error) out.deleted++;
    } else if (age >= 53 && !md.wix_warn) {
      const close = fmt(Date.now() + 7 * D);
      await sb.auth.admin.updateUserById(u.id, { user_metadata: Object.assign({}, md, { wix_warn: new Date().toISOString() }) });
      out.warn++;
      if (!off.has(email)) mails.push({ _v: { fecha: close, link: crear }, to: email, subject: 'Tu cuenta de Mr Katana se cerrará el ' + close, html: M.page({ art: 'aviso', eyebrow: 'Mr Katana FX', title: 'Tu cuenta se cerrará<br>por inactividad',
        body: M.p('Hola, hace casi 2 meses te dejamos una cuenta gratis en la nueva plataforma de Mr Katana, pero todavía no has entrado. Si no la activas, la cerraremos el ' + M.b(close) + ' y borraremos tus datos.', true) +
          M.p('Si quieres conservarla, solo crea tu contraseña. Toma menos de un minuto.', true),
        cta: 'Crear mi contraseña', url: crear }) });
    } else if (age >= 30 && !md.wix_r1 && !md.wix_warn) {
      await sb.auth.admin.updateUserById(u.id, { user_metadata: Object.assign({}, md, { wix_r1: new Date().toISOString() }) });
      out.remind++;
      if (!off.has(email)) mails.push({ _v: { link: crear }, to: email, subject: 'No olvides crear tu contraseña', html: M.page({ art: 'aviso', eyebrow: 'Mr Katana FX', title: 'Tu cuenta gratis<br>te está esperando',
        body: M.p('Hola, hace un mes te dejamos una cuenta gratis en la nueva plataforma de Mr Katana. Solo falta que crees tu contraseña para empezar a usar el journal automático, el ranking con premios y el calendario económico.', true),
        cta: 'Crear mi contraseña', url: crear, note: 'Toma menos de un minuto.' }) });
    }
  }
  const wOn = await require('./_mails').on(sb, 'wixw'), rOn = await require('./_mails').on(sb, 'wixr');
  const keep = mails.filter(m => /cerrar/.test(m.subject) ? wOn : rOn); mails.length = 0; mails.push(...keep);
  const MS = require('./_mails'), Tw = await MS.tpl(sb, 'wixw'), Tr = await MS.tpl(sb, 'wixr');
  mails.forEach(m => { const v = m._v || {}; delete m._v; Object.assign(m, MS.ov(/cerrar/.test(m.subject) ? Tw : Tr, m, v)); });
  if (process.env.RESEND_API_KEY && mails.length) {
    for (let i = 0; i < mails.length; i += 100) {
      const batch = mails.slice(i, i + 100).map(m => Object.assign({ from: 'Mr Katana FX <noreply@mrkatanafx.com>' }, m));
      const w = batch.filter(m => /cerrar/.test(m.subject)).length;
      await require('./_mails').bump(sb, 'wixw', w, batch.filter(m => /cerrar/.test(m.subject)).map(m => m.to)); await require('./_mails').bump(sb, 'wixr', batch.length - w, batch.filter(m => !/cerrar/.test(m.subject)).map(m => m.to));
      await fetch('https://api.resend.com/emails/batch', { method: 'POST', headers: { Authorization: 'Bearer ' + process.env.RESEND_API_KEY.trim(), 'Content-Type': 'application/json' }, body: JSON.stringify(batch) }).catch(() => null);
    }
  }
  return out;
}

// Ranking: recordar elegir (o conectar) la cuenta del mes. Hasta 50 alumnos por día, una vez al mes cada uno,
// desde las 9 am (Ecuador). Si tiene avisos en el celular le llega el aviso; si no, el correo (Resend: 100 al día).
async function pickRemind(sb) {
  const now = Date.now(), ecH = new Date(now + EC).getUTCHours(), today = ymd(now, MX), month = today.slice(0, 7);
  if (ecH < 9) return 0;
  const dayStart = new Date(today + 'T00:00:00-06:00').toISOString();
  const sent = await sb.from('notifications').select('id', { count: 'exact', head: true }).like('dedupe', 'pk:%:' + month).gte('created_at', dayStart);
  const left = 50 - (sent.count || 0);
  if (sent.error || left <= 0) return 0;
  const [pf, pk, ac, old, st] = await Promise.all([
    sb.from('profiles').select('id, email, full_name, role'),
    sb.from('journal_rank_picks').select('user_id').eq('month', month + '-01'),
    sb.from('journal_accounts').select('user_id, server, broker, balance, currency'),
    sb.from('notifications').select('user_id').like('dedupe', 'pk:%:' + month),
    sb.from('user_settings').select('id, notify_rank')
  ]);
  if (pf.error || pk.error || old.error) return 0;
  const picked = new Set((pk.data || []).map(x => x.user_id)), done = new Set((old.data || []).map(x => x.user_id));
  const off = new Set((st.data || []).filter(x => x.notify_rank === false).map(x => x.id));
  // Cuentas válidas por alumno (no demo; Exness con $100 o más). Con una sola, ya participa con esa.
  const nAcc = {}; (ac.data || []).filter(a => !/trial/i.test(a.server || '') && (a.broker !== 'exness' || (+a.balance || 0) / ((a.currency || '').toUpperCase() === 'USC' ? 100 : 1) >= 100)).forEach(a => { nAcc[a.user_id] = (nAcc[a.user_id] || 0) + 1; });
  const hasAcc = new Set(Object.keys(nAcc));
  const who = (pf.data || []).filter(p => p.role !== 'admin' && p.role !== 'staff' && nAcc[p.id] !== 1 && !picked.has(p.id) && !done.has(p.id) && !off.has(p.id)).slice(0, left);
  if (!who.length) return 0;
  const mes = MES[+month.slice(5, 7) - 1];
  const msg = p => hasAcc.has(p.id)
    ? { link: 'dash', title: 'Elige tu cuenta para el ranking de ' + mes, body: 'Tienes varias cuentas: entra a "Mi progreso" y elige con cuál compites. Sin elegir no participas. Cuentan tus operaciones desde el 1 de ' + mes + '.' }
    : { link: 'journal', title: 'Conecta tu cuenta y entra al ranking de ' + mes, body: 'Conecta gratis tu cuenta de Exness o Funding Pips en el Journal y elígela para participar: cuentan tus operaciones desde el 1 de ' + mes + '.' };
  await add(sb, who.map(p => Object.assign({ user_id: p.id, kind: 'rank', dedupe: 'pk:' + p.id + ':' + month }, msg(p))));
  // Correo solo a quien no tiene avisos en el celular (app instalada con avisos activados)
  const subs = (await sb.from('push_subscriptions').select('user_id').in('user_id', who.map(p => p.id))).data || [];
  const push = new Set(subs.map(s => s.user_id));
  const mails = !(await require('./_mails').on(sb, 'rank')) ? [] : who.filter(p => p.email && !push.has(p.id));
  if (process.env.RESEND_API_KEY && mails.length) {
    const batch = mails.map(p => { const m = msg(p); return { from: 'Mr Katana FX <noreply@mrkatanafx.com>', to: [p.email], subject: m.title,
      html: M.page({ art: 'aviso', eyebrow: 'Ranking de ' + mes, title: M.esc(m.title), body: M.p(M.esc(m.body)), cta: hasAcc.has(p.id) ? 'Elegir mi cuenta' : 'Conectar mi cuenta', url: SITE + '/app' }) }; });
    await require('./_mails').apply(sb, 'rank', batch, (x, j) => { const p = mails[j], m = msg(p); return { mes, titulo: M.esc(m.title), mensaje: M.esc(m.body), boton: hasAcc.has(p.id) ? 'Elegir mi cuenta' : 'Conectar mi cuenta', nombre: M.esc(String(p.full_name || '').split(' ')[0]) }; });
    await require('./_mails').bump(sb, 'rank', batch.length, batch.map(m => m.to[0]));
    await fetch('https://api.resend.com/emails/batch', { method: 'POST', headers: { Authorization: 'Bearer ' + process.env.RESEND_API_KEY.trim(), 'Content-Type': 'application/json' }, body: JSON.stringify(batch) }).catch(() => null);
  }
  return who.length;
}

// Prueba gratis de Kairus: un día antes de terminar, aviso en la campana/celular y un correo con el botón para comprar
async function kairusTrial(sb) {
  const now = Date.now();
  const tr = await sb.from('tv_access').select('user_id, expires_at').eq('plan_id', 'kairus_trial').eq('status', 'ok')
    .gt('expires_at', new Date(now).toISOString()).lte('expires_at', new Date(now + 26 * 3600e3).toISOString());
  const list = tr.data || [];
  if (!list.length) return 0;
  const old = await sb.from('notifications').select('dedupe').in('dedupe', list.map(x => 'kt:' + x.user_id));
  if (old.error) return 0;
  const done = new Set((old.data || []).map(x => x.dedupe));
  const todo = list.filter(x => !done.has('kt:' + x.user_id));
  if (!todo.length) return 0;
  const title = 'Tu prueba de Kairus termina mañana', body = 'Si te gustó, actívalo desde Herramientas para no perder el acceso. El tiempo se suma al final de tu prueba.';
  await add(sb, todo.map(x => ({ user_id: x.user_id, kind: 'exp', link: 'herramientas', dedupe: 'kt:' + x.user_id, title, body })));
  const pf = (await sb.from('profiles').select('id, email, full_name').in('id', todo.map(x => x.user_id))).data || [];
  const mails = !(await require('./_mails').on(sb, 'kairus')) ? [] : pf.filter(p => p.email);
  if (process.env.RESEND_API_KEY && mails.length) {
    const batch = mails.map(p => ({ from: 'Mr Katana FX <noreply@mrkatanafx.com>', to: [p.email], subject: title,
      html: M.page({ art: 'aviso', eyebrow: 'Indicador Kairus', title: 'Tu prueba termina<br>mañana', sub: 'Te queda un día de Kairus gratis.',
        body: M.p('Hola' + (p.full_name ? ' ' + M.b(M.esc(String(p.full_name).split(' ')[0])) : '') + ', mañana termina tu prueba gratis de ' + M.b('Kairus') + ' y TradingView te quitará el acceso.', true) +
          M.p('Si te sirvió, actívalo desde ' + M.b('Herramientas') + ' para seguir usándolo. Si lo compras hoy, el tiempo se suma al final de tu prueba y no pierdes ningún día.', true),
        cta: 'Activar Kairus', url: SITE + '/app/herramientas/kairus', note: 'Desde $75 al mes.' }) }));
    await require('./_mails').apply(sb, 'kairus', batch, (x, j) => ({ nombre: M.esc(String(mails[j].full_name || '').split(' ')[0]) }));
    await require('./_mails').bump(sb, 'kairus', batch.length, batch.map(m => m.to[0]));
    await fetch('https://api.resend.com/emails/batch', { method: 'POST', headers: { Authorization: 'Bearer ' + process.env.RESEND_API_KEY.trim(), 'Content-Type': 'application/json' }, body: JSON.stringify(batch) }).catch(() => null);
  }
  return todo.length;
}

// Aviso al admin cada vez que alguien crea una cuenta (campanita + celular). Solo lee; escribe solo si hay registros nuevos.
async function newSignups(sb) {
  const since = new Date(Date.now() - 2 * 3600e3).toISOString();
  const nw = ((await sb.from('profiles').select('id, full_name, email, country, created_at, role').gte('created_at', since)).data || [])
    .filter(p => p.role !== 'admin' && p.role !== 'staff');
  if (!nw.length) return 0;
  const admins = ((await sb.from('profiles').select('id').eq('role', 'admin')).data || []).map(a => a.id);
  if (!admins.length) return 0;
  const rows = [];
  nw.forEach(p => admins.forEach(a => {
    const who = (p.full_name || '').trim() || String(p.email || '').split('@')[0] || 'Alguien';
    rows.push({ user_id: a, kind: 'signup', link: 'admin', dedupe: 'su:' + p.id + ':' + a,
      title: 'Nueva cuenta: ' + who, body: (p.country ? p.country + ' · ' : '') + 'Escríbele desde Admin > Resumen.' });
  }));
  const old = await sb.from('notifications').select('dedupe').in('dedupe', rows.map(r => r.dedupe));
  if (old.error) return 0;
  const done = new Set((old.data || []).map(x => x.dedupe));
  return add(sb, rows.filter(r => !done.has(r.dedupe)));
}

let lastTick = 0;
async function run(req) {
  if (!process.env.SUPABASE_SERVICE_KEY) return { error: 'missing_service_key' };
  const sb = createClient(SB_URL, process.env.SUPABASE_SERVICE_KEY, { auth: { persistSession: false } });
  const q = req.query || {};
  if (q.push === '1') return pushPending(sb);
  // Freno: una vuelta cada 3 minutos como máximo (en memoria, sin escribir en la base de datos:
  // escrituras periódicas gastan el "Disk IO budget" de Supabase)
  const cron = !!process.env.CRON_SECRET && (req.headers || {}).authorization === 'Bearer ' + process.env.CRON_SECRET;
  if (!cron && Date.now() - lastTick < 170e3) return { ok: true, skipped: true };
  lastTick = Date.now();
  const host = (req.headers && (req.headers['x-forwarded-host'] || req.headers.host)) || '';
  const origin = host ? 'https://' + host : SITE;
  const out = {};
  for (const [k, f] of [['mtg', mtgSoon], ['mtg30', mtg30], ['exp', expiring], ['cal', s => calendar(s, origin)], ['journal', journal], ['rank', ranking], ['pick', pickRemind], ['wix', wixClean], ['kt', kairusTrial], ['signup', newSignups], ['mails', s => require('./_mails').tick(s)]]) {
    try { out[k] = await f(sb); } catch (e) { out[k] = 'error: ' + e.message; }
  }
  try { Object.assign(out, await pushPending(sb)); } catch (e) { out.push_error = e.message; }
  return out;
}

module.exports = { add, run, fecha };
