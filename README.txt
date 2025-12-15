ESTRUTURA DO PROJETO - Centro Escolar DONSI
==========================================

📁 Projeto organizado conforme padrões profissionais.

ESTRUTURA DE PASTAS:
====================

meu-site/
│
├── index.html                    ← Página inicial
├── cursos.html                   ← Página de cursos
├── inscricao.html                ← Página de inscrição
├── sobre.html                    ← Página "Sobre nós" (com galeria de atividades)
├── contactos.html                ← Página de contatos
│
├── assets/                        ← Todos os recursos (não-HTML)
│   ├── css/
│   │   └── style.css             ← Estilos globais consolidados
│   │
│   ├── js/
│   │   ├── main.js               ← Scripts globais (navegação, validações)
│   │   ├── galeria.js            ← Funcionalidades da galeria (upload, processamento)
│   │   └── preview.js            ← Funcionalidades de pré-visualização
│   │
│   ├── img/
│   │   ├── logo/                 ← Logos da escola
│   │   ├── atividades/           ← Imagens de atividades (carregadas pelo usuário)
│   │   └── cursos/               ← Imagens de cursos (fotos ilustrativas)
│   │
│   └── fonts/                    ← Fontes personalizadas (opcional)
│
└── README.txt                    ← Este arquivo

FUNCIONALIDADES POR ARQUIVO:
=============================

1. SOBRE.HTML - Galeria de Atividades com Publicação
   ─────────────────────────────────────────────────
   ✓ Upload de imagens (JPG/WEBP)
   ✓ Campo de descrição para cada imagem
   ✓ Imagens permanecem até remover manualmente
   ✓ Botão "Visualizar publicação" para pré-visualizar
   ✓ Validação: máximo 800×600 px, até 200 KB
   ✓ Preserva qualidade usando compressão inteligente

2. SCRIPTS ORGANIZADOS:
   ────────────────────
   
   assets/js/galeria.js:
   - Upload de imagens com validação
   - Processamento de imagens (redimensionamento, compressão)
   - Adição dinâmica de imagens à galeria
   - Descrição e remoção de imagens
   
   assets/js/preview.js:
   - Modal de pré-visualização
   - Navegação entre imagens (botões ou setas do teclado)
   - Atualização do estado do botão "Visualizar publicação"
   - Atalhos: ESC (fechar), ← → (navegar)
   
   assets/js/main.js:
   - Funções globais de navegação
   - Validação de formulários
   - Utilitários comuns

3. CSS CENTRALIZADO:
   ─────────────────
   assets/css/style.css contém:
   - Estilos globais (header, footer, navegação)
   - Estilos da galeria
   - Responsividade
   - Animações e transições

COMO USAR:
==========

1. Abrir no navegador:
   Duplo-clique em "index.html" ou qualquer página

2. Galeria de Atividades (sobre.html):
   - Clique em "Carregar imagens"
   - Selecione uma ou mais imagens (JPG ou WEBP)
   - Adicione descrição abaixo de cada imagem
   - Clique "Remover" para deletar uma imagem
   - Clique "Visualizar publicação" para preview

3. Navegar na pré-visualização:
   - Use os botões "Anterior/Próxima"
   - Ou use as setas do teclado (← →)
   - Pressione ESC ou clique fora para fechar

BOAS PRÁTICAS:
==============

✓ Todo CSS está em assets/css/style.css
✓ Todo JS está em assets/js/ (organizado por funcionalidade)
✓ HTML apenas com conteúdo (sem estilos ou scripts embutidos)
✓ Imagens armazenadas em assets/img/ (subpastas por categoria)
✓ Estrutura profissional e escalável

TAMANHO DE IMAGENS RECOMENDADO:
===============================

Para melhor desempenho:
- Tamanho ideal: 800 × 600 px
- Formatos aceitos: JPG ou WEBP
- Tamanho máximo: 200 KB
- Proporção: 4:3

REQUISITOS:
===========

- Navegador moderno com suporte a:
  - FileReader API
  - Canvas API
  - CSS Grid
  - ES6 JavaScript

COMPATIBILIDADE:
================

✓ Chrome/Edge (v90+)
✓ Firefox (v88+)
✓ Safari (v14+)
✓ Mobile browsers (iOS Safari, Chrome Mobile)

PRÓXIMAS MELHORIAS (Opcional):
=============================

- Backend para guardar imagens permanentemente (PHP, Node.js)
- Autenticação de utilizadores
- Download de galeria em ZIP
- Filtros e organização de imagens
- Integração com redes sociais
- Estatísticas de visualizações

---
Versão: 1.0
Data: Novembro 2025
Autor: Centro Escolar DONSI – Antula Kuyo
