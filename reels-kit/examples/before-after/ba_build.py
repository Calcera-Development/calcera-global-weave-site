"""Before/after reels: python3 ba_build.py  -> <name>/index.html and <name>/cover.html"""
import re, os, subprocess, json
O=open('/home/claude/openers/onboard/index.html').read()
CSS=O[O.index('<style>'):O.index('#todo{')]
HELP=O[O.index("const { p, set, spring, lerp } = E;"):O.index('// "Sugar"')]
SENDSVG=re.search(r'<div id="sendln">(<svg.*?</svg>)',O,re.S).group(1)
PLANE=re.search(r'<div id="pill">(<svg.*?</svg>)',O,re.S).group(1)
TICK=re.search(r'<span class="tick">(<svg.*?</svg>)',O,re.S).group(1)
COVER=open('/tmp/ocover.html').read()
CSS2='''
.card{top:712px}
.chipz{position:absolute;left:120px;top:634px;font-size:30px;font-weight:800;border-radius:999px;padding:8px 22px;opacity:0}
#cb{background:rgba(255,255,255,.18);color:#fff}
#ca{background:var(--amber);color:var(--deep)}
.pad{padding:28px 32px;display:flex;flex-direction:column}
.hd{display:flex;align-items:center;justify-content:space-between;gap:16px;padding-bottom:10px}
.badge{font-size:28px;font-weight:800;border-radius:999px;padding:8px 18px;white-space:nowrap}
.bad{background:#FDECEC;color:var(--red)} .good{background:#E3F4EA;color:var(--green)}
.r{display:flex;align-items:center;gap:18px;padding:15px 0;border-top:2px solid #E3EAF5}
.r .v{margin-left:auto;font-size:28px;font-weight:800;white-space:nowrap}
.r .two{display:flex;flex-direction:column;gap:2px}
.red{color:var(--red)} .grn{color:var(--green)} .slt{color:var(--slate)}
.ft{padding-top:14px;font-size:28px;font-weight:800}
.bar{height:16px;border-radius:8px;background:#E8EEF7;overflow:hidden;margin-top:8px}.bar i{display:block;height:100%;border-radius:8px;background:var(--green)}
#scan{position:absolute;top:700px;width:8px;border-radius:4px;background:var(--amber);opacity:0;z-index:4}
#cost{padding:40px 44px;top:690px}
.sum{position:absolute;left:120px;width:660px;border-radius:36px;padding:26px 36px;opacity:0;display:flex;flex-direction:column;gap:4px}
#sb{top:690px;background:rgba(255,255,255,.14);color:#fff} #sa{top:916px;background:#fff;color:var(--deep);box-shadow:0 30px 80px rgba(5,20,60,.35)}
.sum .k{font-size:28px;font-weight:800;opacity:.85}.sum .n{font-family:"Bricolage";font-weight:800;font-size:80px;line-height:1;letter-spacing:-.03em}.sum .d{font-size:30px;font-weight:700}
#sa .n{color:var(--green)}
#ex{position:absolute;left:124px;top:1146px;font-size:28px;font-weight:600;color:rgba(255,255,255,.8);opacity:0}
.cols{display:flex;align-items:flex-end;gap:14px;height:290px}.cols div{flex:1;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;gap:6px;font-size:28px;font-weight:800;color:var(--ink);height:100%}.cols i{display:block;width:100%;border-radius:10px;background:var(--blue)}
.bub{max-width:500px;font-size:30px;font-weight:600;line-height:1.3;border-radius:24px;padding:18px 24px}
.out{align-self:flex-end;background:var(--blue);color:#fff;border-bottom-right-radius:6px}.in{align-self:flex-start;background:var(--tint);color:var(--ink);font-weight:800;border-bottom-left-radius:6px}
'''
tick=f'<span class="tick">{TICK}</span>'
def row(i,l,v='',vc='slt',t=False,sub=None):
    body=f'<span class="two"><span class="strong">{l}</span><span class="sub">{sub}</span></span>' if sub else f'<span class="strong">{l}</span>'
    return f'<div class="r" id="{i}">{tick if t else ""}{body}'+(f'<span class="v {vc}">{v}</span>' if v else '')+'</div>'
R={
'docs':dict(label='Automation',bpm=115,off=.98,song='Late Night Talking (Harry Styles) from 0:41',
 hook='Still chasing<br>clients for <span class="hl">files?</span>',ghosts=['RE:','14','5/5','DONE'],
 old='<div class="hd"><span class="ctitle" style="font-size:38px">Re: Re: Re: Tax documents</span></div>'+row('o1','Reminder 1','2 Dec')+row('o2','Reminder 2','9 Dec')+row('o3','Reminder 3','16 Dec')+'<div class="ft red" id="o4">Still missing: bank statements, ID</div>',
 h1='Two weeks.<br>Still <span class="hl">waiting.</span>',n=14,nt='days, three reminders',ns='And two files still missing.',
 h2='Now it chases<br><span class="hl">itself.</span>',
 new='<div class="hd"><span class="ctitle" style="font-size:38px">Client documents</span><span class="badge good">Live</span></div>'+''.join(f'<div id="a{i}" style="padding:11px 0"><div class="row" style="justify-content:space-between"><span class="strong">{n}</span><span class="strong" id="v{i}">0 of 5</span></div><div class="bar"><i id="b{i}"></i></div></div>' for i,n in enumerate(['Amara N.','Daniel M.','Omar A.','Priya R.'],1))+'<div class="ft grn" id="a5">Reminders stop when the files are in</div>',
 newjs="[1,2,3,4].forEach(i => { const k = p(t, T2 + 0.55 + i * 0.28, 0.9, 'inOut2'); $('b' + i).style.width = (100 * k).toFixed(1) + '%'; const n = Math.round(5 * k); $('v' + i).textContent = n + ' of 5'; $('v' + i).style.color = n === 5 ? '#1E7A4C' : ''; }); land('a5', t, C(5), 16);",
 h3='Same clients.<br>No <span class="hl">chasing.</span>',b=('3 reminders','2 files still missing'),a=('5 of 5 in','you never sent a reminder'),
 end='Every file in.<br>No <span class="hl">chasing.</span>',send='Send this to a firm still chasing documents.'),
'report':dict(label='Automation',bpm=138,off=.23,song='Viva La Vida (Coldplay) from 1:09',
 hook='One report.<br>Three <span class="hl">days.</span>',ghosts=['DAYS','36','8 AM','8 AM'],
 old='<div class="hd"><span class="ctitle" style="font-size:38px">Monthly report</span><span class="badge bad">By hand</span></div>'+row('o1','Export from 5 systems','2 hours','red')+row('o2','Chase 4 departments','8 hours','red')+row('o3','Fix the numbers','6 hours','red')+row('o4','Build the slides','8 hours','red'),
 h1='Every single<br><span class="hl">month.</span>',n=36,nt='working days a year',ns='3 days × 12 months, on one report.',
 h2='Now it’s ready<br>at <span class="hl">8 am.</span>',
 new='<div class="hd"><span class="ctitle" style="font-size:38px">Monthly report</span><span class="badge good" id="st">Running</span></div>'+row('a1','5 systems read',t=True)+row('a2','Numbers checked',t=True)+row('a3','Summary written',t=True)+row('a4','1 number flagged for you',t=True)+'<div class="ft grn" id="a5">Ready for your OK, 8:00 am</div>',
 newjs="[1,2,3,4].forEach(i => land('a' + i, t, i === 1 ? -1 : C(i), 20, 'flex')); land('a5', t, C(5), 16); $('st').textContent = t >= C(5) ? 'Ready' : 'Running';",
 h3='Same report.<br>No late <span class="hl">nights.</span>',b=('3 days','every month, by hand'),a=('8:00 am','on the 1st, ready to check'),
 end='You agree the<br>result. We run <span class="hl">it.</span>',send='Send this to whoever builds your monthly report.'),
'update':dict(label='AI agents',bpm=120,off=.38,song='Call Me Maybe (Carly Rae Jepsen) from 0:28',
 hook='“Any update?”<br>All day <span class="hl">long.</span>',ghosts=['ASK','5 H','LIVE','LIVE'],
 old='<div class="hd"><span class="ctitle" style="font-size:38px">Inbox</span><span class="badge bad" id="ob">1 new</span></div>'+row('o1','Daniel M.','10:02',sub='Any update on my file?')+row('o2','Priya R.','10:40',sub='Just checking in on my case')+row('o3','Omar A.','11:15',sub='Any news?')+row('o4','Amara N.','12:30',sub='Sorry to chase, any update?'),
 oldjs="$('ob').textContent = [1,2,3,4].filter(i => t >= OT[i - 1]).length + ' new';",
 h1='Same answer.<br>All <span class="hl">week.</span>',n=5,nt='hours a week, gone',ns='15 questions a day × 4 minutes each.',
 h2='Now they can<br><span class="hl">see it.</span>',
 new='<div class="hd"><span class="ctitle" style="font-size:38px">Your tax return</span><span class="badge good">Live</span></div>'+row('a1','Documents received','Mon',t=True)+row('a2','Review finished','Wed',t=True)+row('a3','Filed','Thu',t=True)+'<div class="ft grn" id="a5">Daniel got a message at every step</div>',
 newjs="[1,2,3].forEach(i => land('a' + i, t, i === 1 ? -1 : C(i * 1.1), 20, 'flex')); land('a5', t, C(4.5), 16);",
 h3='Same clients.<br>Fewer <span class="hl">calls.</span>',b=('15 a day','the same question, by hand'),a=('1 page','they check it any time'),
 end='Fewer calls.<br>Happier <span class="hl">clients.</span>',send='Send this to someone who hears “any update?” all day.'),
'quiet':dict(label='Automation',bpm=128,off=.67,song='I Gotta Feeling (Black Eyed Peas) from 1:00',
 hook='Why is Tuesday<br>always <span class="hl">empty?</span>',ghosts=['TUE','7','YES','FULL'],
 old='<div class="hd"><span class="ctitle" style="font-size:38px">Bookings this week</span><span class="badge bad" id="o4">Quiet</span></div><div class="cols">'+''.join(f'<div><span style="{"color:var(--red)" if d=="Tue" else ""}">{v}</span><i id="c{i}" style="{"background:var(--red)" if d=="Tue" else ""}"></i><span class="{"red" if d=="Tue" else "slt"}">{d}</span></div>' for i,(d,v) in enumerate([('Mon',9),('Tue',4),('Wed',11),('Thu',14),('Fri',18),('Sat',22)]))+'</div>',
 oldjs="[9,4,11,14,18,22].forEach((v, i) => { const k = i === 0 ? 1 : p(t, 0.15 + i * 0.22, 0.4, 'outExpo'); const x = t > T1 ? 1 : k; $('c' + i).style.height = (v * 8.2 * Math.max(0.06, x)).toFixed(1) + 'px'; });",
 h1='Chairs with<br><span class="hl">nobody</span> in them.',n=7,nt='empty slots every Tuesday',ns='4 booked out of 11.',
 h2='Now they fill<br><span class="hl">themselves.</span>',
 new='<div class="hd"><span class="ctitle" style="font-size:38px">Amara N.</span><span class="badge" style="background:var(--tint);color:var(--slate)">WhatsApp</span></div><div style="display:flex;flex-direction:column;gap:16px;padding-top:6px"><div class="bub out" id="a1">Hi Amara! We have 2 slots free this Tuesday. Want one? Reply YES.</div><div class="bub in" id="a2">YES</div><div class="row" id="a3">'+tick+'<span class="strong">Booked: Tuesday, 3 pm</span></div></div>',
 newjs="land('a1', t, -1, 20); land('a2', t, C(3), 20); land('a3', t, C(4.5), 20, 'flex');",
 h3='Same Tuesday.<br>Full <span class="hl">chairs.</span>',b=('4 of 11','slots booked'),a=('10 of 11','slots booked, on their own'),
 end='Full chairs.<br>Even <span class="hl">Tuesdays.</span>',send='Send this to a salon owner with quiet Tuesdays.'),
'salcatel':dict(label='Salcatel Printers',bpm=123.45,off=.48,song='Harder, Better, Faster, Stronger (Daft Punk) from 0:51',ex='Sample job on screen',
 hook='Every quote.<br>By <span class="hl">calculator.</span>',ghosts=['÷ ×','10 M','2 S','2 S'],
 old='<div class="hd"><span class="ctitle" style="font-size:38px">Quote: 5,000 boxes</span><span class="badge bad">By hand</span></div>'+row('o1','Boxes per sheet','<b style="font-size:52px;line-height:34px">÷</b>','red')+row('o2','Sheets needed','<b style="font-size:52px;line-height:34px">×</b>','red')+row('o3','Paper, plates and ink','<b style="font-size:52px;line-height:34px">+</b>','red')+row('o4','Cutting and finishing','<b style="font-size:52px;line-height:34px">=</b>','red'),
 h1='The customer<br>is <span class="hl">waiting.</span>',n=10,nt='minutes for one quote',ns='Every size and rate, by hand.',
 h2='Now it prices<br><span class="hl">itself.</span>',
 new='<div class="hd"><span class="ctitle" style="font-size:38px">Quote: 5,000 boxes</span><span class="badge good" id="st">Working</span></div><div id="sheet" style="display:grid;grid-template-columns:repeat(4,1fr);gap:10px;background:#EEF4FC;border:3px solid #D3DFF1;border-radius:18px;padding:14px;margin-bottom:12px">'+''.join(f'<i id="q{i}" style="display:block;height:44px;border-radius:8px;background:var(--blue)"></i>' for i in range(8))+'</div>'+row('a1','Fits 8 per sheet',t=True)+row('a2','625 sheets',t=True)+row('a3','Paper, ink and finishing priced',t=True)+'<div class="ft grn" id="a5">Quote ready to send</div>',
 newjs="for (let i = 0; i < 8; i++) { const t0 = T2 + 0.5 + i * 0.07, k = spring(t - t0, 0.7, 20); set('#q' + i, { o: t >= t0 ? 1 : 0.12, s: t >= t0 ? lerp(0.6, 1, k) : 0.9 }); } [1,2,3].forEach(i => land('a' + i, t, C(i * 1.1 + 0.4), 20, 'flex')); land('a5', t, C(4.7), 16); $('st').textContent = t >= C(4.7) ? 'Ready' : 'Working';",
 h3='Same job.<br>Faster <span class="hl">quote.</span>',b=('10 minutes','on a calculator'),a=('2 seconds','once the job is typed in'),
 end='Quotes in<br><span class="hl">seconds.</span>',send='Send this to someone who still quotes by calculator.'),
}
def build(n,c):
    subprocess.run(['bash','/home/claude/cgw/reels-kit/init.sh',n],check=True,stdout=subprocess.DEVNULL)
    g=c['ghosts']
    html=f'''<!doctype html>
<html lang="en"><head><meta charset="utf-8"><title>Calcera before/after reel: {n}</title>
{CSS}{CSS2}</style></head>
<body><div id="stage">
  <div id="ground"></div><div id="navy" data-deco="1"></div><div id="grid" data-deco="1"></div>
  <img id="logo" src="assets/logo-white.svg" alt="Calcera"><div id="label">{c['label']}</div>
  <div class="scene" id="M">
    <div class="ghost" id="g1" data-deco="1">{g[0]}</div><div class="ghost" id="g2" data-deco="1">{g[1]}</div><div class="ghost" id="g3" data-deco="1">{g[2]}</div>
    <h1 class="h1" id="h0">{c['hook']}</h1><h1 class="h1" id="h1">{c['h1']}</h1><h1 class="h1" id="h2">{c['h2']}</h1><h1 class="h1" id="h3">{c['h3']}</h1>
    <div class="chipz" id="cb">Before</div><div class="chipz" id="ca">After</div>
    <div class="card pad" id="old">{c['old']}</div>
    <div class="card" id="cost"><div class="big" id="nn">0</div><div class="lt">{c['nt']}</div><div class="ls">{c['ns']}</div></div>
    <div class="card pad" id="new">{c['new']}</div>
    <div id="scan" data-deco="1"></div>
    <div class="sum" id="sb"><span class="k">Before</span><span class="n">{c['b'][0]}</span><span class="d">{c['b'][1]}</span></div>
    <div class="sum" id="sa"><span class="k">After</span><span class="n">{c['a'][0]}</span><span class="d">{c['a'][1]}</span></div>
    <div id="ex">{c.get("ex","Example figures")}</div><div class="ghost" id="g4" data-deco="1">{g[3]}</div>
  </div>
  <div class="scene" id="F"><div class="fground" data-deco="1"></div><div class="fgrid" data-deco="1"></div>
    <img id="endLogo" src="assets/logo-white.svg" alt="Calcera"><h1 class="h1" id="hF" style="top:600px">{c['end']}</h1>
    <div id="pill">{PLANE}Send us a DM</div><div id="url">calcera.global</div><div id="sendln">{SENDSVG}<span>{c['send']}</span></div></div>
</div>
<script src="engine.js"></script><script>
{HELP}
// {c['song']}
const BPM = {c['bpm']}, OFF = {c['off']}, B = i => E.beat(i, BPM, OFF), near = s => B(Math.round((s - OFF) * BPM / 60));
const T1 = near(3.3), T2 = near(5.6), T3 = near(10.0), END_IN = near(12.2), END = 15;
const OT = [0, 0.45, 0.95, 1.45].map((s, i) => i ? near(s + 0.05) : -1);
const C = i => T2 + 0.55 + (T3 - T2 - 0.55 - 0.9) * (i / 5.5);   // steps inside the After scene
window.REEL = {{ duration: END, fps: 30 }};
['#h0', '#h1', '#h2', '#h3', '#hF'].forEach(s => E.splitWords(s));
window.render = function (t) {{
  E.scenes(t, [['M', 0, END_IN + 0.45], ['F', END_IN, END + 0.1]]);
  const hdr = 1 - p(t, END_IN + 0.1, 0.15, 'in3'); set('#logo', {{ o: hdr }}); set('#label', {{ o: hdr }});
  set('#navy', {{ o: t < T1 ? 0 : t < T2 - 0.2 ? p(t, T1, 0.3, 'inOut2') : 1 - p(t, T2 - 0.2, 0.25, 'inOut2') }});
  if (t < END_IN + 0.45) {{
    headline('h0', t, 0, T1 - 0.2); headline('h1', t, T1, T2 - 0.2); headline('h2', t, T2 + 0.1, T3 - 0.2); headline('h3', t, T3, END_IN + 0.4);
    ghost('g1', t, 0, T1 - 0.2); ghost('g2', t, T1, T2 - 0.2); ghost('g3', t, T2, T3 - 0.2); ghost('g4', t, T3, END_IN + 0.4); set('#ex', {{ o: p(t, T3 + 0.8, 0.3, 'out3') * (t < END_IN + 0.45 ? 1 : 0) }});
    // BEFORE: rows land from the first half second
    cardIO('old', t, 0, T1 - 0.2, 60);
    [1, 2, 3, 4].forEach(i => {{ if (!$('o' + i)) return; const on = t >= OT[i - 1]; $('o' + i).style.display = on ? '' : 'none'; const k = spring(t - OT[i - 1], 0.75, 17); set('#o' + i, {{ o: on ? Math.min(1, (t - OT[i - 1]) / 0.08) : 0, y: on ? lerp(18, 0, k) : 0 }}); }});
    {c.get('oldjs','')}
    set('#cb', {{ o: t < T1 - 0.2 ? 1 : t < T1 ? 1 - p(t, T1 - 0.2, 0.15) : t >= T2 && t < T2 + 0.45 ? 1 - p(t, T2 + 0.3, 0.12) : 0 }});
    // COST
    cardIO('cost', t, T1, T2 - 0.2, 60);
    const kc = p(t, T1 + 0.2, 0.5, 'out3'); $('nn').textContent = Math.round({c['n']} * kc);
    set('#nn', {{ s: t < T1 + 0.7 ? 1 : lerp(1.12, 1, spring(t - T1 - 0.7, 0.6, 22)) }});
    // AFTER: the old card comes back for a moment and a line wipes it into the new one
    const w = p(t, T2 + 0.12, 0.45, 'inOut3'), H = Math.max($('old').offsetHeight, $('new').offsetHeight);
    if (t >= T2 && t < T2 + 0.6) set('#old', {{ o: 1, y: 0, blur: 0 }});
    $('old').style.clipPath = t >= T2 && t < T2 + 0.6 ? `inset(-60px -60px -90px ${{(w * 100).toFixed(2)}}%)` : 'none';
    if (t >= T2 + 0.1) cardIO('new', t, -1, T3 - 0.2, 0); else set('#new', {{ o: 0 }});
    $('new').style.clipPath = t < T2 + 0.6 ? `inset(-60px ${{((1 - w) * 100).toFixed(2)}}% -90px -60px)` : 'none';
    $('scan').style.left = (116 + 660 * w) + 'px'; $('scan').style.height = (H + 24) + 'px'; set('#scan', {{ o: w > 0 && w < 1 ? 1 : 0 }});
    const ka = spring(t - (T2 + 0.5), 0.7, 16);
    set('#ca', {{ o: t >= T2 + 0.5 ? Math.min(1, (t - T2 - 0.5) / 0.08) * (1 - p(t, T3 - 0.2, 0.15)) : 0, s: lerp(0.8, 1, ka) }});
    {c['newjs']}
    // SIDE BY SIDE
    const k1 = spring(t - T3 - 0.1, 0.8, 15), k2 = spring(t - T3 - 0.5, 0.75, 15);
    set('#sb', {{ o: t >= T3 + 0.1 ? Math.min(1, (t - T3 - 0.1) / 0.08) : 0, y: lerp(40, 0, k1) }});
    set('#sa', {{ o: t >= T3 + 0.5 ? Math.min(1, (t - T3 - 0.5) / 0.08) : 0, y: lerp(40, 0, k2) }});
  }}
  if (t >= END_IN) {{
    set('#F', {{ clip: `circle(${{(2400 * p(t, END_IN, 0.45, 'in3')).toFixed(1)}}px at 450px 1010px)` }});
    const k2 = p(t, END_IN + 0.3, 0.3, 'outExpo'); set('#endLogo', {{ o: k2, blur: (1 - k2) * 8 }});
    E.wordsIn('#hF', t, END_IN + 0.4, {{ gap: 0.08, dur: 0.16 }});
    const kp = spring(t - (END_IN + 0.8), 0.8, 14); set('#pill', {{ o: Math.min(1, Math.max(0, (t - (END_IN + 0.8)) / 0.1)), s: lerp(0.9, 1, kp) }});
    set('#url', {{ o: p(t, END_IN + 0.95, 0.3, 'out3') }});
    const ks = p(t, END_IN + 0.9, 0.3, 'out3'); set('#sendln', {{ o: ks, blur: (1 - ks) * 6 }});
  }}
}};
window.render(0);
</script></body></html>'''
    open(f'{n}/index.html','w').write(html)
os.chdir('/home/claude/ba')
if __name__=='__main__':
    for n,c in R.items():
        if n in (__import__('sys').argv[1:] or R): build(n,c)
