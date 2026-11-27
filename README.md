# projeto-final-DesenvolvimentoDeInterfaces
Ecoa: plataforma web para descobrir, avaliar e registrar música, com carrossel, abas de pesquisa, modo claro/escuro e foco em acessibilidade (WCAG 2.2). Projeto Final da matéria de Desenvolvimento de Interfaces.

# Ecoa ♪

Plataforma web para descobrir, avaliar e registrar música, inspirada em serviços como Last.fm e RateYourMusic. Projeto Final da disciplina de **Desenvolvimento de Interfaces** (2/2026), com foco em paletas de cores, acessibilidade (WCAG 2.2) e usabilidade.

> Todos os artistas e álbuns exibidos são fictícios. O login é apenas uma demonstração: nenhum dado é enviado ou armazenado em servidor.

## Recursos

- **Carrossel** de lançamentos em destaque, com controle manual (sem rotação automática)
- **Abas de pesquisa** (Artistas, Álbuns, Gêneros) com filtro em tempo real
- **Cartões** de artistas, álbuns e gêneros, e **cartões explicativos** ("Como funciona")
- **Formulário de contato** e **página de login**, ambos com validação
- **Aba de acessibilidade:** modo claro/escuro, ajuste do tamanho da fonte e redução de animações (preferências salvas no navegador)
- **Rodapé** com navegação e compromisso de acessibilidade

## Identidade visual: "Vinil & Neon"

| Função | Tema escuro | Tema claro |
|---|---|---|
| Fundo | `#0F0D1A` | `#FAF7F2` |
| Superfície (cartões) | `#1B1830` | `#FFFFFF` |
| Texto principal | `#F3F0FF` | `#1F1A2E` |
| Texto secundário | `#B4AECB` | `#5A5470` |
| Primária (roxo) | `#A78BFA` | `#5B21B6` |
| Destaque (rosa) | `#F472B6` | `#BE185D` |
| Apoio (turquesa) | `#2DD4BF` | `#0F766E` |
| Borda de componentes | `#8A83A6` | `#7A7390` |

## Acessibilidade (WCAG 2.2)

- Todas as combinações de texto atingem pelo menos o nível **AA** (4,5:1), e várias chegam ao **AAA** (7:1).
- Bordas de campos e anel de foco respeitam o contraste mínimo de 3:1 para componentes de interface.
- Link "Pular para o conteúdo", foco visível, rótulos em todos os campos, mensagens de erro associadas aos campos e regiões `aria-live` para resultados e avisos.
- A informação nunca depende apenas da cor: avaliações usam estrelas e número, links são sublinhados.

## Tecnologias

HTML5, CSS3 (variáveis CSS, Grid e Flexbox) e JavaScript puro (sem frameworks e sem dependências).

## Como executar

1. Clone o repositório:
   ```bash
   git clone https://github.com/tawannnnc/projeto-final-DesenvolvimentoDeInterfaces.git
   ```
2. Mantenha `index.html`, `style.css` e `script.js` na mesma pasta e abra o `index.html` em qualquer navegador moderno. Não é necessário servidor nem instalação.

## Estrutura

```
.
├── index.html   # estrutura (HTML semântico)
├── style.css    # estilos, temas claro/escuro e responsividade
├── script.js    # carrossel, abas, busca, formulários e acessibilidade
└── README.md
```

## Autoria

Desenvolvido para a disciplina de Desenvolvimento de Interfaces do Prof. Dr. Felipe Batista da Silva.