# Proposta: logótipo original da CATETO no cabeçalho e no rodapé (páginas em /logo-sobria/ e /logo-colorida/, noindex)
import re, os
def logo(s, pre):
    img = lambda h: '<img src="%sassets/logo-cateto.png" alt="CATETO, Carlos Teixeira Topografia" height="%d" style="display:block;height:%dpx;width:auto">' % (pre, h, h)
    n = 0
    s, k = re.subn(r'(<a class="brand"[^>]*>)\s*<svg[\s\S]*?</svg>\s*<b>CATETO</b><span>Topografia</span>\s*(</a>)', lambda m: m.group(1)+img(46)+m.group(2), s, count=1); n += k
    s, k = re.subn(r'<span class="brand"><svg[\s\S]*?</svg><b>CATETO</b><span>Topografia</span></span>', '<span class="brand" style="background:#fff;padding:8px 12px;border-radius:4px">'+img(38)+'</span>', s, count=1); n += k
    assert n == 2, n
    return s
os.makedirs('logo-sobria', exist_ok=True); os.makedirs('logo-colorida', exist_ok=True)
s = open('sobria/index.html').read()
open('logo-sobria/index.html','w').write(logo(s, '../'))
# colorida a um nível de profundidade (mesmos ajustes de caminhos que a sóbria, sem o sobrio.css nem o vídeo)
s = open('index.html').read()
s = s.replace('href="assets/','href="../assets/').replace('src="assets/','src="../assets/').replace('url(assets/','url(../assets/')
a = '<script src="../assets/config.js"></script>'; assert s.count(a) == 1
s = s.replace(a, a+'\n<script>CATETO.TOUR=CATETO.TOUR&&"../"+CATETO.TOUR;CATETO.PANORAMA="../"+CATETO.PANORAMA;</script>')
s = s.replace('href="privacidade.html"', 'href="../privacidade.html"')
s = s.replace('</style>', '</style>\n<meta name="robots" content="noindex">', 1)
open('logo-colorida/index.html','w').write(logo(s, '../'))
print('logo ok')
