# Ferramentas de geração das versões

Correr a partir da raiz do repositório, por esta ordem, depois de alterar `index.html`:

1. `python3 _ferramentas/make_en.py` gera `en/index.html` a partir de `index.html` (traduções PT → EN).
2. `python3 _ferramentas/make_fr.py` gera `fr/index.html` a partir de `en/index.html` (traduções EN → FR).

O site definitivo é a versão sóbria (escolhida a 28/12/2026): `index.html` carrega `assets/sobrio.css` por cima do estilo base e tem o time lapse na abertura. A antiga pasta `sobria/` só redireciona para a raiz. A versão colorida está guardada no ramo `versao-1-colorida`.

Cada substituição é verificada: se um texto português mudar, o script pára e indica qual. Atualize então a tradução correspondente no script.

`python3 _ferramentas/make_antigos.py` gera as páginas que encaminham os endereços do site antigo (ex.: `/Serviços`, `/topview`) para o site novo. Não apagar essas pastas: o Google ainda conhece esses endereços.
