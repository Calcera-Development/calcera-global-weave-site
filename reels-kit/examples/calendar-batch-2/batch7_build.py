"""Calendar reels, 14 to 21 Jan: salon regulars, stock across branches, unpaid invoices. Same skeleton as the service reels."""
exec(open("/home/claude/reels/svc_build.py").read().split("R = []")[0])

R = []

BUBBLES = """
.ib{max-width:540px;font-size:30px;font-weight:600;line-height:1.24;border-radius:28px;border-bottom-left-radius:8px;padding:14px 22px;width:fit-content;background:var(--tint);color:var(--ink)}
.ob{max-width:560px;font-size:30px;font-weight:600;line-height:1.24;border-radius:28px;border-bottom-right-radius:8px;padding:14px 22px;width:fit-content;background:var(--blue);color:#fff;margin-left:auto}
.nt{font-size:28px;font-weight:700;color:var(--slate);margin-top:6px}
.wrapL{display:flex;flex-direction:column;align-items:flex-start;opacity:0}
.wrapR{display:flex;flex-direction:column;align-items:flex-end;opacity:0}
.kv{display:flex;justify-content:space-between;align-items:center;padding:14px 0;font-size:30px;font-weight:800;color:var(--ink)}
.kv+.kv{border-top:2px solid #E3EAF5}
.kv .v{color:var(--slate)}
.pt{background:var(--tint);color:var(--blue);font-size:28px;font-weight:800;border-radius:999px;padding:8px 18px}
.okrow{display:flex;align-items:center;gap:16px;background:#E3F4EA;border-radius:20px;padding:16px 20px;font-size:30px;font-weight:800;color:var(--green);opacity:0}
"""

# ================= THU 14 JAN: WHERE DID YOUR REGULARS GO =================
REG = [("Amara N.", "8 weeks"), ("Daniel M.", "10 weeks"), ("Priya R.", "9 weeks"), ("Omar A.", "12 weeks")]
reg_rows = "".join(f'<div class="kv lr" id="r{i+1}"><span>{a}</span><span style="color:var(--red)">{b}</span></div>' for i, (a, b) in enumerate(REG))
R.append(dict(dir="regulars", title="Calcera reel: where did your regulars go", label="Automation",
  song='"Don\'t Start Now" (Dua Lipa), 124 BPM, clip from 0:47 (chorus at 0:47.40)', bpm=124, off=0.40,
  T=["B(6)", "B(11)", "B(16)", "B(25)"],
  hooks={1: "Where did your<br>regulars <span class=\"hl\">go?</span>", 2: "She used to<br>come <span class=\"hl\">monthly.</span>", 3: "Your regulars<br>are <span class=\"hl\">drifting.</span>"},
  heads=["Nobody<br><span class=\"hl\">noticed.</span>", "20 visits a<br>year, <span class=\"hl\">gone.</span>", "Now they get<br>a <span class=\"hl\">nudge.</span>"],
  ghosts=["8 WKS", "?", "20", "6 WKS"],
  end="Bring them<br><span class=\"hl\">back.</span>", iris="bk",
  css=BUBBLES + """
#client{padding:26px 30px 28px}
#client .kv{opacity:1}
#miss{display:flex;align-items:center;justify-content:space-between;background:#FDECEC;border-radius:20px;padding:16px 20px;font-size:30px;font-weight:800;color:var(--red);margin-top:10px;opacity:0}
#list{padding:26px 30px 24px}
.lr{opacity:0}
#lost{padding:40px 44px}
#nudge{padding:26px 28px 28px;display:flex;flex-direction:column;gap:14px}
""",
  cards="""
    <div class="card" id="client">
      <div class="row" style="justify-content:space-between;padding-bottom:6px"><span class="ctitle">Amara N.</span><span class="pt">Regular</span></div>
      <div class="kv"><span>Usually every</span><span class="v">5 weeks</span></div>
      <div class="kv"><span>Last visit</span><span class="v">19 Nov</span></div>
      <div id="miss"><span>No booking since</span><span>8 weeks</span></div>
    </div>
    <div class="card" id="list">
      <div class="row" style="justify-content:space-between;padding-bottom:6px"><span class="sub">Regulars</span><span class="sub">Last visit</span></div>
      """ + reg_rows + """
    </div>
    <div class="card" id="lost">
      <div class="big" id="n20">0</div>
      <div class="lt">visits a year, gone</div>
      <div class="ls">5 regulars × 4 visits each.</div>
    </div>
    <div class="card" id="nudge">
      <div class="row" style="justify-content:space-between"><span class="ctitle" style="font-size:38px">Amara N.</span><span class="sub">WhatsApp</span></div>
      <div class="wrapR" id="m1"><div class="ob">Hi Amara! It’s been 6 weeks since your colour. Want your usual Saturday slot?</div><div class="nt">Sent automatically</div></div>
      <div class="wrapL" id="m2"><div class="ib">Yes please!</div></div>
      <div class="okrow" id="bk"><span class="tick">""" + TICK + """</span>Booked: Sat, 10:30</div>
    </div>""",
  render_js="""
    cardIO('client', t, 0, T1 - 0.2, 60);
    land('miss', t, B(1) + 0.05, 20, 'flex');
    cardIO('list', t, T1, T2 - 0.2, 60);
    land('r1', t, T1 + 0.12, 16, 'flex'); land('r2', t, B(8), 16, 'flex'); land('r3', t, B(9), 16, 'flex'); land('r4', t, B(10) - 0.12, 16, 'flex');
    cardIO('lost', t, T2, T3 - 0.2, 60);
    const kc = p(t, T2 + 0.25, 0.6, 'out3');
    $('n20').textContent = Math.round(20 * kc);
    set('#n20', { s: t < T2 + 0.85 ? 1 : lerp(1.1, 1, spring(t - T2 - 0.85, 0.6, 22)) });
    cardIO('nudge', t, T3, END_IN + 0.4, 80);
    land('m1', t, T3 + 0.15, 20, 'flex'); land('m2', t, B(19), 20, 'flex'); land('bk', t, B(21), 20, 'flex');
"""))

# ================= MON 18 JAN: DO YOU HAVE SIZE M =================
BRS = [("City Centre", "0", "var(--red)"), ("Mall", "6", "var(--deep)"), ("Airport", "2", "var(--deep)"), ("Online", "4", "var(--deep)")]
br_rows = "".join(f'<div class="kv lr" id="b{i+1}"><span>{a}</span><span style="color:{c};font-family:Bricolage;font-size:36px">{n}</span></div>' for i, (a, n, c) in enumerate(BRS))
R.append(dict(dir="size", title="Calcera reel: do you have size M", label="Custom software",
  song='"Shut Up and Dance" (WALK THE MOON), 128 BPM, clip from 0:48 (chorus at 0:48.22)', bpm=128, off=0.22,
  T=["B(6)", "B(12)", "B(17)", "B(26)"],
  hooks={1: "“Do you have<br>size <span class=\"hl\">M?</span>”", 2: "The sale you<br>never <span class=\"hl\">saw.</span>", 3: "Sold out<br><span class=\"hl\">again?</span>"},
  heads=["Sold out<br><span class=\"hl\">here.</span>", "She left. The<br>Mall had <span class=\"hl\">6.</span>", "Every branch,<br>one <span class=\"hl\">tap.</span>"],
  ghosts=["SIZE M", "0", "6", "1 TAP"],
  end="Never lose<br>the <span class=\"hl\">sale.</span>", iris="hold",
  css=BUBBLES + """
#ask{padding:26px 28px 28px;display:flex;flex-direction:column;gap:14px}
#ask .wrapL{opacity:1}
#zero{padding:26px 30px 24px}
#zero .kv{opacity:0}
#zm{background:#FDECEC;border-radius:16px;padding:14px 16px !important;margin:4px -16px;border-top:none !important}
#zero .kv+#zm, #zm+.kv{border-top:none}
#other{font-size:30px;font-weight:700;color:var(--slate);margin-top:14px;opacity:0}
#six{padding:40px 44px}
#all{padding:26px 30px 28px}
.lr{opacity:0}
#hold{display:flex;align-items:center;justify-content:center;gap:14px;background:var(--blue);color:#fff;border-radius:999px;padding:20px 24px;font-size:30px;font-weight:800;margin-top:14px;opacity:0}
#hold .tick{display:none}
""",
  cards="""
    <div class="card" id="ask">
      <div class="row" style="justify-content:space-between"><span class="ctitle" style="font-size:38px">City Centre</span><span class="sub">3:40 pm</span></div>
      <div class="wrapL"><div class="ib">Do you have this in size M?</div><div class="nt">Customer at the counter</div></div>
      <div class="wrapR" id="a2"><div class="ob">Let me check…</div><div class="nt">Staff</div></div>
    </div>
    <div class="card" id="zero">
      <div class="sub" style="padding-bottom:8px">Stock at City Centre</div>
      <div class="kv" id="z1"><span>Linen shirt (S)</span><span class="v">3</span></div>
      <div class="kv" id="zm"><span>Linen shirt (M)</span><span style="color:var(--red)">0</span></div>
      <div class="kv" id="z3"><span>Linen shirt (L)</span><span class="v">2</span></div>
      <div id="other">Other branches: call and ask</div>
    </div>
    <div class="card" id="six">
      <div class="big" id="n6" style="color:var(--blue)">0</div>
      <div class="lt">in size M at the Mall</div>
      <div class="ls">Two streets away. Nobody knew.</div>
    </div>
    <div class="card" id="all">
      <div class="row" style="justify-content:space-between;padding-bottom:6px"><span class="ctitle">Linen shirt (M)</span><span style="background:#E3F4EA;color:var(--green);font-size:28px;font-weight:800;border-radius:999px;padding:8px 18px">Live</span></div>
      """ + br_rows + """
      <div id="hold"><span class="tick" id="htk">""" + TICK + """</span><span id="htx">Hold at the Mall</span></div>
    </div>""",
  render_js="""
    cardIO('ask', t, 0, T1 - 0.2, 60);
    land('a2', t, B(1) + 0.05, 20, 'flex');
    cardIO('zero', t, T1, T2 - 0.2, 60);
    land('z1', t, T1 + 0.1, 16, 'flex'); land('zm', t, B(8), 16, 'flex'); land('z3', t, B(9), 16, 'flex'); land('other', t, B(10), 16, 'block');
    set('#zm', { s: t < B(8) + 0.3 ? 1 : lerp(1.06, 1, spring(t - B(8) - 0.3, 0.6, 22)) });
    cardIO('six', t, T2, T3 - 0.2, 60);
    const kc = p(t, T2 + 0.25, 0.5, 'out3');
    $('n6').textContent = Math.round(6 * kc);
    set('#n6', { s: t < T2 + 0.75 ? 1 : lerp(1.12, 1, spring(t - T2 - 0.75, 0.6, 22)) });
    cardIO('all', t, T3, END_IN + 0.4, 80);
    land('b1', t, T3 + 0.12, 16, 'flex'); land('b2', t, B(18), 16, 'flex'); land('b3', t, B(19), 16, 'flex'); land('b4', t, B(20), 16, 'flex');
    land('hold', t, B(21), 20, 'flex');
    tapAt('hold', t, B(23));
    const held = t >= B(23) + 0.05;
    $('hold').style.background = held ? '#1E7A4C' : '#1560BD';
    $('htk').style.display = held ? 'flex' : 'none';
    $('htk').style.width = '44px'; $('htk').style.height = '44px'; $('htk').style.background = 'rgba(255,255,255,.22)';
    $('htx').textContent = held ? 'Held at the Mall until 6 pm' : 'Hold at the Mall';
    set('#hold', { s: held ? lerp(1.06, 1, spring(t - B(23) - 0.05, 0.6, 20)) : 1 });
"""))

# ================= THU 21 JAN: INVOICE SENT, STILL UNPAID =================
R.append(dict(dir="invoice", title="Calcera reel: invoice sent still unpaid", label="Automation",
  song='"Bad Habits" (Ed Sheeran), 126 BPM, clip from 0:39 (chorus at 0:39.24)', bpm=126, off=0.24,
  T=["B(6)", "B(12)", "B(17)", "B(26)"],
  hooks={1: "Invoice sent.<br>Still <span class=\"hl\">unpaid.</span>", 2: "47 days to<br>get <span class=\"hl\">paid?</span>", 3: "Still chasing<br><span class=\"hl\">payments?</span>"},
  heads=["You chase.<br>They <span class=\"hl\">delay.</span>", "47 days to<br>get <span class=\"hl\">paid.</span>", "Now it chases<br><span class=\"hl\">itself.</span>"],
  ghosts=["INV", "DAY 41", "47", "9"],
  end="Get paid<br>on <span class=\"hl\">time.</span>", iris="paid",
  css=BUBBLES + """
#inv{padding:26px 30px 28px}
#inv .kv{opacity:1}
#due{opacity:0}
#chase{padding:26px 28px 28px;display:flex;flex-direction:column;gap:12px}
#days{padding:40px 44px}
#auto{padding:26px 30px 28px;display:flex;flex-direction:column;gap:6px}
.af{display:flex;align-items:center;gap:18px;padding:14px 0;opacity:0}
.af+.af{border-top:2px solid #E3EAF5}
.dy{font-size:28px;font-weight:800;color:var(--blue);width:110px;flex:none}
#paid{margin-top:10px}
""",
  cards="""
    <div class="card" id="inv">
      <div class="row" style="justify-content:space-between;padding-bottom:6px"><span class="ctitle">INV-0142</span><span class="pillr">Overdue</span></div>
      <div class="kv"><span>Client</span><span class="v">Daniel M.</span></div>
      <div class="kv"><span>Sent</span><span class="v">2 Nov</span></div>
      <div class="kv" id="due"><span>Due</span><span style="color:var(--red)">16 Nov</span></div>
    </div>
    <div class="card" id="chase">
      <div class="row" style="justify-content:space-between"><span class="ctitle" style="font-size:38px">Daniel M.</span><span class="sub">Email</span></div>
      <div class="wrapR" id="c1"><div class="ob">Reminder: INV-0142 is overdue.</div><div class="nt">Day 30</div></div>
      <div class="wrapL" id="c2"><div class="ib">Will sort it this week!</div><div class="nt">Day 31</div></div>
      <div class="wrapR" id="c3"><div class="ob">Any news on INV-0142?</div><div class="nt">Day 41</div></div>
    </div>
    <div class="card" id="days">
      <div class="big" id="n47">0</div>
      <div class="lt">days to payment</div>
      <div class="ls">Sent 2 Nov. Paid 19 Dec.</div>
    </div>
    <div class="card" id="auto">
      <div class="row" style="justify-content:space-between;padding-bottom:6px"><span class="ctitle">INV-0142</span><span class="pt">Automatic</span></div>
      <div class="af" id="s1"><span class="dy">Day 0</span><span class="strong">Sent with a pay link</span></div>
      <div class="af" id="s2"><span class="dy">Day 7</span><span class="strong">Friendly reminder sent</span></div>
      <div class="okrow" id="paid"><span class="tick">""" + TICK + """</span>Paid on day 9</div>
    </div>""",
  render_js="""
    cardIO('inv', t, 0, T1 - 0.2, 60);
    land('due', t, B(1) + 0.05, 16, 'flex');
    cardIO('chase', t, T1, T2 - 0.2, 60);
    land('c1', t, T1 + 0.12, 20, 'flex'); land('c2', t, B(8) + 0.05, 20, 'flex'); land('c3', t, B(10), 20, 'flex');
    cardIO('days', t, T2, T3 - 0.2, 60);
    const kc = p(t, T2 + 0.25, 0.6, 'out3');
    $('n47').textContent = Math.round(47 * kc);
    set('#n47', { s: t < T2 + 0.85 ? 1 : lerp(1.1, 1, spring(t - T2 - 0.85, 0.6, 22)) });
    cardIO('auto', t, T3, END_IN + 0.4, 80);
    land('s1', t, T3 + 0.15, 20, 'flex'); land('s2', t, B(19), 20, 'flex'); land('paid', t, B(21), 20, 'flex');
"""))

import shutil
SENDS = {"store": "Send this to a shop that still sells by DM.", "seo": "Send this to a business nobody can find on Google.", "webapp": "Send this to someone who answers “where’s my order?” all day.", "rnd": "Send this to a friend with a big app idea.", "ux": "Send this to someone whose app takes 7 taps to book.", "wrap": "Send this to someone who copy-pastes all day.", "order": "Send this to a shop owner who types every order twice.", "onboard": "Send this to a firm still emailing forms back and forth.", "sales": "Send this to someone running more than one branch.", "regulars": "Send this to a salon owner who misses her regulars.", "size": "Send this to a shop that’s lost a sale like this.", "invoice": "Send this to someone still chasing invoices."}
for cfg in R:
    cfg['send'] = SENDS.get(cfg['dir'])
    d = f"/home/claude/reels/{cfg['dir']}"
    os.makedirs(d + "/out", exist_ok=True)
    for f in ["engine.js", "reel.py"]:
        shutil.copy(f"/home/claude/reels/sales/{f}", d)
    if not os.path.exists(d + "/assets"):
        shutil.copytree("/home/claude/reels/sales/assets", d + "/assets")
    open(d + "/index.html", "w").write(page(cfg))
print("built", [c["dir"] for c in R])
