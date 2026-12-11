import re, os
def build(src, dst, up):
    s=open(src).read()
    depth_src = src.count('/')          # 0 for index.html, 1 for en/index.html
    pre = '../'                         # sobria/ adds one level
    # recursos partilhados
    s=s.replace('href="../assets/','href="'+pre+'../assets/').replace('src="../assets/','src="'+pre+'../assets/') if depth_src else s.replace('href="assets/','href="../assets/').replace('src="assets/','src="../assets/')
    if depth_src:
        s=s.replace('CATETO.TOUR=CATETO.TOUR&&"../"+CATETO.TOUR;CATETO.PANORAMA="../"+CATETO.PANORAMA;','CATETO.TOUR=CATETO.TOUR&&"../../"+CATETO.TOUR;CATETO.PANORAMA="../../"+CATETO.PANORAMA;')
    else:
        a='<script src="../assets/config.js"></script>'
        assert s.count(a)==1
        s=s.replace(a,a+'\n<script>CATETO.TOUR=CATETO.TOUR&&"../"+CATETO.TOUR;CATETO.PANORAMA="../"+CATETO.PANORAMA;</script>')
    # páginas legais ficam as mesmas
    lang_dir = os.path.dirname(src)
    for p in ['privacidade.html','privacy.html','confidentialite.html']:
        alvo = ('../../'+lang_dir+'/'+p) if depth_src else ('../'+p)
        s=s.replace('href="'+p+'"','href="'+alvo+'"')
    # estilo sóbrio e sem indexação (é uma proposta)
    css = ('../' if not depth_src else '../../')+'assets/sobrio.css'
    assert s.count('</style>')==1
    s=s.replace('</style>','</style>\n<link rel="stylesheet" href="'+css+'">\n<meta name="robots" content="noindex">',1)
    # time lapse em fundo na abertura (só na versão sóbria)
    a_=('../' if not depth_src else '../../')+'assets/'
    m=re.search(r'<section class="hero" id="inicio"[^>]*>', s); assert m
    vid=('\n  <video class="tl" autoplay muted loop playsinline preload="none" poster="'+a_+'timelapse.jpg" aria-hidden="true" data-src="'+a_+'timelapse.mp4"></video>'
         '\n  <script>(function(){var v=document.currentScript.previousElementSibling,c=navigator.connection||{};'
         'if(innerWidth<=880||c.saveData)return;'
         'v.muted=true;v.src=v.dataset.src;v.load();'
         'function go(){var p=v.play();if(p&&p.catch)p.catch(function(){})}'
         'v.addEventListener("canplay",go,{once:true});go();'
         'document.addEventListener("click",go,{once:true})})();</script>')
    s=s[:m.end()]+vid+s[m.end():]
    os.makedirs(os.path.dirname(dst) or '.', exist_ok=True)
    open(dst,'w').write(s)
build('index.html','sobria/index.html',1)
build('en/index.html','sobria/en/index.html',2)
build('fr/index.html','sobria/fr/index.html',2)
print('sobria ok')
