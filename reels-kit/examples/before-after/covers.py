import re,sys,os,subprocess
sys.argv=['x']; from ba_build import R,COVER
FOOT={'docs':'Every file in.<br>No chasing.','report':'You agree the<br>result. We run it.','update':'Fewer calls.<br>Happier clients.','quiet':'Full chairs.<br>Even Tuesdays.','salcatel':'Quotes in<br>seconds.'}
for n,c in R.items():
    s=COVER.replace('Watch the fix in 15 seconds','Built for Salcatel Printers' if n=='salcatel' else 'Example figures. See the fix in 15 seconds')
    s=re.sub(r'<title>.*?</title>',f'<title>Calcera reel cover, before and after: {n}</title>',s,1,re.S)
    s=re.sub(r'(rgba\(255,255,255,0\.88\)">)Automation(</span>)',lambda m:m[1]+c['label']+m[2],s,1)
    hook=c['hook'].replace('<span class="hl">','<span style="color: #FFB648">')
    s=re.sub(r'(color: #ffffff">)Invoice sent\..*?(</h1>)',lambda m:m[1]+hook+m[2],s,1,re.S)
    a=s.index('<div style="margin-top: 48px">'); b=s.index('<div style="margin-top: auto;')
    def tile(k,num,d,bg,col,nc,extra=''):
        return f'''<div style="background: {bg}; border-radius: 36px; padding: 32px 40px; color: {col}; display: flex; flex-direction: column; gap: 4px;{extra}">
      <span style="font-size: 28px; font-weight: 800">{k}</span>
      <span style="font-family: 'Bricolage Grotesque', sans-serif; font-weight: 800; font-size: 84px; line-height: 1; letter-spacing: -0.03em; color: {nc}">{num}</span>
      <span style="font-size: 32px; font-weight: 700">{d}</span>
    </div>'''
    card='<div style="margin-top: 48px; display: flex; flex-direction: column; gap: 22px">\n    '+tile('Before',*c['b'],'rgba(255,255,255,0.14)','#ffffff','#ffffff')+'\n    '+tile('After',*c['a'],'#ffffff','#0B2F68','#1E7A4C',' box-shadow: 0 24px 60px rgba(5,20,60,0.25)')+'\n  </div>\n\n  '
    s=s[:a]+card+s[b:]
    assert 'Get paid<br>on time.' in s; s=s.replace('Get paid<br>on time.',FOOT[n])
    open(f'{n}/cover.html','w').write(s)
