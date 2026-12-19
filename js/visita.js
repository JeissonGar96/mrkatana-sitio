// Cuenta 1 visita al día por página y navegador, con su origen (Instagram, TikTok, Google...). Para Admin > Resumen.
(function () {
  try {
    var page = { '/': 'inicio', '/index': 'inicio', '/index.html': 'inicio' }[location.pathname] || location.pathname.replace(/^\/|\.html$/g, '').split('/')[0] || 'inicio';
    var day = new Date().toISOString().slice(0, 10), key = 'mk-vis-' + page;
    if (localStorage.getItem(key) === day) return;
    var q = new URLSearchParams(location.search), u = (q.get('utm_source') || '').toLowerCase(), r = '';
    try { r = document.referrer ? new URL(document.referrer).hostname : ''; } catch (e) {}
    if (r && r.indexOf(location.hostname) !== -1) r = '';
    var t = u || r, src = 'directo';
    if (t) src = /insta|^ig$/.test(t) ? 'instagram' : /tiktok|^tt$/.test(t) ? 'tiktok' : /youtu|^yt$/.test(t) ? 'youtube' : /facebook|fb\.|^fb$/.test(t) ? 'facebook' :
      /google/.test(t) ? 'google' : /whatsapp|wa\.me|^wa$|l\.wl\.co/.test(t) ? 'whatsapp' : (u ? u.slice(0, 20) : 'otro');
    fetch('https://rxyezbyvwqwihggechsc.supabase.co/rest/v1/rpc/track_visit', {
      method: 'POST', keepalive: true,
      headers: { 'Content-Type': 'application/json', apikey: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJ4eWV6Ynl2d3F3aWhnZ2VjaHNjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzMzNzA3NDEsImV4cCI6MjA4ODk0Njc0MX0.1JSsDMb08NiHwrRtzgp46UZ5pqTuUTGTkpKIOmm9WRc' },
      body: JSON.stringify({ p_page: page, p_src: src })
    }).then(function (x) { if (x.ok) localStorage.setItem(key, day); }, function () {});
  } catch (e) {}
})();
