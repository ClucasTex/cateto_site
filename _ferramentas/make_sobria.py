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
    os.makedirs(os.path.dirname(dst) or '.', exist_ok=True)
    open(dst,'w').write(s)
build('index.html','sobria/index.html',1)
build('en/index.html','sobria/en/index.html',2)
build('fr/index.html','sobria/fr/index.html',2)
print('sobria ok')
