# Propostas para a secção Empresa (A, B, C), sobre a versão sóbria: /empresa-a/, /empresa-b/, /empresa-c/ (noindex)
import re, os, math
def gear():
    t=''.join('<rect x="21.5" y="4" width="5" height="8" rx="1" transform="rotate(%d 24 24)"/>'%(i*45) for i in range(8))
    return '<svg viewBox="0 0 48 48" aria-hidden="true" class="ico"><g fill="currentColor">'+t+'</g><circle cx="24" cy="24" r="12" fill="none" stroke="currentColor" stroke-width="2.4"/><circle cx="24" cy="24" r="4.5" fill="none" stroke="currentColor" stroke-width="2.4"/></svg>'
MEDAL='<svg viewBox="0 0 48 48" aria-hidden="true" class="ico" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"><circle cx="24" cy="19" r="12"/><circle cx="24" cy="19" r="6.5"/><path d="M16.5 28.5 12 42l6-2.5 3.5 5 3-13"/><path d="M31.5 28.5 36 42l-6-2.5-3.5 5-3-13"/></svg>'
RULER='<svg viewBox="0 0 48 48" aria-hidden="true" class="ico" fill="none" stroke="currentColor" stroke-width="2.4"><rect x="4" y="17" width="40" height="14" rx="2"/><path d="M10 17v6M16 17v4M22 17v6M28 17v4M34 17v6M40 17v4" stroke-width="2"/></svg>'
V=[('Experiência',gear(),'Mais de 35 anos no terreno, em obras públicas e privadas de todas as dimensões. Pomos essa experiência ao serviço de cada projeto.','35+'),
   ('Rapidez e qualidade',MEDAL,'Respondemos depressa e cumprimos os prazos, sem abdicar da qualidade daquilo que entregamos.','2007'),
   ('Rigor',RULER,'Seja grande ou pequeno o trabalho, o rigor faz parte do nosso ADN, do campo à entrega.','1:1')]
LEAD='Fundada em 2007 em Tavira, a CATETO presta serviços de topografia a particulares, gabinetes de projeto, empresas de construção e entidades públicas. O sócio-gerente trabalha em topografia desde 1990.'
QUOTE='A sua satisfação é a nossa preocupação.'
A=('''<section class="about emp-a" id="empresa"><div class="wrap">
  <div class="ea-head"><h2>A empresa</h2><p class="lead">'''+LEAD+'''</p></div>
  <div class="ea-grid">'''+''.join('<div class="ea-it"><span class="ea-c">'+i+'</span><h3>'+t+'</h3><p>'+d+'</p></div>' for t,i,d,_ in V)+'''</div>
  <p class="ea-q">«'''+QUOTE+'''»</p>
</div></section>''','''
.emp-a{background:#fff;text-align:center}
.ea-head{max-width:760px;margin:0 auto}.ea-head .lead{margin-top:16px}
.ea-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:40px;margin-top:56px}
.ea-c{display:inline-flex;width:104px;height:104px;border-radius:50%;border:2px solid #1E1F1C;align-items:center;justify-content:center;color:#5F6B4A;margin-bottom:20px}
.ea-c .ico{width:46px;height:46px}
.ea-it h3{font-size:21px;margin-bottom:10px}.ea-it p{color:var(--muted);margin:0 auto;max-width:30ch}
.ea-q{margin:56px auto 0;font-size:clamp(20px,2vw,24px);font-weight:500;color:var(--ink);max-width:none}
@media (max-width:760px){.ea-grid{grid-template-columns:1fr;gap:36px}}''')
B=('''<section class="about emp-b" id="empresa"><div class="wrap">
  <div class="eb">
    <div class="eb-l"><h2>A empresa</h2><p class="lead">'''+LEAD+'''</p>
      <div class="eb-n"><b>+35</b><span>anos de experiência<br>em topografia</span></div>
      <p class="eb-q">'''+QUOTE+'''</p></div>
    <ul class="eb-r">'''+''.join('<li><span class="eb-c">'+i+'</span><div><h3>'+t+'</h3><p>'+d+'</p></div></li>' for t,i,d,_ in V)+'''</ul>
  </div>
</div></section>''','''
.emp-b{background:#24261F;color:#fff}
.emp-b h2,.emp-b h3{color:#fff}.emp-b .lead{color:#C9CBC1;margin-top:16px}
.eb{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,6fr);gap:64px;align-items:start}
.eb-n{display:flex;align-items:center;gap:18px;margin-top:36px;padding-top:28px;border-top:1px solid rgba(255,255,255,.16)}
.eb-n b{font-size:clamp(56px,6vw,80px);font-weight:600;line-height:1;color:#B9BFA6}
.eb-n span{color:#C9CBC1;font-size:16px;line-height:1.4}
.eb-q{margin-top:28px;color:#fff;font-size:19px;font-weight:500}
.eb-r{list-style:none;margin:0;padding:0}
.eb-r li{display:grid;grid-template-columns:64px 1fr;gap:22px;padding:26px 0;border-top:1px solid rgba(255,255,255,.16)}
.eb-r li:last-child{border-bottom:1px solid rgba(255,255,255,.16)}
.eb-c{width:64px;height:64px;border:1px solid rgba(255,255,255,.4);border-radius:2px;display:flex;align-items:center;justify-content:center;color:#B9BFA6}
.eb-c .ico{width:34px;height:34px}
.eb-r h3{font-size:20px;margin-bottom:6px}.eb-r p{color:#C9CBC1;margin:0}
@media (max-width:880px){.eb{grid-template-columns:1fr;gap:40px}}''')
C=('''<section class="about emp-c" id="empresa"><div class="wrap">
  <div class="ec-head"><div><h2>A empresa</h2><p class="lead">'''+LEAD+'''</p></div>
    <blockquote>'''+QUOTE+'''<cite>CATETO Topografia</cite></blockquote></div>
  <div class="ec-grid">'''+''.join('<article class="ec-card"><div class="ec-top"><span class="ec-c">'+i+'</span><span class="ec-k">0'+str(k+1)+'</span></div><h3>'+t+'</h3><p>'+d+'</p></article>' for k,(t,i,d,_) in enumerate(V))+'''</div>
</div></section>''','''
.emp-c{background:var(--mist)}
.ec-head{display:grid;grid-template-columns:minmax(0,6fr) minmax(0,5fr);gap:56px;align-items:end}
.ec-head .lead{margin-top:16px}.emp-c blockquote{margin:0}
.ec-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:20px;margin-top:48px}
.ec-card{background:#fff;border:1px solid var(--line);border-radius:2px;padding:30px 28px 32px;border-top:3px solid #4F5A3D}
.ec-top{display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:24px}
.ec-c{color:#4F5A3D}.ec-c .ico{width:48px;height:48px}
.ec-k{font-size:14px;font-weight:600;color:#9A9C92;letter-spacing:.08em}
.ec-card h3{font-size:20px;margin-bottom:8px}.ec-card p{color:var(--muted);margin:0}
@media (max-width:880px){.ec-head,.ec-grid{grid-template-columns:1fr}.ec-head{gap:28px}}''')
src=open('sobria/index.html').read()
m=re.search(r'<section class="about" id="empresa">[\s\S]*?</section>',src); assert m
for k,(html,css) in zip('abc',[A,B,C]):
    s=src[:m.start()]+html+src[m.end():]
    s=s.replace('</style>',css+'\n</style>',1)
    s=s.replace('href="../','href="../').replace('<title>','<title>[Proposta Empresa '+k.upper()+'] ',1)
    os.makedirs('empresa-'+k,exist_ok=True); open('empresa-'+k+'/index.html','w').write(s)
print('empresa ok')
