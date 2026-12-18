"""Builds the four service reels (one per service) from a shared skeleton. Each reel: hook, tension, navy contrast, fix, end card."""
import os

BASE_CSS = r"""
@font-face{font-family:"Bricolage";src:url(assets/fonts/bricolage.woff2) format("woff2");font-weight:200 800}
@font-face{font-family:"Figtree";src:url(assets/fonts/figtree.woff2) format("woff2");font-weight:300 900}
:root{--blue:#1560BD;--deep:#0B2F68;--ink:#1A2640;--slate:#5A6782;--tint:#EEF4FC;--amber:#FFB648;--red:#D93A40;--green:#1E7A4C}
*{box-sizing:border-box;margin:0;padding:0}
html,body{width:1080px;height:1920px;overflow:hidden;background:var(--blue)}
#stage{position:relative;width:1080px;height:1920px;overflow:hidden;font-family:"Figtree",sans-serif;color:#fff}
#ground{position:absolute;inset:0;background:var(--blue)}
#navy{position:absolute;inset:0;background:var(--deep);opacity:0}
#grid{position:absolute;inset:-34px;background-image:radial-gradient(rgba(255,255,255,.16) 1.6px,transparent 2.2px);background-size:34px 34px}
.scene{position:absolute;inset:0;visibility:hidden;z-index:0}
.h1{position:absolute;left:120px;top:410px;width:768px;font-family:"Bricolage";font-weight:800;font-size:104px;line-height:.98;letter-spacing:-.03em}
.hl{color:var(--amber)}
#logo{position:absolute;left:120px;top:300px;width:230px;z-index:2}
#label{position:absolute;right:192px;top:306px;font-size:30px;font-weight:600;color:rgba(255,255,255,.88);z-index:2}
.ghost{position:absolute;left:60px;top:1310px;font-family:"Bricolage";font-weight:800;font-size:420px;line-height:.8;letter-spacing:-.05em;color:transparent;-webkit-text-stroke:4px rgba(255,255,255,.2);white-space:nowrap;opacity:0}
.card{position:absolute;left:120px;top:690px;width:660px;background:#fff;border-radius:36px;color:var(--deep);box-shadow:0 30px 80px rgba(5,20,60,.35);opacity:0}
.row{display:flex;align-items:center;gap:18px}
.sub{font-size:28px;font-weight:600;color:var(--slate);line-height:1.2}
.strong{font-size:30px;font-weight:800;color:var(--ink);line-height:1.2}
.ic{width:56px;height:56px;border-radius:50%;display:flex;align-items:center;justify-content:center;flex:none}
.pillr{background:var(--red);color:#fff;font-size:28px;font-weight:800;border-radius:999px;padding:8px 20px}
.big{font-family:"Bricolage";font-weight:800;font-size:200px;line-height:.85;letter-spacing:-.04em;color:var(--red)}
.lt{font-family:"Bricolage";font-weight:800;font-size:46px;line-height:1.05;letter-spacing:-.02em;margin-top:18px}
.ls{font-size:30px;font-weight:600;color:var(--slate);margin-top:14px;line-height:1.25}
.ctitle{font-family:"Bricolage";font-weight:800;font-size:44px;letter-spacing:-.02em}
.tick{width:48px;height:48px;border-radius:50%;background:var(--green);display:flex;align-items:center;justify-content:center;flex:none}
#tap{position:absolute;width:84px;height:84px;margin:-42px 0 0 -42px;border-radius:50%;background:rgba(21,96,189,.35);border:4px solid #fff;opacity:0;z-index:5}
.fground{position:absolute;inset:0;background:var(--deep)}
.fgrid{position:absolute;inset:-34px;background-image:radial-gradient(rgba(255,255,255,.14) 1.6px,transparent 2.2px);background-size:34px 34px}
#endLogo{position:absolute;left:120px;top:420px;width:330px}
#pill{position:absolute;left:120px;top:900px;display:flex;align-items:center;gap:16px;background:#fff;color:var(--blue);font-size:42px;font-weight:800;border-radius:999px;padding:24px 40px}
#url{position:absolute;left:124px;top:1050px;font-size:36px;font-weight:700;color:rgba(255,255,255,.9)}
#sendln{position:absolute;left:120px;top:1130px;width:640px;font-size:32px;font-weight:700;line-height:1.25;color:#fff;display:flex;gap:14px;align-items:flex-start;opacity:0}
#sendln svg{flex:none;margin-top:4px}
#sendln span{text-wrap:balance;max-width:560px}
"""

TICK = '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>'
PHONE = '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="{c}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/></svg>'
SEARCH = '<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#5A6782" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>'
STAR = '<svg width="24" height="24" viewBox="0 0 24 24" fill="#FFB648" aria-hidden="true"><path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5-4.8-4.6 6.6-.9z"/></svg>'
SEND = '<svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#1560BD" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 2 11 13"/><path d="M22 2 15 22l-4-9-9-4 20-7z"/></svg>'

COMMON_JS = r"""
const { p, set, spring, lerp } = E;
const $ = id => document.getElementById(id);
function headline(id, t, tin, tout) {
  if (t < tin - 0.01 || t >= tout + 0.2) { set('#' + id, { o: 0 }); return; }
  set('#' + id, { o: 1, blur: 0 });
  if (tin <= 0) E.wordsIn('#' + id, 1, 0); else E.wordsIn('#' + id, t, tin, { gap: 0.09, dur: 0.16 });
  if (t >= tout) E.blurOut('#' + id, t, tout, 0.16);
}
function cardIO(id, t, tin, tout, from) {
  if (t < tin || t >= tout + 0.2) { set('#' + id, { o: 0 }); return 0; }
  const k = tin <= 0 ? 1 : p(t, tin, 0.35, 'outExpo');
  const out = p(t, tout, 0.18, 'in3');
  set('#' + id, { o: k * (1 - out), y: lerp(from, 0, k) - 30 * out, blur: out * 10 + (1 - k) * 6 });
  return k;
}
function ghost(id, t, tin, tout) {
  const k = tin <= 0 ? 1 : p(t, tin, 0.4, 'out3'), out = p(t, tout, 0.2, 'in3');
  set('#' + id, { o: (t >= tin && t < tout + 0.2) ? k * (1 - out) : 0, x: -20 * (t - tin) });
}
function land(id, t, t0, from, disp) {
  // rows that are not there yet take no space (they arrive like notifications)
  if (disp) $(id).style.display = t >= t0 ? disp : 'none';
  const k = spring(t - t0, 0.8, 15);
  set('#' + id, { o: t >= t0 ? Math.min(1, (t - t0) / 0.08) : 0, y: lerp(from, 0, k) });
}
function tapAt(id, t, t0) {
  const k = t - t0;
  if (k > -0.12 && k < 0.32) {
    const r = $(id).getBoundingClientRect();
    $('tap').style.left = (r.left + r.width / 2) + 'px'; $('tap').style.top = (r.top + r.height / 2) + 'px';
    set('#tap', { o: k < 0 ? 1 + k / 0.12 : 1 - p(k, 0.08, 0.24, 'in3'), s: k < 0 ? 1.2 : lerp(1.2, 0.85, p(k, 0, 0.1, 'out3')) });
  }
}
"""

def page(cfg):
    ghosts = "\n".join(f'    <div class="ghost" id="g{i+1}" data-deco="1">{g}</div>' for i, g in enumerate(cfg["ghosts"]))
    heads = "\n".join(f'    <h1 class="h1" id="h{i+1}">{h}</h1>' for i, h in enumerate(cfg["heads"]))
    hooks = ", ".join(f"{k}: '{v}'" for k, v in cfg["hooks"].items())
    js = (COMMON_JS + f"""
// {cfg['song']}
const BPM = {cfg['bpm']}, OFF = {cfg['off']}, B = i => E.beat(i, BPM, OFF);
const HOOKS = {{{hooks}}};
document.getElementById('h0').innerHTML = HOOKS[E.q.get('hook') || 1] || HOOKS[1];
const T1 = {cfg['T'][0]}, T2 = {cfg['T'][1]}, T3 = {cfg['T'][2]}, END_IN = {cfg['T'][3]}, END = 15;
window.REEL = {{ duration: END, fps: 30 }};
['#h0', '#h1', '#h2', '#h3', '#hF'].forEach(s => E.splitWords(s));
{cfg.get('pre_js', '')}
window.render = function (t) {{
  E.scenes(t, [['M', 0, END_IN + 0.45], ['F', END_IN, END + 0.1]]);
  const hdr = 1 - p(t, END_IN + 0.1, 0.15, 'in3'); set('#logo', {{ o: hdr }}); set('#label', {{ o: hdr }});
  set('#tap', {{ o: 0 }});
  set('#navy', {{ o: t < T2 ? 0 : t < T3 - 0.3 ? p(t, T2, 0.3, 'inOut2') : 1 - p(t, T3 - 0.3, 0.3, 'inOut2') }});
  if (t < END_IN + 0.45) {{
    headline('h0', t, 0, T1 - 0.2); headline('h1', t, T1, T2 - 0.2); headline('h2', t, T2, T3 - 0.2); headline('h3', t, T3, END_IN + 0.4);
    ghost('g1', t, 0, T1 - 0.2); ghost('g2', t, T1, T2 - 0.2); ghost('g3', t, T2, T3 - 0.2); ghost('g4', t, T3, END_IN + 0.4);
{cfg['render_js']}
  }}
  if (t >= END_IN) {{
    const r = $('{cfg['iris']}').getBoundingClientRect();
    const rad = 2400 * p(t, END_IN, 0.45, 'in3');
    set('#F', {{ clip: `circle(${{rad.toFixed(1)}}px at ${{r.left + r.width / 2}}px ${{r.top + r.height / 2}}px)` }});
    const k2 = p(t, END_IN + 0.3, 0.3, 'outExpo');
    set('#endLogo', {{ o: k2, blur: (1 - k2) * 8 }});
    E.wordsIn('#hF', t, END_IN + 0.45, {{ gap: 0.09, dur: 0.16 }});
    const kp = spring(t - (END_IN + 0.95), 0.8, 14);
    set('#pill', {{ o: Math.min(1, Math.max(0, (t - (END_IN + 0.95)) / 0.1)), s: lerp(0.9, 1, kp) }});
    set('#url', {{ o: p(t, END_IN + 1.15, 0.3, 'out3') }});
    if ($('sendln')) {{ const ks = p(t, END_IN + 1.05, 0.35, 'out3'); set('#sendln', {{ o: ks, blur: (1 - ks) * 6 }}); }}
  }}
}};
window.render(0);
""")
    return f"""<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>{cfg['title']}</title>
<style>{BASE_CSS}{cfg.get('css', '')}</style>
</head>
<body>
<div id="stage">
  <div id="ground"></div><div id="navy" data-deco="1"></div><div id="grid" data-deco="1"></div>
  <img id="logo" src="assets/logo-white.svg" alt="Calcera">
  <div id="label">{cfg['label']}</div>

  <div class="scene" id="M">
{ghosts}
    <h1 class="h1" id="h0"></h1>
{heads}
{cfg['cards']}
    <div id="tap" data-deco="1"></div>
  </div>

  <div class="scene" id="F">
    <div class="fground" data-deco="1"></div><div class="fgrid" data-deco="1"></div>
    <img id="endLogo" src="assets/logo-white.svg" alt="Calcera">
    <h1 class="h1" id="hF" style="top:600px">{cfg['end']}</h1>
    <div id="pill">{SEND}Send us a DM</div>
    <div id="url">calcera.global</div>{('<div id="sendln">' + SEND.replace('#1560BD','#FFB648') + '<span>' + cfg['send'] + '</span></div>') if cfg.get('send') else ''}
  </div>
</div>
<script src="engine.js"></script>
<script>{js}</script>
</body>
</html>
"""

R = []

# ================= REEL: WEB DEVELOPMENT (customer portal) =================
R.append(dict(dir="webapp", title="Calcera reel: where's my order (Web Development)", label="Web Development",
  song='"Dynamite" (BTS), 114 BPM, clip from 0:41 (chorus at 0:41.93)', bpm=114, off=0.93,
  T=["B(4)", "B(8)", "B(12)", "B(21)"],
  hooks={1: "“Where’s my <span class=\"hl\">order?”</span>", 2: "Same call,<br>12 times a <span class=\"hl\">day.</span>", 3: "Still taking<br>order <span class=\"hl\">calls?</span>"},
  heads=["Someone stops to look it <span class=\"hl\">up.</span>", "12 calls.<br>Same <span class=\"hl\">question.</span>", "Now they check it <span class=\"hl\">themselves.</span>"],
  ghosts=["9 AM", "HOLD", "12", "24/7"],
  end="No more<br>“where is <span class=\"hl\">it?”</span>", iris="toast",
  css="""
#calls{padding:14px 34px}
.crow{display:flex;align-items:center;gap:18px;padding:18px 0}
.crow+.crow{border-top:2px solid #E3EAF5}
#hold{padding:32px 34px;display:flex;flex-direction:column;gap:22px}
.field{display:flex;align-items:center;gap:14px;background:var(--tint);border-radius:18px;padding:14px 20px;font-size:30px;font-weight:700;color:var(--ink);height:64px}
.bar{height:18px;border-radius:9px;background:#E8EEF7;position:relative;overflow:hidden}
.bar i{position:absolute;left:0;top:0;bottom:0;width:0;background:var(--blue);border-radius:9px}
#holdT{font-family:"Bricolage";font-weight:800;font-size:46px;color:var(--red)}
#cost{padding:40px 44px}
#portal{padding:30px 34px;display:flex;flex-direction:column;gap:16px}
.st{display:flex;align-items:center;gap:20px;opacity:0}
.dot{width:48px;height:48px;border-radius:50%;display:flex;align-items:center;justify-content:center;flex:none}
#toast{display:flex;align-items:center;gap:14px;background:var(--green);color:#fff;border-radius:24px;padding:18px 22px;font-size:30px;font-weight:800;opacity:0}
""",
  cards=f"""
    <div class="card" id="calls">
      <div class="crow" id="c1"><span class="ic" style="background:var(--tint)">{PHONE.format(c='#1560BD')}</span><div style="flex:1"><div class="strong">Amara N.</div><div class="sub">“Where’s my order?”</div></div><span class="sub">9:12 am</span></div>
      <div class="crow" id="c2"><span class="ic" style="background:var(--tint)">{PHONE.format(c='#1560BD')}</span><div style="flex:1"><div class="strong">Daniel M.</div><div class="sub">“Has it shipped yet?”</div></div><span class="sub">10:40 am</span></div>
      <div class="crow" id="c3"><span class="ic" style="background:#FDECEC">{PHONE.format(c='#D93A40')}</span><div style="flex:1"><div class="strong">Omar A.</div><div class="sub" style="color:var(--red)">Missed call</div></div><span class="sub">11:05 am</span></div>
    </div>
    <div class="card" id="hold">
      <div class="ctitle">Order lookup</div>
      <div class="field">{SEARCH}<span id="q"></span></div>
      <div><div class="sub" id="chk">Checking the stock sheet…</div><div class="bar" style="margin-top:12px"><i id="pb"></i></div></div>
      <div class="row" style="justify-content:space-between"><span class="strong">Customer on hold</span><span id="holdT">0:45</span></div>
    </div>
    <div class="card" id="cost">
      <div class="big" id="n12">0</div>
      <div class="lt">calls a day, all asking for status</div>
      <div class="ls">At 5 minutes each, that’s an hour a day.</div>
    </div>
    <div class="card" id="portal">
      <div class="row" style="justify-content:space-between"><span class="ctitle">Order #2041</span><span style="background:var(--tint);color:var(--blue);font-size:28px;font-weight:800;border-radius:999px;padding:8px 18px">Live</span></div>
      <div class="st" id="s1"><span class="dot" style="background:var(--green)">{TICK}</span><span class="strong" style="flex:1">Ordered</span><span class="sub">Mon 9:14 am</span></div>
      <div class="st" id="s2"><span class="dot" style="background:var(--green)">{TICK}</span><span class="strong" style="flex:1">Packed</span><span class="sub">Mon 2:30 pm</span></div>
      <div class="st" id="s3"><span class="dot" style="background:var(--blue)"><span style="width:14px;height:14px;border-radius:50%;background:#fff"></span></span><span class="strong" style="flex:1">Out for delivery</span><span class="sub">8:05 am</span></div>
      <div class="st" id="s4"><span class="dot" style="background:#E3EAF5"></span><span class="strong" style="flex:1;color:#9AA6BD">Delivered</span><span class="sub">2 to 5 pm</span></div>
      <div id="toast">{TICK}WhatsApp update sent to Amara</div>
    </div>""",
  pre_js="const QUERY = '#2041';",
  render_js="""
    cardIO('calls', t, 0, T1 - 0.2, 60);
    $('c1').style.display = 'flex'; set('#c1', { o: 1 });
    land('c2', t, B(0) + 0.05, 24, 'flex'); land('c3', t, B(1) + 0.05, 24, 'flex');
    cardIO('hold', t, T1, T2 - 0.2, 60);
    $('q').textContent = QUERY.slice(0, Math.round(QUERY.length * p(t, T1 + 0.15, 0.5, 'linear')));
    const kb = p(t, T1 + 0.5, T2 - T1 - 0.8, 'inOut2');
    $('pb').style.width = (100 * kb).toFixed(1) + '%';
    $('chk').textContent = kb < 0.5 ? 'Checking the stock sheet\\u2026' : 'Checking with the courier\\u2026';
    const hs = 45 + Math.floor(116 * p(t, T1, T2 - T1 - 0.2, 'linear'));
    $('holdT').textContent = `${Math.floor(hs / 60)}:${String(hs % 60).padStart(2, '0')}`;
    cardIO('cost', t, T2, T3 - 0.2, 60);
    const kc = p(t, T2 + 0.25, 0.5, 'out3');
    $('n12').textContent = Math.round(12 * kc);
    set('#n12', { s: t < T2 + 0.75 ? 1 : lerp(1.1, 1, spring(t - T2 - 0.75, 0.6, 22)) });
    cardIO('portal', t, T3, END_IN + 0.4, 80);
    land('s1', t, B(13), 20, 'flex'); land('s2', t, B(14), 20, 'flex'); land('s3', t, B(15), 20, 'flex'); land('s4', t, B(15) + 0.12, 20, 'flex');
    land('toast', t, B(18), 30, 'flex');
"""))

# ================= REEL: SEO =================
R.append(dict(dir="seo", title="Calcera reel: are you on page 1 (SEO)", label="SEO",
  song='"Can\'t Stop the Feeling!" (Justin Timberlake), 113 BPM, clip from 1:15 (chorus at 1:15.65)', bpm=113, off=0.65,
  T=["B(4)", "B(8)", "B(12)", "B(21)"],
  hooks={1: "Are you on<br>page <span class=\"hl\">1?</span>", 2: "They found<br>someone <span class=\"hl\">else.</span>", 3: "Invisible on<br><span class=\"hl\">Google?</span>"},
  heads=["You’re on page <span class=\"hl\">2.</span>", "So they booked someone <span class=\"hl\">else.</span>", "Fix what<br>Google <span class=\"hl\">reads.</span>"],
  ghosts=["#1", "P.2", "LOST", "TOP 3"],
  end="Be found<br><span class=\"hl\">first.</span>", iris="ry",
  css="""
.serp{padding:30px 34px;display:flex;flex-direction:column;gap:6px}
.sbar{display:flex;align-items:center;gap:14px;background:var(--tint);border-radius:999px;padding:14px 24px;font-size:30px;font-weight:700;color:var(--ink);margin-bottom:10px;height:66px}
.res{display:flex;align-items:center;gap:18px;height:66px;padding:0 4px;border-radius:16px}
.rank{font-family:"Bricolage";font-weight:800;font-size:30px;color:var(--slate);width:34px}
.rate{display:flex;align-items:center;gap:6px;font-size:28px;font-weight:700;color:var(--ink)}
#you{border-top:2px dashed #D3DFF1;border-radius:0;margin-top:6px;opacity:0}
#booked{padding:36px 40px;display:flex;flex-direction:column;gap:16px}
#fix{padding:24px 34px}
.ck{display:flex;align-items:center;gap:20px;padding:20px 0;opacity:0}
.ck+.ck{border-top:2px solid #E3EAF5}
#ry{background:#E9F6EE}
#up{background:var(--green);color:#fff;font-size:28px;font-weight:800;border-radius:999px;padding:6px 16px;opacity:0}
""",
  cards=f"""
    <div class="card serp" id="serp">
      <div class="sbar">{SEARCH}<span>hair salon near me</span></div>
      <div class="res" id="r1"><span class="rank">1</span><span class="strong" style="flex:1">Studio Lumière</span><span class="rate">{STAR}4.9</span></div>
      <div class="res" id="r2"><span class="rank">2</span><span class="strong" style="flex:1">The Cut Club</span><span class="rate">{STAR}4.7</span></div>
      <div class="res" id="r3"><span class="rank">3</span><span class="strong" style="flex:1">Salon Verde</span><span class="rate">{STAR}4.8</span></div>
      <div class="res" id="you"><span class="rank" style="color:var(--red)">?</span><span class="strong" style="flex:1;color:#9AA6BD">Your salon</span><span style="font-size:28px;font-weight:800;color:var(--red)">Page 2</span></div>
    </div>
    <div class="card" id="booked">
      <div class="row"><span class="tick">{TICK}</span><span class="strong" style="color:var(--green)">Booking confirmed</span></div>
      <div class="ctitle">The Cut Club</div>
      <div class="sub">Saturday 10:30 · Cut and colour</div>
      <div class="ls" style="margin-top:4px">That customer was looking for a salon like yours.</div>
    </div>
    <div class="card" id="fix">
      <div class="ck" id="k1"><span class="tick">{TICK}</span><span class="strong">Fast on a phone</span></div>
      <div class="ck" id="k2"><span class="tick">{TICK}</span><span class="strong">A page for every service</span></div>
      <div class="ck" id="k3"><span class="tick">{TICK}</span><span class="strong">A complete Google listing</span></div>
      <div class="ck" id="k4"><span class="tick">{TICK}</span><span class="strong">Fresh reviews, all answered</span></div>
    </div>
    <div class="card serp" id="serp2">
      <div class="sbar">{SEARCH}<span>hair salon near me</span></div>
      <div class="res" id="x1"><span class="rank">1</span><span class="strong" style="flex:1">Studio Lumière</span><span class="rate">{STAR}4.9</span></div>
      <div class="res" id="x2"><span class="rank" id="x2n">2</span><span class="strong" style="flex:1">The Cut Club</span><span class="rate">{STAR}4.7</span></div>
      <div class="res" id="x3"><span class="rank" id="x3n">3</span><span class="strong" style="flex:1">Salon Verde</span><span class="rate">{STAR}4.8</span></div>
      <div class="res" id="ry"><span class="rank" id="ryn" style="color:var(--green)">4</span><span class="strong" style="flex:1">Your salon</span><span id="up">Moved up</span><span class="rate">{STAR}4.8</span></div>
    </div>""",
  render_js="""
    cardIO('serp', t, 0, T2 - 0.2, 60);
    set('#r1', { o: 1 }); land('r2', t, B(0) + 0.05, 20, 'flex'); land('r3', t, B(1) + 0.05, 20, 'flex');
    land('you', t, T1 + 0.1, 30, 'flex');
    cardIO('booked', t, T2, T3 - 0.2, 60);
    cardIO('fix', t, T3, B(17) - 0.15, 80);
    land('k1', t, T3 + 0.1, 20); land('k2', t, B(14) - 0.1, 20); land('k3', t, B(15) - 0.1, 20); land('k4', t, B(16) - 0.1, 20);
    cardIO('serp2', t, B(17), END_IN + 0.4, 60);
    // your salon climbs from 4th to 2nd; the two below it step down
    const km = spring(t - B(18), 0.82, 13), m = t < B(18) ? 0 : km;
    set('#ry', { y: -144 * m }); set('#x2', { y: 72 * m }); set('#x3', { y: 72 * m });
    $('ryn').textContent = m > 0.5 ? '2' : '4'; $('x2n').textContent = m > 0.5 ? '3' : '2'; $('x3n').textContent = m > 0.5 ? '4' : '3';
    const ku = spring(t - B(19), 0.75, 16);
    set('#up', { o: t >= B(19) ? Math.min(1, (t - B(19)) / 0.08) : 0, s: lerp(0.8, 1, ku) });
"""))

# ================= REEL: E-COMMERCE =================
R.append(dict(dir="store", title="Calcera reel: price 40 times a day (E-Commerce)", label="E-Commerce",
  song='"Cupid (Twin Ver.)" (FIFTY FIFTY), 120 BPM, clip from 0:39 (chorus at 0:39.27)', bpm=120, off=0.27,
  T=["B(5)", "B(9)", "B(13)", "B(23)"],
  hooks={1: "“Price?”<br>40 times a <span class=\"hl\">day.</span>", 2: "Still selling<br>by <span class=\"hl\">DM?</span>", 3: "Your DMs are<br>a <span class=\"hl\">queue.</span>"},
  heads=["You reply.<br>One by <span class=\"hl\">one.</span>", "Some never come <span class=\"hl\">back.</span>", "Now they<br>just <span class=\"hl\">buy.</span>"],
  ghosts=["DM", "11 PM", "SEEN", "24/7"],
  end="Sell while<br>you <span class=\"hl\">sleep.</span>", iris="buy",
  css="""
#inbox{padding:28px 34px;display:flex;flex-direction:column;gap:16px}
.dm{display:flex;align-items:center;gap:18px}
.av{width:56px;height:56px;border-radius:50%;background:var(--tint);color:var(--blue);font-family:"Bricolage";font-weight:800;font-size:28px;display:flex;align-items:center;justify-content:center;flex:none}
.ud{width:16px;height:16px;border-radius:50%;background:var(--blue);flex:none}
#chat{padding:26px 26px 28px}
.b{max-width:500px;font-size:30px;font-weight:600;line-height:1.24;border-radius:28px;padding:16px 22px;margin-top:12px;opacity:0;width:fit-content}
.in{background:var(--tint);color:var(--ink);border-bottom-left-radius:8px}
.out{background:var(--blue);color:#fff;margin-left:auto;border-bottom-right-radius:8px}
#seen{padding:28px 34px;display:flex;flex-direction:column;gap:6px}
.sr{display:flex;align-items:center;gap:18px;padding:14px 0;opacity:0}
.sr+.sr{border-top:2px solid #E3EAF5}
#store{padding:26px 30px;display:flex;flex-direction:column;gap:16px}
.img{height:150px;border-radius:24px;background:linear-gradient(135deg,#E7EEFB,#D3DFF1);display:flex;align-items:center;justify-content:center}
.sz{display:flex;gap:12px}
.sz span{width:76px;height:60px;border-radius:16px;border:3px solid #D3DFF1;display:flex;align-items:center;justify-content:center;font-size:30px;font-weight:800;color:var(--ink)}
#buy{display:flex;align-items:center;justify-content:center;gap:14px;background:var(--blue);color:#fff;border-radius:999px;height:76px;font-size:32px;font-weight:800}
""",
  cards=f"""
    <div class="card" id="inbox">
      <div class="row" style="justify-content:space-between"><span class="ctitle">Messages</span><span class="pillr" id="unread">4 unread</span></div>
      <div class="dm" id="m1"><span class="av">A</span><div style="flex:1"><div class="strong">amara.n</div><div class="sub">price?</div></div><span class="ud"></span></div>
      <div class="dm" id="m2"><span class="av">D</span><div style="flex:1"><div class="strong">daniel.m</div><div class="sub">price pls</div></div><span class="ud"></span></div>
      <div class="dm" id="m3"><span class="av">P</span><div style="flex:1"><div class="strong">priya.r</div><div class="sub">available in M?</div></div><span class="ud"></span></div>
      <div class="dm" id="m4"><span class="av">O</span><div style="flex:1"><div class="strong">omar.a</div><div class="sub">how do I order?</div></div><span class="ud"></span></div>
    </div>
    <div class="card" id="chat">
      <div class="row" style="justify-content:space-between;padding:0 8px 4px"><span class="sub">amara.n</span><span class="sub">11:02 pm</span></div>
      <div class="b in" id="b1">price?</div>
      <div class="b out" id="b2">Hi! Sizes S to L. I’ll send the price and bank details.</div>
      <div class="b in" id="b3">ok, is M in stock?</div>
      <div class="b out" id="b4">Let me check and get back to you.</div>
    </div>
    <div class="card" id="seen">
      <div class="ctitle" style="margin-bottom:6px">Left on seen</div>
      <div class="sr" id="v1"><span class="av">A</span><span class="strong" style="flex:1">amara.n</span><span class="sub">Seen 11:04 pm</span></div>
      <div class="sr" id="v2"><span class="av">D</span><span class="strong" style="flex:1">daniel.m</span><span class="sub">Seen 11:20 pm</span></div>
      <div class="sr" id="v3"><span class="av">O</span><span class="strong" style="flex:1">omar.a</span><span class="sub">Seen 11:41 pm</span></div>
    </div>
    <div class="card" id="store">
      <div class="img"><svg width="110" height="110" viewBox="0 0 24 24" fill="none" stroke="#1560BD" stroke-width="1.6" stroke-linejoin="round" aria-hidden="true"><path d="M8 3 4 5.5 2.5 10l3 1.2V21h13V11.2l3-1.2L20 5.5 16 3c-.6 1.6-2.2 2.6-4 2.6S8.6 4.6 8 3z"/></svg></div>
      <div class="row" style="justify-content:space-between"><span class="ctitle">Linen shirt</span><span style="font-size:28px;font-weight:800;color:var(--green)">In stock</span></div>
      <div class="sz"><span id="zS">S</span><span id="zM">M</span><span id="zL">L</span></div>
      <div id="buy"><span id="buyT">Buy now</span></div>
      <div id="ship" style="text-align:center;font-size:28px;font-weight:700;color:var(--green);opacity:0">Packing slip printed. Ships today.</div>
    </div>""",
  render_js="""
    cardIO('inbox', t, 0, T1 - 0.2, 60);
    set('#m1', { o: 1 }); land('m2', t, B(0) + 0.05, 20, 'flex'); land('m3', t, B(1) + 0.05, 20, 'flex'); land('m4', t, B(2) + 0.05, 20, 'flex');
    $('unread').textContent = `${4 + Math.round(34 * p(t, B(2), T1 - B(2) - 0.3, 'out3'))} unread`;
    cardIO('chat', t, T1, T2 - 0.2, 60);
    land('b1', t, T1 + 0.12, 20, 'block'); land('b2', t, B(6), 20, 'block'); land('b3', t, B(7), 20, 'block'); land('b4', t, B(8), 20, 'block');
    cardIO('seen', t, T2, T3 - 0.2, 60);
    land('v1', t, T2 + 0.15, 20); land('v2', t, B(10) + 0.05, 20); land('v3', t, B(11) + 0.05, 20);
    cardIO('store', t, T3, END_IN + 0.4, 80);
    const sel = t >= B(15);
    $('zM').style.background = sel ? '#1560BD' : '#fff'; $('zM').style.color = sel ? '#fff' : '#1A2640'; $('zM').style.borderColor = sel ? '#1560BD' : '#D3DFF1';
    if (t >= B(15)) set('#zM', { s: lerp(1.12, 1, spring(t - B(15), 0.7, 20)) }); else set('#zM', { s: 1 });
    tapAt('zM', t, B(15));
    tapAt('buy', t, B(17));
    const paid = t >= B(17) + 0.12;
    $('buy').style.background = paid ? '#1E7A4C' : '#1560BD';
    $('buyT').textContent = paid ? 'Paid \\u00b7 Order #3187 to packing' : 'Buy now';
    land('ship', t, B(19), 16);
    set('#buy', { s: t < B(17) ? 1 : t < B(17) + 0.08 ? 0.95 : lerp(0.95, 1, spring(t - B(17) - 0.08, 0.6, 24)) });
"""))

# ================= REEL: R&D =================
R.append(dict(dir="rnd", title="Calcera reel: great idea, will it work (R&D)", label="R&amp;D",
  song='"Blinding Lights" (The Weeknd), 171 BPM, clip from 1:00 (chorus at 1:00.76); cuts on every second beat', bpm=171, off=0.76,
  T=["B(8)", "B(14)", "B(20)", "B(32)"],
  hooks={1: "Great idea.<br>Will it <span class=\"hl\">work?</span>", 2: "Don’t bet on<br>a <span class=\"hl\">guess.</span>", 3: "Six months,<br>then a <span class=\"hl\">flop?</span>"},
  heads=["Most teams<br>build <span class=\"hl\">first.</span>", "Then learn it doesn’t <span class=\"hl\">fit.</span>", "Test it in a <span class=\"hl\">sprint.</span>"],
  ghosts=["IDEA", "6 MO", "3", "TEST"],
  end="Test first.<br>Then <span class=\"hl\">build.</span>", iris="dec",
  css="""
#idea{padding:30px 32px;display:flex;flex-direction:column;gap:20px}
.note{background:#FFF3DC;border-radius:24px;padding:26px 28px;display:flex;flex-direction:column;gap:8px}
.chips{display:flex;flex-wrap:wrap;gap:12px}
.chip{background:var(--tint);color:var(--deep);font-size:28px;font-weight:800;border-radius:999px;padding:12px 22px;opacity:0}
#build{padding:34px 36px;display:flex;flex-direction:column;gap:22px}
.mbar{height:26px;border-radius:13px;background:#E8EEF7;position:relative;overflow:hidden}
.mbar i{position:absolute;left:0;top:0;bottom:0;width:0;border-radius:13px}
#flop{padding:40px 44px}
#sprint{padding:26px 34px;display:flex;flex-direction:column;gap:4px}
.sp{display:flex;align-items:center;gap:20px;padding:16px 0;opacity:0}
.sp+.sp{border-top:2px solid #E3EAF5}
.num{width:52px;height:52px;border-radius:50%;background:var(--blue);color:#fff;font-family:"Bricolage";font-weight:800;font-size:28px;display:flex;align-items:center;justify-content:center;flex:none}
#res{display:flex;align-items:center;gap:14px;background:#E9F6EE;color:var(--green);border-radius:20px;padding:16px 20px;font-size:30px;font-weight:800;margin-top:8px;opacity:0}
#dec{display:flex;align-items:center;justify-content:center;background:var(--green);color:#fff;border-radius:999px;height:70px;font-size:32px;font-weight:800;margin-top:12px;opacity:0}
""",
  cards=f"""
    <div class="card" id="idea">
      <div class="note"><span style="font-size:28px;font-weight:800;color:#8A5A00">The idea</span><span style="font-family:'Bricolage';font-weight:800;font-size:40px;line-height:1.12;letter-spacing:-.015em">An AI assistant that answers customers in Sinhala, Tamil and English.</span></div>
      <div class="chips"><span class="chip" id="q1">Will customers use it?</span><span class="chip" id="q2">Will it answer right?</span><span class="chip" id="q3">What will it cost?</span></div>
    </div>
    <div class="card" id="build">
      <div class="row" style="justify-content:space-between"><span class="ctitle">Full build</span><span class="strong" id="mon">Month 1</span></div>
      <div><div class="row" style="justify-content:space-between"><span class="sub">Time</span><span class="sub" id="tpc">0 of 6 months</span></div><div class="mbar" style="margin-top:10px"><i id="tb" style="background:var(--blue)"></i></div></div>
      <div><div class="row" style="justify-content:space-between"><span class="sub">Budget spent</span><span class="sub" id="bpc">0%</span></div><div class="mbar" style="margin-top:10px"><i id="bb" style="background:var(--red)"></i></div></div>
    </div>
    <div class="card" id="flop">
      <div class="big" id="n3">0</div>
      <div class="lt">customers using it on launch day</div>
      <div class="ls">After six months and the whole budget.</div>
    </div>
    <div class="card" id="sprint">
      <div class="sub" style="padding-bottom:6px">Example sprint</div>
      <div class="sp" id="p1"><span class="num">1</span><span class="strong">Define the riskiest question</span></div>
      <div class="sp" id="p2"><span class="num">2</span><span class="strong">Build a working prototype</span></div>
      <div class="sp" id="p3"><span class="num">3</span><span class="strong">Test it with 10 real customers</span></div>
      <div id="res">{TICK.replace('#fff', '#1E7A4C')}8 of 10 got the right answer</div>
      <div id="dec">Decision: build it</div>
    </div>""",
  render_js="""
    const D = i => B(2 * i);
    cardIO('idea', t, 0, T1 - 0.2, 60);
    land('q1', t, -1, 16); land('q2', t, D(1), 16); land('q3', t, D(2), 16);
    cardIO('build', t, T1, T2 - 0.2, 60);
    const kb = p(t, T1 + 0.3, T2 - T1 - 0.7, 'inOut2');
    $('tb').style.width = (100 * kb).toFixed(1) + '%'; $('bb').style.width = (100 * kb).toFixed(1) + '%';
    const mo = Math.min(6, 1 + Math.floor(kb * 6)); $('mon').textContent = 'Month ' + mo;
    $('tpc').textContent = Math.round(6 * kb) + ' of 6 months'; $('bpc').textContent = Math.round(100 * kb) + '%';
    cardIO('flop', t, T2, T3 - 0.2, 60);
    const kc = p(t, T2 + 0.25, 0.5, 'out3');
    $('n3').textContent = Math.round(3 * kc);
    set('#n3', { s: t < T2 + 0.75 ? 1 : lerp(1.12, 1, spring(t - T2 - 0.75, 0.6, 22)) });
    cardIO('sprint', t, T3, END_IN + 0.4, 80);
    land('p1', t, T3 + 0.15, 20, 'flex'); land('p2', t, D(11), 20, 'flex'); land('p3', t, D(12), 20, 'flex'); land('res', t, D(13), 20, 'flex'); land('dec', t, D(14), 24, 'flex');
"""))

# ================= REEL: UI/UX DESIGN =================
R.append(dict(dir="ux", title="Calcera reel: beautiful but confusing (UI/UX Design)", label="UI/UX Design",
  song='"Counting Stars" (OneRepublic), 122 BPM, clip from 1:17 (chorus at 1:17.94)', bpm=122, off=0.94,
  T=["B(5)", "B(9)", "B(13)", "B(23)"],
  hooks={1: "Beautiful.<br>But <span class=\"hl\">confusing.</span>", 2: "7 taps to<br>book <span class=\"hl\">once?</span>", 3: "Where’s the<br><span class=\"hl\">button?</span>"},
  heads=["They quit at<br>step <span class=\"hl\">4.</span>", "Design isn’t<br>just <span class=\"hl\">visuals.</span>", "Now it takes<br>3 <span class=\"hl\">taps.</span>"],
  ghosts=["WOW", "4/7", "UX", "3"],
  end="Experiences<br>that <span class=\"hl\">click.</span>", iris="cf",
  css="""
#app{padding:22px 24px;display:flex;flex-direction:column;gap:16px}
.abar{display:flex;align-items:center;justify-content:space-between;padding:0 6px}
#hero{height:190px;border-radius:24px;background:linear-gradient(135deg,#FFB648,#F07BA8 60%,#8E7CF0);display:flex;align-items:flex-end;padding:22px;font-family:"Bricolage";font-weight:800;font-size:44px;color:#fff;letter-spacing:-.02em}
.tiles{display:flex;gap:12px}
.tiles span{flex:1;height:90px;border-radius:20px;background:var(--tint);display:flex;align-items:center;justify-content:center;font-size:28px;font-weight:800;color:var(--ink)}
.tiny{align-self:flex-end;font-size:28px;font-weight:600;color:#B8C2D6;padding-right:6px}
#form{padding:28px 30px;display:flex;flex-direction:column;gap:12px}
.fbar{height:16px;border-radius:8px;background:#E8EEF7;position:relative;overflow:hidden;margin-bottom:6px}
.fbar i{position:absolute;left:0;top:0;bottom:0;width:57%;background:var(--blue);border-radius:8px}
.fld{height:64px;border-radius:16px;border:3px solid #D3DFF1;display:flex;align-items:center;padding:0 20px;font-size:28px;font-weight:600;color:#9AA6BD}
#quit{display:flex;align-items:center;justify-content:center;background:#FDECEC;color:var(--red);border-radius:18px;height:64px;font-size:30px;font-weight:800;opacity:0}
#test{padding:30px 34px;display:flex;flex-direction:column;gap:8px}
.tr{display:flex;align-items:center;gap:20px;padding:16px 0;opacity:0}
.tr+.tr{border-top:2px solid #E3EAF5}
.tn{font-family:"Bricolage";font-weight:800;font-size:56px;color:var(--red);width:150px;flex:none;letter-spacing:-.02em}
#new{padding:28px 30px;display:flex;flex-direction:column;gap:16px}
#tc{background:var(--tint);color:var(--blue);font-size:28px;font-weight:800;border-radius:999px;padding:8px 18px}
.btn{display:flex;align-items:center;justify-content:center;background:var(--blue);color:#fff;border-radius:999px;height:76px;font-size:32px;font-weight:800}
.chips{display:flex;gap:12px}
.chips span{flex:1;height:70px;border-radius:18px;border:3px solid #D3DFF1;display:flex;align-items:center;justify-content:center;font-size:30px;font-weight:800;color:var(--ink)}
""",
  cards=f"""
    <div class="card" id="app">
      <div class="abar"><span class="ctitle" style="font-size:36px">Glam Studio</span><span id="menu" style="display:flex"><svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#0B2F68" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg></span></div>
      <div id="hero">Beauty, redefined.</div>
      <div class="tiles"><span>Services</span><span id="tg">Gallery</span><span>About</span></div>
      <div class="tiny">book now</div>
    </div>
    <div class="card" id="form">
      <div class="row" style="justify-content:space-between"><span class="ctitle" style="font-size:38px">Your details</span><span class="sub">Step 4 of 7</span></div>
      <div class="fbar"><i></i></div>
      <div class="fld">Full name</div>
      <div class="fld">Phone</div>
      <div class="fld">Email</div>
      <div class="fld">How did you hear about us?</div>
      <div id="quit">Closed the app</div>
    </div>
    <div class="card" id="test">
      <div class="sub">Example test: 5 users, the old app</div>
      <div class="tr" id="t1"><span class="tn">4 of 5</span><span class="strong">missed the booking link</span></div>
      <div class="tr" id="t2"><span class="tn">3 of 5</span><span class="strong">gave up at the form</span></div>
      <div class="tr" id="t3"><span class="tn">0 of 5</span><span class="strong">said it looked bad</span></div>
    </div>
    <div class="card" id="new">
      <div class="row" style="justify-content:space-between"><span class="ctitle">Book a visit</span><span id="tc">0 taps</span></div>
      <div class="btn" id="bn">Book now</div>
      <div class="chips" id="ch"><span>10:30</span><span id="c11">11:00</span><span>2:00</span></div>
      <div class="btn" id="cf"><span id="cfT">Confirm</span></div>
    </div>""",
  render_js="""
    cardIO('app', t, 0, T1 - 0.2, 60);
    tapAt('hero', t, B(0) + 0.1); tapAt('tg', t, B(1) + 0.1); tapAt('menu', t, B(2) + 0.1);
    cardIO('form', t, T1, T2 - 0.2, 60);
    land('quit', t, B(7), 20);
    cardIO('test', t, T2, T3 - 0.2, 60);
    land('t1', t, T2 + 0.15, 20); land('t2', t, B(10) + 0.05, 20); land('t3', t, B(11) + 0.05, 20);
    cardIO('new', t, T3, END_IN + 0.4, 80);
    const n = (t >= B(14) ? 1 : 0) + (t >= B(16) ? 1 : 0) + (t >= B(18) ? 1 : 0);
    $('tc').textContent = n === 1 ? '1 tap' : n + ' taps';
    tapAt('bn', t, B(14));
    land('ch', t, B(14) + 0.12, 20, 'flex');
    const sel = t >= B(16);
    $('c11').style.background = sel ? '#1560BD' : '#fff'; $('c11').style.color = sel ? '#fff' : '#1A2640'; $('c11').style.borderColor = sel ? '#1560BD' : '#D3DFF1';
    tapAt('c11', t, B(16));
    land('cf', t, B(16) + 0.15, 20, 'flex');
    tapAt('cf', t, B(18));
    const done = t >= B(18) + 0.12;
    $('cf').style.background = done ? '#1E7A4C' : '#1560BD';
    $('cfT').textContent = done ? 'Booked \\u00b7 Sat 11:00' : 'Confirm';
    set('#cf', { s: t < B(18) ? 1 : t < B(18) + 0.08 ? 0.95 : lerp(0.95, 1, spring(t - B(18) - 0.08, 0.6, 24)) });
"""))

SENDS = {"store": "Send this to a shop that still sells by DM.", "seo": "Send this to a business nobody can find on Google.", "webapp": "Send this to someone who answers “where’s my order?” all day.", "rnd": "Send this to a friend with a big app idea.", "ux": "Send this to someone whose app takes 7 taps to book.", "wrap": "Send this to someone who copy-pastes all day.", "order": "Send this to a shop owner who types every order twice.", "onboard": "Send this to a firm still emailing forms back and forth.", "sales": "Send this to someone running more than one branch.", "regulars": "Send this to a salon owner who misses her regulars.", "size": "Send this to a shop that’s lost a sale like this.", "invoice": "Send this to someone still chasing invoices."}
for cfg in R:
    cfg['send'] = SENDS.get(cfg['dir'])
    open(f"/home/claude/reels/{cfg['dir']}/index.html", "w").write(page(cfg))
print("built", [c["dir"] for c in R])
