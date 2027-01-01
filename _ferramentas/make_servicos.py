"""Gera as páginas de serviço (uma pasta por página). Correr a partir da raiz do repositório.
Os textos estão em _ferramentas/servicos_textos.py."""
import json, os, re, sys
sys.path.insert(0,'_ferramentas')
from servicos_textos import PAGINAS
B='https://www.cateto.pt'
def pagina(p):
    url=f"{B}/{p['pasta']}/"
    ld={"@context":"https://schema.org","@graph":[
     {"@type":"Service","name":p['h1'],"description":p['desc'],"url":url,"serviceType":p['nome'],
      "areaServed":{"@type":"AdministrativeArea","name":"Algarve"},
      "provider":{"@type":"ProfessionalService","name":"CATETO Topografia","url":B+"/","telephone":"+351962604606","image":B+"/assets/og-cateto.jpg",
        "address":{"@type":"PostalAddress","addressLocality":"Tavira","addressRegion":"Faro","addressCountry":"PT"}}},
     {"@type":"BreadcrumbList","itemListElement":[
      {"@type":"ListItem","position":1,"name":"Início","item":B+"/"},
      {"@type":"ListItem","position":2,"name":p['nome'],"item":url}]}]}
    sec=''
    for t,c in p['seccoes']:
        corpo='<ul>'+''.join(f'<li>{x}</li>' for x in c)+'</ul>' if isinstance(c,list) else ''.join(f'<p>{x}</p>' for x in c.split('\n'))
        sec+=f'  <section><h2>{t}</h2>{corpo}</section>\n'
    faq=''.join(f'<h3>{q}</h3><p>{a}</p>' for q,a in p['perguntas'])
    cit=f"  <figure><blockquote>{p['citacao'][0]}</blockquote><figcaption>{p['citacao'][1]}</figcaption></figure>\n" if p.get('citacao') else ''
    outras=''.join(f'<li><a href="../{o["pasta"]}/">{o["h1"]}</a></li>' for o in PAGINAS if o is not p)
    html=f'''<!DOCTYPE html>
<html lang="pt-PT">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{p['titulo']}</title>
<meta name="description" content="{p['desc']}">
<link rel="canonical" href="{url}">
<link rel="icon" href="../assets/favicon.ico" sizes="any">
<link rel="icon" href="../assets/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="../assets/apple-touch-icon.png">
<meta property="og:type" content="website">
<meta property="og:url" content="{url}">
<meta property="og:title" content="{p['titulo']}">
<meta property="og:description" content="{p['desc']}">
<meta property="og:locale" content="pt_PT">
<meta property="og:image" content="{B}/assets/og-cateto.jpg">
<meta name="twitter:card" content="summary_large_image">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,300..900&display=swap" rel="stylesheet">
<link rel="stylesheet" href="../assets/servicos.css">
<script type="application/ld+json">
{json.dumps(ld,ensure_ascii=False,indent=1)}
</script>
</head>
<body>
<header><div class="wrap">
  <a href="../" aria-label="CATETO Topografia, início"><img src="../assets/logo-cateto-palavra.png" alt="cateto" height="34"></a>
  <nav><a href="../#servicos">Serviços</a><a href="../#comentarios">Comentários</a><a class="btn" href="../#contactos">Pedir orçamento</a></nav>
</div></header>
<div class="abertura"><div class="wrap">
  <h1>{p['h1']}</h1>
  <p>{p['lead']}</p>
  <a class="btn claro" href="../#contactos">Pedir orçamento</a> <a class="tel" href="tel:+351962604606">962 604 606</a>
</div></div>
<main class="wrap">
{sec}{cit}  <section><h2>Perguntas frequentes</h2>{faq}</section>
  <section class="outras"><h2>Outros serviços</h2><ul>{outras}</ul></section>
</main>
<div class="fim"><div class="wrap"><h2>Fale connosco</h2><p>Diga-nos onde é o terreno e o que precisa. Respondemos com um orçamento.</p>
  <a class="btn claro" href="../#contactos">Pedir orçamento</a> <a class="tel" href="mailto:ct@cateto.pt">ct@cateto.pt</a></div></div>
<footer><div class="wrap"><span>CATETO, Carlos Teixeira Topografia. NIF 508 009 189. Tavira, Portugal.</span>
  <span><a href="../privacidade.html">Política de privacidade</a> <a href="https://www.livroreclamacoes.pt/" target="_blank" rel="noopener">Livro de Reclamações</a> <a href="https://www.consumoalgarve.pt/" target="_blank" rel="noopener">Resolução de litígios</a></span></div></footer>
</body>
</html>
'''
    assert '\u2014' not in html
    os.makedirs(p['pasta'],exist_ok=True); open(p['pasta']+'/index.html','w',encoding='utf-8').write(html)
for p in PAGINAS: pagina(p); print(p['pasta'],len(p['titulo']),len(p['desc']))
