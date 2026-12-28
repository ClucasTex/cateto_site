# Site CATETO Topografia

Site estático para GitHub Pages.

```
index.html            site principal
assets/config.js      tour e panorâmica da secção CATETO360
tour/principal/        tour virtual Panotour (fundo da secção CATETO360)
```

## 1. Área de clientes

O botão "Área de clientes" abre a área que já existe em https://cateto360.com/login.php.

## 2. Comentários

O formulário "Deixe o seu comentário" envia o comentário diretamente para ct@cateto.pt. Para publicar um comentário novo, acrescente uma linha à lista `BASE` em `assets/comentarios.js` (nome, data AAAA-MM-DD, língua pt/en/fr, texto).

## Formulários (orçamento e comentários)

Os dois formulários enviam através do FormSubmit (formsubmit.co), sem conta, para o Gmail da CATETO. `EMAIL` em `assets/config.js` tem o código do FormSubmit em vez do endereço, para o endereço não ficar visível. O FormSubmit ativa-se por domínio: ao passar para www.cateto.pt, o primeiro envio volta a pedir ativação por email.

## Página legal

`privacidade.html` tem a política de privacidade. O rodapé tem o Livro de Reclamações e a informação sobre resolução alternativa de litígios.

## 3. Tour virtual no fundo da secção CATETO360

A secção CATETO360 mostra por trás do texto o tour `tour/principal/` (Estiramantens) a rodar sozinho, sem botões nem menus.

- `tour/principal/fundo.html` é a versão de fundo (feita para o site). O resto da pasta é o tour tal como sai do Panotour.
- Para trocar de tour: copie a pasta `indexdata` do novo tour para `tour/<nome>/`, copie também o `fundo.html` para lá e mude `TOUR` em `assets/config.js`. O fundo começa na primeira vista definida no Panotour.
- A velocidade de rotação muda-se em `VELOCIDADE`, no `fundo.html`.
- O tour serve só de fundo e não se pode abrir à parte. Para isso, copie para `tour/principal/` apenas a pasta `indexdata` do Panotour, **sem** o `index.html` dele.
- Se não houver tour, o site usa a panorâmica `assets/360.jpg`. No telemóvel e com ligações lentas usa sempre essa panorâmica, que é muito mais leve.

## 4. Publicar no GitHub Pages

1. Crie um repositório no GitHub (por exemplo `cateto-site`) e envie todos estes ficheiros.
2. **Settings > Pages**: Source **Deploy from a branch**, branch `main`, pasta `/ (root)`.
3. Domínio: em **Custom domain** escreva `www.cateto.pt` e ative **Enforce HTTPS**.
4. No fornecedor do domínio, configure o DNS:
   - `www` → registo **CNAME** para `<o-seu-utilizador>.github.io`
   - `cateto.pt` (raiz) → registos **A** para `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`

A mudança de DNS pode levar algumas horas a propagar.

## Versões em inglês e francês

A versão inglesa está em `en/` (`index.html`, `privacy.html`) e a francesa em `fr/` (`index.html`, `confidentialite.html`). O seletor PT/EN/FR no canto superior direito muda de língua, e as páginas têm `hreflang` para o Google, já com os endereços finais em www.cateto.pt. Qualquer alteração de texto na página portuguesa tem de ser feita também em `en/index.html` e `fr/index.html`. Os comentários e os formulários usam os mesmos ficheiros em `assets/`; os pedidos chegam com "[EN]" ou "[FR]" no assunto. As traduções dos comentários estão em `TRAD`, em `assets/comentarios.js`.

### Resposta automática aos pedidos de orçamento

É enviada pelo Gmail da CATETO, não pelo site. O mesmo programa pode receber os pedidos diretamente do site: publicado como aplicação Web, o seu endereço vai para `GOOGLE` em `assets/config.js` e o FormSubmit passa a reserva. O programa está em `_ferramentas/resposta-automatica.gs` e corre em script.google.com, na conta do Gmail que recebe os pedidos. Lê os emails do FormSubmit pelo assunto ("Pedido de orçamento", com `[EN]` ou `[FR]` para a língua) e pelo campo `Email`, por isso não mude esses nomes sem atualizar o programa.
