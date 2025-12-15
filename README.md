# Centro Escolar DONSI — Site

Este repositório contém o site estático da Escola DONSI.

Estrutura principal:
- `index.html` — página principal
- `inscricao.html` — formulário de inscrição (envio via Formspree)
- `agradecimento.html` — página de agradecimento
- `assets/` — imagens, CSS e JS

Preparação para publicar no GitHub Pages
1. Confirmar que todos os ficheiros estão na raiz do repositório (como `index.html`).
2. Adicionar a imagem da turma em `assets/img/foto_turma.jpg` (se ainda não estiver):
   - Guarda o ficheiro em `assets/img/foto_turma.jpg` antes do commit.
3. Commit e push para `main` (ou branch que escolheres).
4. No GitHub: Settings → Pages → Source → escolher `main` (root). O site ficará disponível em `https://USERNAME.github.io/REPO/`.

Notas importantes
- O formulário em `inscricao.html` usa Formspree (`https://formspree.io/f/mdkqvevv`). Testa o envio após publicar (se testares localmente, serve via `http://localhost:8000`).
- Se quiseres que a página de agradecimento use um URL absoluto, atualiza o campo `_next` em `inscricao.html`.

Como publicar localmente para testar:
```powershell
# Na pasta do projeto
py -m http.server 8000
# Abrir no browser: http://localhost:8000/inscricao.html
```

Se quiseres, eu crio um commit inicial com estes ficheiros (não faço push para o teu GitHub).