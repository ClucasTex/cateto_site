"""Gera as páginas que encaminham os endereços do site antigo (Duda) para o sítio certo no site novo.
Correr a partir da raiz do repositório. Para acrescentar um endereço, junte uma linha a ANTIGOS."""
import os
BASE='https://www.cateto.pt'
ANTIGOS={
 'home':'/',
 'Serviços':'/#servicos',
 'topview':'/#topview',
 'cateto360':'/#cateto360',
 'comentários':'/#comentarios',
 'loja':'/#topview',
 'loja/Aluguer-de-licença-GPS-ET-por-um-ano-p101812722':'/#topview',
 'loja/Aluguer-de-licença-completa-GPS-ET-por-30-dias-p101812708':'/#topview',
 'loja/Licenca-permanente-para-Estacao-Total-p101812612':'/#topview',
 'en/home':'/en/',
 'en/Serviços':'/en/#servicos',
 'en/topview':'/en/#topview',
 'en/cateto360':'/en/#cateto360',
 'en/comentários':'/en/#comentarios',
 'en/privacidade':'/en/privacy.html',
 'en/loja':'/en/#topview',
 'en/loja/Licenca-permanente-para-Estacao-Total-p101812612':'/en/#topview',
}
for antigo,novo in ANTIGOS.items():
    lang='en' if antigo.startswith('en/') else 'pt-PT'
    txt='This page has moved' if lang=='en' else 'Esta página mudou de endereço'
    os.makedirs(antigo,exist_ok=True)
    with open(antigo+'/index.html','w',encoding='utf-8') as f:
        f.write(f'''<!DOCTYPE html>
<html lang="{lang}"><head><meta charset="utf-8">
<meta http-equiv="refresh" content="0; url={novo}">
<link rel="canonical" href="{BASE}{novo.split('#')[0]}">
<title>CATETO Topografia</title></head>
<body><p>{txt}: <a href="{novo}">www.cateto.pt</a></p></body></html>
''')
print(len(ANTIGOS),'encaminhamentos')
