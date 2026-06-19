# IntelliTax — Contabilidade Inteligente com IA

> **Avaliação Prática do 2º Bimestre**  
> Matéria: Desenvolvimento Front-End  
> Curso: Engenharia de Software — 3º Período  
>
> **Desenvolvido por:** Allan Camargo & Alyson Hian

---

## Sobre o Projeto

O **IntelliTax** é um site institucional de uma plataforma SaaS fictícia de gestão fiscal com Inteligência Artificial. O produto proposto conecta notas fiscais e ERPs para auditar, calcular e prever a situação tributária de empresas em tempo real.

O projeto foi desenvolvido inteiramente com **HTML, CSS e JavaScript puros** (sem frameworks), aplicando os conceitos de front-end abordados na disciplina.

---

## Páginas

| Arquivo | Descrição |
|---|---|
| `index.html` | Landing page principal — hero, problemas, arquitetura, como funciona e CTA |
| `funcionalidades.html` | Detalhamento dos módulos da plataforma e comparativo técnico entre planos |
| `planos.html` | Tabela de preços (Starter · Professional · Enterprise) e FAQ de segurança |
| `contato.html` | Formulário de contato com validação e informações da empresa |

---

## Funcionalidades Implementadas

- **Navegação responsiva** com menu hamburguer para dispositivos móveis
- **Header com scroll** — aplica classe `scrolled` ao rolar a página
- **Animações de entrada** via `IntersectionObserver` (classe `.reveal`)
- **FAQ accordion** (sanfona) com `maxHeight` animado via JavaScript
- **Formulário de contato** com validação client-side de campos obrigatórios e e-mail
- **Feedback visual** de sucesso no envio do formulário (sem back-end)
- **Layout bento grid** e cards responsivos em CSS puro
- **SVG inline** para todos os ícones e logo (sem dependências externas de ícones)

---

## Tecnologias

| Tecnologia | Uso |
|---|---|
| HTML5 | Estrutura semântica (`<article>`, `<section>`, `<nav>`, `<main>`, etc.) |
| CSS3 | Layout (Grid, Flexbox), variáveis CSS, animações e responsividade |
| JavaScript (ES6) | Interatividade: menu mobile, scroll, FAQ, formulário, IntersectionObserver |
| Google Fonts | Tipografia Inter |

---

## Estrutura de Arquivos

```
html/
├── index.html            # Página inicial
├── funcionalidades.html  # Funcionalidades da plataforma
├── planos.html           # Planos e preços
├── contato.html          # Formulário de contato
├── style.css             # Estilos globais
└── script.js             # Lógica de interatividade
```

---

## Como Executar

Por se tratar de um projeto estático (sem dependências ou build), basta abrir qualquer arquivo `.html` diretamente no navegador:

```bash
# Opção 1 — abrir diretamente
Abra o arquivo index.html no seu navegador

# Opção 2 — via Live Server (VS Code)
Clique com o botão direito em index.html → "Open with Live Server"

# Opção 3 — via terminal (Python)
python3 -m http.server 8080
# Acesse http://localhost:8080
```

---

## Conceitos de Front-End Aplicados

- Semântica HTML5 e acessibilidade (`aria-label`, `aria-expanded`, `novalidate`)
- CSS Custom Properties (variáveis) para sistema de cores e tokens de design
- Layout responsivo com CSS Grid e Flexbox sem media query excessivas
- Animações performáticas com `transform` e `opacity` (evitando reflow)
- Manipulação de DOM com JavaScript vanilla
- Padrão de observação passiva (`{ passive: true }`) em event listeners de scroll
- Progressively Enhanced — o site funciona mesmo sem JavaScript

---

## Autores

| Nome | GitHub |
|---|---|
| Allan Camargo | — |
| Alyson Hian | [@AlysonVitalino](https://github.com/AlysonVitalino) |

---

*Projeto acadêmico — Engenharia de Software, 2026.*
