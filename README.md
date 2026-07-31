# Garage X Classics 🏁

Landing page / vitrine e-commerce de curadoria automotiva premium, com peças e acessórios para carros clássicos, retrô e esportivos.

---

## 📁 Estrutura de Arquivos

```
Garage-X-Classics/
│
├── index.html      ← Página única (todas as seções do site)
├── style.css       ← Estilos do projeto
├── main.js         ← Toda a interatividade (13 módulos, ver abaixo)
├── img/            ← Imagens de produtos, banners e conteúdo editorial
└── Relatorio_Transformacao_GarageX.pdf   ← Relatório do projeto
```

---

## 🚀 Como rodar

Projeto 100% estático (HTML + CSS + JS), sem build nem backend.

Basta abrir `index.html` diretamente no navegador, ou servir a pasta com qualquer servidor estático:

```bash
npx serve .
# ou
python -m http.server 8000
```

---

## 🧩 Seções do site

| Seção | Descrição |
|---|---|
| Topbar + Navbar | Frete grátis, contato e menu principal |
| Hero | Banner principal com seletor de linha |
| Linhas (Retrô / Premium / Esportiva) | Abas de navegação por estilo |
| Categorias | Grade de categorias de produtos |
| Produtos em destaque | Cards com preço, quick view e wishlist |
| Por Carro | Busca de compatibilidade por marca/modelo/ano |
| Carrossel editorial | Conteúdo institucional com slides |
| Galeria | Lightbox de fotos em tamanho maior |
| Meu Projeto | Seção dedicada a projetos de restauração |
| Prova social | Depoimentos/reviews e selo de confiança |
| FAQ Técnico | Accordion de perguntas frequentes |
| Carrinho | Offcanvas com itens, subtotal e badge |
| Footer | Contato e informações finais |

---

## ⚙️ Funcionalidades (main.js)

| # | Módulo | O que faz |
|---|---|---|
| 01 | Navbar | Sombra dinâmica ao rolar a página |
| 02 | Hero Selector | Botões de linha no banner principal |
| 03 | Linha Tabs | Abas Retrô / Premium / Esportiva |
| 04 | FAQ | Accordion acessível (`aria-expanded`) |
| 05 | Wishlist | Favoritos com `Set` de IDs, sem duplicidade |
| 06 | Toast | Notificações flutuantes |
| 07 | Quick View | Modal de visualização rápida do produto |
| 08 | Carrossel editorial | Slides com pausa automática no hover |
| 09 | Carrinho | Offcanvas com itens, subtotal e badge |
| 10 | Busca por carro | Filtro real dos cards por marca/modelo/ano |
| 11 | Chips de compatibilidade | Preenchem selects e rolam até a seção |
| 12 | Galeria Lightbox | Modal de foto ampliada |
| 13 | Persistência | Wishlist e carrinho salvos em `localStorage` |

---

## 🔧 Dependências externas (CDN)

| Lib | Uso |
|---|---|
| Bootstrap 5.3.1 (CSS) | Grid, componentes e utilitários |
| Bootstrap Icons 1.10.5 | Ícones |
| Google Fonts — Bebas Neue, Inter, Montserrat | Tipografia |

---

## 📌 Observações

- Não há backend: carrinho, wishlist e estado de UI ficam salvos apenas no `localStorage` do navegador.
- Todas as imagens de produtos e banners estão em `img/`.
- Botão flutuante de WhatsApp disponível para contato direto.
