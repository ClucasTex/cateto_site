# Ferramentas de geração das versões

Correr a partir da raiz do repositório, por esta ordem, depois de alterar `index.html`:

1. `python3 _ferramentas/make_en.py` gera `en/index.html` a partir de `index.html` (traduções PT → EN).
2. `python3 _ferramentas/make_fr.py` gera `fr/index.html` a partir de `en/index.html` (traduções EN → FR).
3. `python3 _ferramentas/make_sobria.py` gera a proposta sóbria em `sobria/` (PT, EN, FR) com `assets/sobrio.css` por cima.

Cada substituição é verificada: se um texto português mudar, o script pára e indica qual. Atualize então a tradução correspondente no script.
