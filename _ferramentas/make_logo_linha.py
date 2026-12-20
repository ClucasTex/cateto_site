import re,os
def brand(pre,dark_bg,h):
    nome='logo-cateto-nome-claro.png' if dark_bg else 'logo-cateto-nome-escuro.png'
    line='rgba(255,255,255,.35)' if dark_bg else '#BDBDB6'
    return ('<span style="display:flex;align-items:center;gap:14px">'
     '<img src="%sassets/logo-cateto-palavra.png" alt="cateto" style="display:block;height:%dpx;width:auto">'
     '<span class="ll-sep" style="display:block;width:1px;height:%dpx;background:%s"></span>'
     '<img class="ll-nome" src="%sassets/%s" alt="Carlos Teixeira Topografia" style="display:block;height:%dpx;width:auto">'
     '</span>')%(pre,h,int(h*0.85),line,pre,nome,int(h*0.42))
def apply(s,pre):
    s,n1=re.subn(r'(<a class="brand"[^>]*>)<img [^>]*logo-cateto\.png[^>]*>(</a>)',lambda m:m.group(1)+brand(pre,False,34)+m.group(2),s,count=1)
    s,n2=re.subn(r'<span class="brand"><img [^>]*logo-cateto-escuro\.png[^>]*></span>','<span class="brand">'+brand(pre,True,30)+'</span>',s,count=1)
    assert n1==1 and n2==1,(n1,n2)
    s=s.replace('</style>','@media (max-width:600px){.top .ll-sep,.top .ll-nome{display:none!important}}\n</style>',1)
    return s.replace('<title>','<title>[Proposta logótipo em linha] ',1)
os.makedirs('logo-linha',exist_ok=True); os.makedirs('logo-linha-colorida',exist_ok=True)
open('logo-linha/index.html','w').write(apply(open('sobria/index.html').read(),'../'))
s=open('index.html').read()
s=s.replace('href="assets/','href="../assets/').replace('src="assets/','src="../assets/').replace('url(assets/','url(../assets/')
a='<script src="../assets/config.js"></script>'; assert s.count(a)==1
s=s.replace(a,a+'\n<script>CATETO.TOUR=CATETO.TOUR&&"../"+CATETO.TOUR;CATETO.PANORAMA="../"+CATETO.PANORAMA;</script>')
s=s.replace('href="privacidade.html"','href="../privacidade.html"').replace('</style>','</style>\n<meta name="robots" content="noindex">',1)
s=apply(s,'../').replace('</style>','.top .ll-sep,.top .ll-nome{display:none!important}\n</style>',1)
open('logo-linha-colorida/index.html','w').write(s)
print('ok')
