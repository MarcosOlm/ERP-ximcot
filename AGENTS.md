## Design System e Diretrizes Visuais
Este projeto é um ERP com foco em operação, gestão e eficiência.
A interface deve transmitir:
- segurança
- clareza
- eficiência
- organização
- objetividade
- sofisticação sem excesso
- sensação de sistema profissional
- baixa carga visual
- alta densidade de informação sem parecer poluído
A interface deve priorizar a operação do usuário e permitir que ações importantes sejam identificadas rapidamente.
---
# 1. Princípios de Design

## 1.1. Direto ao ponto
Evitar textos longos, explicações desnecessárias e elementos decorativos que não tenham função.
Priorizar:
- títulos curtos
- subtítulos objetivos
- labels claros
- informações relevantes
- ações evidentes
- hierarquia visual forte
Exemplo:
Preferir:
> Produtos mais vendidos
Em vez de:
> Confira abaixo uma análise detalhada dos produtos que apresentaram maior desempenho...
---
## 1.2. Interface orientada à operação

O sistema deve parecer uma ferramenta de trabalho.
Componentes devem favorecer:
- leitura rápida
- comparação de dados
- ações contextuais
- tabelas
- feedback imediato
---
## 1.3. Hierarquia visual

A hierarquia deve ser construída principalmente através de:
1. tipografia
2. tamanho
3. peso
4. espaçamento
5. contraste
6. cor
Não utilizar excesso de cards, sombras ou elementos decorativos para criar hierarquia.
---
# 2. Personalidade Visual

O produto possui uma estética:
- minimalista
- editorial
- moderna
- profissional
- funcional
- levemente sofisticada
A combinação entre uma fonte serifada nos títulos e uma fonte sans-serif nas informações operacionais cria uma identidade própria.
A interface deve evitar a aparência excessivamente corporativa tradicional de ERPs antigos.
Ao mesmo tempo, não deve assumir aparência excessivamente experimental ou de aplicativo de marketing.
---
# 3. Difinições

## 3.1 cores

sempre utilizar as cores por hirarquia no style.css:
- primary
- secundary

## 3.2 espaçamento

a tela deve conter um spacamento suavel na horizontal, a ideal é sempre utilizar o máximo de espaço possível.

sempre utilizar das variavéis para padding/margim:
- sm
- md
- lg
- xl

prefira e utilize sempre rounded que é mais suave do que rounded-2xl que é muito grande

## 3.3 topografia

sempre utilizar do h1 ao h6 em ordem, junto com:
- sm
- md
- lg
- xl

---
# 4. Stack

o projeto deve se basear:
- componentes do shadcn antes de criar os próprios
- para tabela, utilizar shadcn + tanstack table
- priorizar tags semânticas no html antes de div