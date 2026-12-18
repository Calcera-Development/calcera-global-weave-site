"""Calendar reels, 24 Dec to 7 Jan: unwrapped, one order five jobs, spreadsheet, onboarding, branch sales. Same skeleton as the service reels."""
exec(open("/home/claude/reels/svc_build.py").read().split("R = []")[0])

R = []

# ================= THU 24 DEC: YOUR 2026, UNWRAPPED =================
R.append(dict(dir="wrap", title="Calcera reel: your 2026 unwrapped", label="Automation",
  song='"All I Want for Christmas Is You" (Mariah Carey), 150 BPM, clip from 1:22 (chorus at 1:22.55); cuts every second beat', bpm=150, off=0.55,
  T=["B(8)", "B(14)", "B(20)", "B(30)"],
  hooks={1: "Your 2026,<br><span class=\"hl\">unwrapped.</span>", 2: "Your top job<br>this <span class=\"hl\">year?</span>", 3: "52 hours on<br>one <span class=\"hl\">task?</span>"},
  heads=["Your top job:<br><span class=\"hl\">copy-paste.</span>", "52 hours<br>on one <span class=\"hl\">task.</span>", "2027: let it<br>run <span class=\"hl\">itself.</span>"],
  ghosts=["2026", "#1", "52", "2027"],
  end="Here’s to an<br>easier <span class=\"hl\">2027.</span>", iris="a4",
  css="""
#gift{padding:24px;display:flex;flex-direction:column;gap:14px}
.box{height:200px;border-radius:24px;background:linear-gradient(135deg,#1560BD,#0B2F68);position:relative;overflow:hidden;display:flex;align-items:center;justify-content:center}
.rv{position:absolute;left:50%;top:0;bottom:0;width:36px;margin-left:-18px;background:var(--amber)}
.rh{position:absolute;top:50%;left:0;right:0;height:36px;margin-top:-18px;background:var(--amber)}
.tag{position:relative;background:#fff;color:var(--deep);font-family:"Bricolage";font-weight:800;font-size:34px;border-radius:999px;padding:12px 26px}
.gr{display:flex;justify-content:space-between;align-items:center;font-size:30px;font-weight:800;color:var(--ink);background:var(--tint);border-radius:18px;padding:16px 22px}
#top{padding:26px 30px;display:flex;flex-direction:column;gap:10px}
.rk{display:flex;align-items:center;gap:20px;padding:12px 0;opacity:0}
.rk+.rk{border-top:2px solid #E3EAF5}
.rn{font-family:"Bricolage";font-weight:800;font-size:56px;width:84px;flex:none;letter-spacing:-.03em}
#hours{padding:40px 44px}
#flow{padding:26px 30px;display:flex;flex-direction:column;gap:6px}
.af{display:flex;align-items:center;gap:20px;padding:14px 0;opacity:0}
.af+.af{border-top:2px solid #E3EAF5}
""",
  cards=f"""
    <div class="card" id="gift">
      <div class="box"><div class="rv" id="rv"></div><div class="rh" id="rh"></div><span class="tag">Your year at work</span></div>
      <div class="gr" id="gx1">Messages answered by hand <span style="color:var(--red)">Too many</span></div>
      <div class="gr" id="gx2">Orders typed twice <span style="color:var(--red)">Every day</span></div>
    </div>
    <div class="card" id="top">
      <div class="sub">Your top jobs of 2026</div>
      <div class="rk" id="k1"><span class="rn" style="color:var(--red)">#1</span><span class="strong">Copy-paste</span></div>
      <div class="rk" id="k2"><span class="rn" style="color:var(--blue)">#2</span><span class="strong">Answering the same question</span></div>
      <div class="rk" id="k3"><span class="rn" style="color:var(--blue)">#3</span><span class="strong">Chasing payments</span></div>
    </div>
    <div class="card" id="hours">
      <div class="big" id="n52">0</div>
      <div class="lt">hours a year on one task</div>
      <div class="ls">10 min a day × 6 days × 52 weeks.</div>
    </div>
    <div class="card" id="flow">
      <div class="row" style="justify-content:space-between;padding-bottom:6px"><span class="ctitle" style="font-size:38px">New order #3188</span><span style="background:var(--tint);color:var(--blue);font-size:28px;font-weight:800;border-radius:999px;padding:8px 18px">Automatic</span></div>
      <div class="af" id="a1"><span class="tick">{TICK}</span><span class="strong">Invoice sent</span></div>
      <div class="af" id="a2"><span class="tick">{TICK}</span><span class="strong">Stock updated</span></div>
      <div class="af" id="a3"><span class="tick">{TICK}</span><span class="strong">Customer told on WhatsApp</span></div>
      <div class="af" id="a4"><span class="tick">{TICK}</span><span class="strong">Accounts updated</span></div>
    </div>""",
  render_js="""
    const D = i => B(2 * i);
    cardIO('gift', t, 0, T1 - 0.2, 60);
    set('#gx1', { o: 1 }); land('gx2', t, D(1), 20, 'flex');
    cardIO('top', t, T1, T2 - 0.2, 60);
    land('k1', t, T1 + 0.12, 20, 'flex'); land('k2', t, D(5), 20, 'flex'); land('k3', t, D(6), 20, 'flex');
    cardIO('hours', t, T2, T3 - 0.2, 60);
    const kc = p(t, T2 + 0.25, 0.6, 'out3');
    $('n52').textContent = Math.round(52 * kc);
    set('#n52', { s: t < T2 + 0.85 ? 1 : lerp(1.1, 1, spring(t - T2 - 0.85, 0.6, 22)) });
    cardIO('flow', t, T3, END_IN + 0.4, 80);
    land('a1', t, T3 + 0.15, 20, 'flex'); land('a2', t, D(11), 20, 'flex'); land('a3', t, D(12), 20, 'flex'); land('a4', t, D(13), 20, 'flex');
"""))

# ================= MON 28 DEC: ONE ORDER, FIVE JOBS =================
JOBS = [("Type it into the stock sheet", "3 min"), ("Make the invoice", "4 min"), ("Book the courier", "3 min"), ("Message the customer", "2 min"), ("Update the accounts", "3 min")]
jobs_by_hand = "".join(f'<div class="jb" id="j{i+1}"><span class="strong" style="flex:1">{a}</span><span style="font-size:30px;font-weight:800;color:var(--red)">{b}</span></div>' for i, (a, b) in enumerate(JOBS))
jobs_auto = "".join(f'<div class="jb" id="u{i+1}"><span class="tick" style="width:40px;height:40px">{TICK}</span><span class="strong" style="flex:1">{a}</span></div>' for i, (a, b) in enumerate(JOBS))
R.append(dict(dir="order", title="Calcera reel: one order five jobs", label="Automation",
  song='"Happy" (Pharrell Williams), 160 BPM, clip from 0:24 (chorus at 0:24.56); cuts every second beat', bpm=160, off=0.56,
  T=["B(8)", "B(16)", "B(22)", "B(32)"],
  hooks={1: "One order.<br>Five <span class=\"hl\">jobs.</span>", 2: "Still typing<br>orders <span class=\"hl\">twice?</span>", 3: "15 minutes<br>per <span class=\"hl\">order?</span>"},
  heads=["All done<br>by <span class=\"hl\">hand.</span>", "10 hours<br>a <span class=\"hl\">week.</span>", "Now it’s<br><span class=\"hl\">automatic.</span>"],
  ghosts=["NEW", "15", "10 H", "0"],
  end="Sell more.<br>Type <span class=\"hl\">less.</span>", iris="af",
  css="""
#neword{padding:30px 34px;display:flex;flex-direction:column;gap:16px}
.li{display:flex;justify-content:space-between;font-size:30px;font-weight:700;color:var(--ink);background:var(--tint);border-radius:16px;padding:14px 20px}
#jobs,#auto{padding:22px 30px;display:flex;flex-direction:column;gap:0}
.jb{display:flex;align-items:center;gap:16px;padding:14px 0;opacity:0}
.jb+.jb{border-top:2px solid #E3EAF5}
#tot{display:flex;justify-content:space-between;font-size:32px;font-weight:800;color:var(--red);border-top:3px solid var(--deep);padding-top:14px;margin-top:4px;opacity:0}
#cost{padding:40px 44px}
#af{font-size:30px;font-weight:800;color:var(--green);padding-top:14px;margin-top:4px;border-top:3px solid var(--green);opacity:0}
""",
  cards=f"""
    <div class="card" id="neword">
      <div class="row" style="justify-content:space-between"><span class="ctitle">New order #3188</span><span style="background:#E3F4EA;color:var(--green);font-size:28px;font-weight:800;border-radius:999px;padding:8px 18px">Paid</span></div>
      <div class="li"><span>Linen shirt (M)</span><span>× 1</span></div>
      <div class="li"><span>Canvas tote</span><span>× 2</span></div>
      <div class="sub">Ship to Daniel M. · Express</div>
    </div>
    <div class="card" id="jobs">{jobs_by_hand}<div id="tot"><span>Every order</span><span>15 min</span></div></div>
    <div class="card" id="cost">
      <div class="big" id="n10">0</div>
      <div class="lt">hours a week, gone</div>
      <div class="ls">15 minutes × 40 orders a week.</div>
    </div>
    <div class="card" id="auto">{jobs_auto}<div id="af">All five, done for you. Zero copy-paste.</div></div>""",
  render_js="""
    cardIO('neword', t, 0, T1 - 0.2, 60);
    cardIO('jobs', t, T1, T2 - 0.2, 60);
    ['j1', 'j2', 'j3', 'j4', 'j5'].forEach((j, i) => land(j, t, (i === 0 ? T1 + 0.1 : B(8 + i)), 18, 'flex'));
    land('tot', t, B(14), 18, 'flex');
    cardIO('cost', t, T2, T3 - 0.2, 60);
    const kc = p(t, T2 + 0.25, 0.5, 'out3');
    $('n10').textContent = Math.round(10 * kc);
    set('#n10', { s: t < T2 + 0.75 ? 1 : lerp(1.1, 1, spring(t - T2 - 0.75, 0.6, 22)) });
    cardIO('auto', t, T3, END_IN + 0.4, 80);
    ['u1', 'u2', 'u3', 'u4', 'u5'].forEach((u, i) => land(u, t, (i === 0 ? T3 + 0.1 : B(22 + i)), 18, 'flex'));
    land('af', t, B(28), 18, 'block');
"""))

# ================= THU 31 DEC: SAME OLD SHEET =================
R.append(dict(dir="sheet", title="Calcera reel: new year same old sheet", label="Web Development",
  song='"Celebration" (Kool and the Gang), 121 BPM, clip from 0:32 (chorus at 0:32.77)', bpm=121, off=0.77,
  T=["B(5)", "B(10)", "B(14)", "B(23)"],
  hooks={1: "New year.<br>Same old <span class=\"hl\">sheet?</span>", 2: "Who has the<br>latest <span class=\"hl\">version?</span>", 3: "Which file is<br>the real <span class=\"hl\">one?</span>"},
  heads=["Three people.<br>Three <span class=\"hl\">versions.</span>", "One typo.<br>Wrong <span class=\"hl\">stock.</span>", "One app.<br>One <span class=\"hl\">truth.</span>"],
  ghosts=["v3", "3", "#REF!", "LIVE"],
  end="Send this to<br>a <span class=\"hl\">friend.</span>", iris="upd",
  css="""
#files{padding:14px 34px}
.fr{display:flex;align-items:center;gap:18px;padding:16px 0}
.fr+.fr{border-top:2px solid #E3EAF5}
.xl{width:52px;height:52px;border-radius:12px;background:#E3F4EA;color:var(--green);font-family:"Bricolage";font-weight:800;font-size:28px;display:flex;align-items:center;justify-content:center;flex:none}
#chat{padding:26px 26px 28px}
.b{max-width:540px;font-size:30px;font-weight:600;line-height:1.24;border-radius:28px;padding:14px 22px;margin-top:12px;opacity:0;width:fit-content;background:var(--tint);color:var(--ink);border-bottom-left-radius:8px}
.b b{display:block;font-size:28px;color:var(--blue);font-weight:800}
#err{padding:26px 30px;display:flex;flex-direction:column;gap:0}
.cr{display:flex;font-size:30px;font-weight:700;color:var(--ink)}
.cr span{padding:14px 16px;border:2px solid #E3EAF5;margin:-1px}
.cr span:first-child{flex:1}
.cr span:last-child{width:170px;text-align:right}
#bad{color:var(--red);background:#FDECEC;font-weight:800}
#app{padding:26px 30px;display:flex;flex-direction:column;gap:4px}
.sr{display:flex;justify-content:space-between;align-items:center;padding:14px 0;font-size:30px;font-weight:800;color:var(--ink);opacity:0}
.sr+.sr{border-top:2px solid #E3EAF5}
#q1{font-family:"Bricolage";font-size:36px}
#upd{display:flex;align-items:center;gap:12px;font-size:28px;font-weight:700;color:var(--green);padding-top:12px;border-top:3px solid var(--green);margin-top:6px;opacity:0}
""",
  cards=f"""
    <div class="card" id="files">
      <div class="fr" id="f1"><span class="xl">X</span><span class="strong">stock_final.xlsx</span></div>
      <div class="fr" id="f2"><span class="xl">X</span><span class="strong">stock_final_v2.xlsx</span></div>
      <div class="fr" id="f3"><span class="xl">X</span><span class="strong">stock_FINAL_v3 (2).xlsx</span></div>
      <div class="fr" id="f4"><span class="xl">X</span><span class="strong">stock_final_USE THIS.xlsx</span></div>
    </div>
    <div class="card" id="chat">
      <div class="row" style="justify-content:space-between;padding:0 8px 4px"><span class="sub">Stock team</span><span class="sub">9:12 am</span></div>
      <div class="b" id="c1"><b>Daniel M.</b>Sent you the new file</div>
      <div class="b" id="c2"><b>Priya R.</b>Which one is the latest?</div>
      <div class="b" id="c3"><b>Omar A.</b>I edited the old one, sorry</div>
    </div>
    <div class="card" id="err">
      <div class="sub" style="padding-bottom:12px">stock_FINAL_v3 (2).xlsx</div>
      <div class="cr"><span>Linen shirt (M)</span><span>12</span></div>
      <div class="cr"><span>Canvas tote</span><span>7</span></div>
      <div class="cr"><span>Total in stock</span><span id="bad">#REF!</span></div>
      <div class="ls" style="margin-top:18px">Nobody noticed until the order arrived.</div>
    </div>
    <div class="card" id="app">
      <div class="row" style="justify-content:space-between;padding-bottom:6px"><span class="ctitle">Stock</span><span style="background:#E3F4EA;color:var(--green);font-size:28px;font-weight:800;border-radius:999px;padding:8px 18px">Live</span></div>
      <div class="sr" id="s1"><span>Linen shirt (M)</span><span id="q1">12</span></div>
      <div class="sr" id="s2"><span>Canvas tote</span><span>7</span></div>
      <div class="sr" id="s3"><span>Total in stock</span><span id="qt">19</span></div>
      <div id="upd"><span id="updT">Updated 2 seconds ago by Priya R.</span></div>
    </div>""",
  render_js="""
    cardIO('files', t, 0, T1 - 0.2, 60);
    $('f1').style.display = 'flex'; set('#f1', { o: 1 });
    land('f2', t, B(0) + 0.05, 20, 'flex'); land('f3', t, B(1) + 0.05, 20, 'flex'); land('f4', t, B(2) + 0.05, 20, 'flex');
    cardIO('chat', t, T1, T2 - 0.2, 60);
    land('c1', t, T1 + 0.12, 20, 'block'); land('c2', t, B(7), 20, 'block'); land('c3', t, B(8), 20, 'block');
    cardIO('err', t, T2, T3 - 0.2, 60);
    set('#bad', { s: t < T2 + 0.5 ? 1 : lerp(1.15, 1, spring(t - T2 - 0.5, 0.6, 22)) });
    cardIO('app', t, T3, END_IN + 0.4, 80);
    land('s1', t, T3 + 0.12, 20, 'flex'); land('s2', t, B(15), 20, 'flex'); land('s3', t, B(16), 20, 'flex'); land('upd', t, B(17), 20, 'flex');
    const sold = t >= B(19);
    $('q1').textContent = sold ? '11' : '12'; $('qt').textContent = sold ? '18' : '19';
    $('q1').style.color = sold ? '#1E7A4C' : '#1A2640';
    set('#q1', { s: sold ? lerp(1.25, 1, spring(t - B(19), 0.6, 20)) : 1 });
    $('updT').textContent = sold ? 'Sold at the Mall just now' : 'Updated 2 seconds ago by Priya R.';
"""))

# ================= MON 4 JAN: NEW CLIENT, PAPERWORK DONE =================
R.append(dict(dir="onboard", title="Calcera reel: new client paperwork done", label="Automation",
  song='"Sugar" (Maroon 5), 120 BPM, clip from 0:39 (chorus at 0:39.49)', bpm=120, off=0.49,
  T=["B(5)", "B(10)", "B(14)", "B(23)"],
  hooks={1: "New client?<br>Paperwork <span class=\"hl\">done.</span>", 2: "Still typing<br>client <span class=\"hl\">forms?</span>", 3: "Onboarding in<br>one <span class=\"hl\">link.</span>"},
  heads=["Two days of<br><span class=\"hl\">emails.</span>", "Before any<br>real <span class=\"hl\">work.</span>", "Now it’s<br>one <span class=\"hl\">link.</span>"],
  ghosts=["NEW", "@", "2", "1"],
  end="Start the<br>real <span class=\"hl\">work.</span>", iris="ready",
  css="""
#todo{padding:26px 30px;display:flex;flex-direction:column;gap:0}
.td{display:flex;align-items:center;gap:18px;padding:12px 0}
.td+.td{border-top:2px solid #E3EAF5}
.bx{width:40px;height:40px;border-radius:10px;border:3px solid #D3DFF1;flex:none}
#mail{padding:24px 30px;display:flex;flex-direction:column;gap:0}
.ml{display:flex;flex-direction:column;gap:4px;padding:14px 0;opacity:0}
.ml+.ml{border-top:2px solid #E3EAF5}
#days{padding:40px 44px}
#port{padding:26px 30px;display:flex;flex-direction:column;gap:4px}
.ps{display:flex;align-items:center;gap:20px;padding:14px 0;opacity:0}
.ps+.ps{border-top:2px solid #E3EAF5}
#ready{display:flex;align-items:center;gap:14px;background:var(--green);color:#fff;border-radius:24px;padding:18px 22px;font-size:30px;font-weight:800;margin-top:10px;opacity:0}
""",
  cards=f"""
    <div class="card" id="todo">
      <div class="ctitle" style="padding-bottom:10px">New client: Priya R.</div>
      <div class="td"><span class="bx"></span><span class="strong">Engagement letter</span></div>
      <div class="td"><span class="bx"></span><span class="strong">ID check</span></div>
      <div class="td"><span class="bx"></span><span class="strong">Intake form</span></div>
      <div class="td"><span class="bx"></span><span class="strong">Deposit</span></div>
      <div class="sub" style="color:var(--red);padding-top:10px">All by hand, all by email</div>
    </div>
    <div class="card" id="mail">
      <div class="ml" id="e1"><span class="sub">Mon 9:02 am</span><span class="strong">Sent the intake form</span></div>
      <div class="ml" id="e2"><span class="sub">Mon 4:30 pm</span><span class="strong">Asked for her ID again</span></div>
      <div class="ml" id="e3"><span class="sub">Tue 11:15 am</span><span class="strong">Signed letter still missing</span></div>
      <div class="ml" id="e4"><span class="sub">Tue 5:40 pm</span><span class="strong">Resent the deposit details</span></div>
    </div>
    <div class="card" id="days">
      <div class="big" id="n2">0</div>
      <div class="lt">days to onboard one client</div>
      <div class="ls">All by hand, all by email.</div>
    </div>
    <div class="card" id="port">
      <div class="row" style="justify-content:space-between;padding-bottom:6px"><span class="ctitle">Priya R.</span><span style="background:var(--tint);color:var(--blue);font-size:28px;font-weight:800;border-radius:999px;padding:8px 18px">Onboarding link</span></div>
      <div class="ps" id="p1"><span class="tick">{TICK}</span><span class="strong">Details filled in</span></div>
      <div class="ps" id="p2"><span class="tick">{TICK}</span><span class="strong">ID uploaded</span></div>
      <div class="ps" id="p3"><span class="tick">{TICK}</span><span class="strong">Letter signed</span></div>
      <div class="ps" id="p4"><span class="tick">{TICK}</span><span class="strong">Deposit paid</span></div>
      <div id="ready">{TICK}Ready to start: Priya R.</div>
    </div>""",
  render_js="""
    cardIO('todo', t, 0, T1 - 0.2, 60);
    cardIO('mail', t, T1, T2 - 0.2, 60);
    land('e1', t, T1 + 0.12, 20, 'flex'); land('e2', t, B(6), 20, 'flex'); land('e3', t, B(7), 20, 'flex'); land('e4', t, B(8), 20, 'flex');
    cardIO('days', t, T2, T3 - 0.2, 60);
    const kc = p(t, T2 + 0.25, 0.4, 'out3');
    $('n2').textContent = Math.round(2 * kc);
    set('#n2', { s: t < T2 + 0.65 ? 1 : lerp(1.12, 1, spring(t - T2 - 0.65, 0.6, 22)) });
    cardIO('port', t, T3, END_IN + 0.4, 80);
    land('p1', t, T3 + 0.12, 20, 'flex'); land('p2', t, B(15), 20, 'flex'); land('p3', t, B(16), 20, 'flex'); land('p4', t, B(17), 20, 'flex');
    land('ready', t, B(19), 26, 'flex');
"""))

# ================= THU 7 JAN: WHICH BRANCH SOLD THE MOST =================
BR = [("City Centre", 42), ("Mall", 57), ("Airport", 31), ("Online", 64)]
bars = "".join(f'<div class="br" id="r{i+1}"><span class="bn">{n}</span><span class="track"><span class="fill" id="f{i+1}"></span></span><span class="cnt" id="n{i+1}">0</span></div>' for i, (n, v) in enumerate(BR))
R.append(dict(dir="sales", title="Calcera reel: which branch sold the most", label="Custom software",
  song='"Treasure" (Bruno Mars), 116 BPM, clip from 0:37 (chorus at 0:37.66)', bpm=116, off=0.66,
  T=["B(5)", "B(9)", "B(13)", "B(22)"],
  hooks={1: "Which branch<br>sold the <span class=\"hl\">most?</span>", 2: "Still waiting<br>for <span class=\"hl\">reports?</span>", 3: "Sales numbers<br>by <span class=\"hl\">WhatsApp?</span>"},
  heads=["Totals added<br>up at <span class=\"hl\">night.</span>", "By then, it’s<br>too <span class=\"hl\">late.</span>", "Now it’s<br><span class=\"hl\">live.</span>"],
  ghosts=["9 PM", "11:48", "2 PM", "LIVE"],
  end="Know today,<br>not <span class=\"hl\">tomorrow.</span>", iris="alert",
  css="""
#group{padding:26px 26px 28px}
.gb{max-width:560px;font-size:30px;font-weight:600;line-height:1.24;border-radius:28px;padding:14px 22px;margin-top:12px;width:fit-content;background:var(--tint);color:var(--ink);border-bottom-left-radius:8px}
.gb b{display:block;font-size:28px;color:var(--blue);font-weight:800}
#sheet{padding:26px 30px;display:flex;flex-direction:column;gap:0}
.cr{display:flex;font-size:30px;font-weight:700;color:var(--ink);opacity:0}
.cr span{padding:14px 16px;border:2px solid #E3EAF5;margin:-1px}
.cr span:first-child{flex:1}
.cr span:last-child{width:150px;text-align:right}
#late{padding:30px 34px;display:flex;flex-direction:column;gap:14px}
.lr{display:flex;align-items:center;gap:16px;border-radius:20px;padding:18px 20px;font-size:30px;font-weight:800;opacity:0}
#dash{padding:28px 30px 30px}
.br{display:flex;align-items:center;gap:16px;padding:14px 0;opacity:0}
.br+.br{border-top:2px solid #E3EAF5}
.bn{width:180px;font-size:30px;font-weight:800;flex:none;color:var(--ink)}
.track{flex:1;height:18px;border-radius:9px;background:#E8EEF7;position:relative;overflow:hidden}
.fill{position:absolute;left:0;top:0;bottom:0;width:0;border-radius:9px;background:var(--blue)}
.cnt{width:56px;text-align:right;font-family:"Bricolage";font-weight:800;font-size:36px;flex:none;color:var(--deep)}
#alert{display:flex;align-items:center;gap:14px;background:#FFF3DC;color:#8A5A00;border-radius:20px;padding:16px 20px;font-size:28px;font-weight:800;margin-top:12px;opacity:0}
""",
  cards=f"""
    <div class="card" id="group">
      <div class="row" style="justify-content:space-between;padding:0 8px 4px"><span class="sub">Branch managers</span><span class="sub">9:48 pm</span></div>
      <div class="gb" id="w1"><b>City Centre</b>42 sales today</div>
      <div class="gb" id="w2"><b>Mall</b>Sending soon</div>
      <div class="gb" id="w3"><b>Airport</b>Who has the sheet?</div>
    </div>
    <div class="card" id="sheet">
      <div class="sub" style="padding-bottom:12px">Daily sales, typed by hand</div>
      <div class="cr" id="x1"><span>City Centre</span><span>42</span></div>
      <div class="cr" id="x2"><span>Mall</span><span>57</span></div>
      <div class="cr" id="x3"><span>Airport</span><span>?</span></div>
      <div class="cr" id="x4"><span>Online</span><span>64</span></div>
      <div class="ls" style="margin-top:16px">Updated 11:48 pm</div>
    </div>
    <div class="card" id="late">
      <div class="lr" id="l1" style="background:#FDECEC;color:var(--red)">Mall sold out of Linen shirt (M) at 2 pm</div>
      <div class="lr" id="l2" style="background:var(--tint);color:var(--ink)">Nobody saw it until 11:48 pm</div>
    </div>
    <div class="card" id="dash">
      <div class="row" style="justify-content:space-between;padding-bottom:8px"><span class="ctitle">Today</span><span style="background:#E3F4EA;color:var(--green);font-size:28px;font-weight:800;border-radius:999px;padding:8px 18px">Live</span></div>
      {bars}
      <div id="alert">Low stock at the Mall: Linen shirt (M)</div>
    </div>""",
  pre_js="const BRV = [42, 57, 31, 64], BMAX = 64;",
  render_js="""
    cardIO('group', t, 0, T1 - 0.2, 60);
    $('w1').style.display = 'block'; set('#w1', { o: 1 });
    land('w2', t, B(0) + 0.05, 20, 'block'); land('w3', t, B(1) + 0.05, 20, 'block');
    cardIO('sheet', t, T1, T2 - 0.2, 60);
    land('x1', t, T1 + 0.12, 16, 'flex'); land('x2', t, B(6), 16, 'flex'); land('x3', t, B(7), 16, 'flex'); land('x4', t, B(8) - 0.15, 16, 'flex');
    cardIO('late', t, T2, T3 - 0.2, 60);
    land('l1', t, T2 + 0.15, 20); land('l2', t, B(11), 20);
    cardIO('dash', t, T3, END_IN + 0.4, 80);
    BRV.forEach((v, i) => {
      const t0 = i === 0 ? T3 + 0.12 : B(13 + i), kb = p(t, t0 + 0.05, 0.45, 'out3');
      land('r' + (i + 1), t, t0, 20, 'flex');
      $('f' + (i + 1)).style.width = (100 * kb * v / BMAX).toFixed(1) + '%';
      $('f' + (i + 1)).style.background = i === 3 ? '#1E7A4C' : '#1560BD';
      $('n' + (i + 1)).textContent = Math.round(v * kb);
    });
    land('alert', t, B(18), 24, 'flex');
"""))

SENDS = {"store": "Send this to a shop that still sells by DM.", "seo": "Send this to a business nobody can find on Google.", "webapp": "Send this to someone who answers “where’s my order?” all day.", "rnd": "Send this to a friend with a big app idea.", "ux": "Send this to someone whose app takes 7 taps to book.", "wrap": "Send this to someone who copy-pastes all day.", "order": "Send this to a shop owner who types every order twice.", "onboard": "Send this to a firm still emailing forms back and forth.", "sales": "Send this to someone running more than one branch.", "regulars": "Send this to a salon owner who misses her regulars.", "size": "Send this to a shop that’s lost a sale like this.", "invoice": "Send this to someone still chasing invoices."}
for cfg in R:
    cfg['send'] = SENDS.get(cfg['dir'])
    open(f"/home/claude/reels/{cfg['dir']}/index.html", "w").write(page(cfg))
print("built", [c["dir"] for c in R])
