# Paulista Time

Site do Paulista Time, de Altinópolis-SP. HTML, CSS e JavaScript puros, sem etapa de build.

- `index.html`: todo o conteúdo
- `assets/css/style.css`: visual
- `assets/js/main.js`: galeria em tela cheia
- `assets/img/`: escudos, fotos e cartazes (WebP)

## Ver no computador

    python3 -m http.server 8000

Depois abra http://localhost:8000.

## Publicar no GitHub Pages

1. Crie um repositório vazio e público chamado `paulista-time` no GitHub.
2. Envie os arquivos:

       git remote add origin git@github.com:jesherdevsk8/paulista-time.git
       git push -u origin main

3. No GitHub: Settings > Pages > Deploy from a branch > `main` e `/ (root)`.
O site fica em https://jesherdevsk8.github.io/paulista-time/. Se usar outro usuário ou nome de repositório, ajuste a tag `og:image` no `index.html`, que define a prévia no WhatsApp.

## Ao mudar o visual ou o JavaScript

Aumente o número de versão (`?v=2` vira `?v=3`) nas linhas de `style.css` e `main.js` do `index.html`. Sem isso, quem já visitou o site pode continuar com o arquivo antigo guardado no navegador.
