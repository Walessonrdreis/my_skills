# Commands

## Objetivo

Este documento define o sistema oficial de comandos da plataforma **My Skills**.

Os comandos representam a principal interface entre o usuário e o ecossistema de especialistas.

O usuário nunca deve interagir diretamente com uma skill.

Toda interação deve passar pelo:

```text
Orchestrator
```

que será responsável por:

- interpretar intenção;
- selecionar módulos;
- executar workflows;
- consolidar respostas.

---

# Filosofia dos Comandos

## Simplicidade

Os comandos devem ser simples e previsíveis.

Exemplo:

```text
/idea
/mvp
/roadmap
/architect
```

---

## Composição

Comandos podem chamar múltiplas skills.

Exemplo:

```text
/architect
```

executa:

```text
product.discovery
↓
product.market_research
↓
product.mvp
↓
product.roadmap
↓
product.requirements
```

---

## Especialização

Cada comando deve ter apenas uma responsabilidade principal.

---

# Estrutura de Comandos

Todo comando deve conter:

```yaml
name:
description:
inputs:
outputs:
workflow:
domain:
```

---

# Categorias

## Product Commands

Comandos relacionados à descoberta e planejamento de produto.

---

## Frontend Commands

Comandos relacionados à UX, UI e experiência.

---

## Backend Commands

Comandos relacionados à arquitetura e implementação.

---

## AI Commands

Comandos relacionados à IA.

---

## DevOps Commands

Comandos relacionados à infraestrutura.

---

## Governance Commands

Comandos relacionados à qualidade e conformidade.

---

# Product Commands

---

## /idea

### Objetivo

Transformar uma ideia bruta em uma oportunidade estruturada.

### Entrada

```text
/idea aplicativo para gestão de academias
```

### Executa

```text
product.discovery
```

### Saída

- Problema
- Público-alvo
- Oportunidade
- Hipóteses
- Perguntas estratégicas

---

## /discovery

### Objetivo

Executar descoberta completa.

### Executa

```text
product.discovery
product.market_research
```

### Saída

- Problema
- Usuários
- Concorrentes
- Hipóteses
- Diferenciais

---

## /market

### Objetivo

Analisar mercado.

### Executa

```text
product.market_research
product.competitor_analysis
```

### Saída

- Concorrentes
- Tendências
- Oportunidades
- Barreiras

---

## /benchmark

### Objetivo

Mapear soluções similares.

### Saída

- Concorrentes diretos
- Concorrentes indiretos
- Referências de mercado

---

## /lean

### Objetivo

Criar Lean Canvas.

### Executa

```text
product.lean_canvas
```

### Saída

- Problema
- Solução
- Proposta de valor
- Clientes
- Receita
- Custos

---

## /mvp

### Objetivo

Definir MVP.

### Executa

```text
product.mvp
```

### Saída

- Funcionalidades essenciais
- Funcionalidades excluídas
- Hipótese principal
- Estratégia de validação

---

## /roadmap

### Objetivo

Criar roadmap.

### Executa

```text
product.roadmap
```

### Saída

```text
MVP
V1
V2
V3
```

---

## /requirements

### Objetivo

Gerar requisitos.

### Executa

```text
product.requirements
```

### Saída

- RF
- RNF
- Casos de uso

---

## /stories

### Objetivo

Gerar histórias de usuário.

### Saída

```text
Como usuário
Quero
Para
```

---

## /rules

### Objetivo

Identificar regras de negócio.

### Executa

```text
product.business_rules
```

### Saída

- Regras
- Restrições
- Validações

---

## /prioritize

### Objetivo

Priorizar backlog.

### Modos

```text
/prioritize rice
```

```text
/prioritize moscow
```

```text
/prioritize impact
```

### Saída

Lista priorizada.

---

## /kpis

### Objetivo

Definir métricas.

### Saída

- KPIs
- OKRs
- North Star Metric

---

# Frontend Commands

---

## /frontend

### Objetivo

Executar análise frontend completa.

### Executa

```text
frontend.ux
frontend.ui
frontend.design_system
```

---

## /ux

### Objetivo

Avaliar experiência do usuário.

### Saída

- Fluxos
- Jornada
- Fricções
- Melhorias

---

## /ui

### Objetivo

Definir interface.

### Saída

- Estrutura visual
- Organização de telas
- Componentes

---

## /design-system

### Objetivo

Definir Design System.

### Saída

- Tokens
- Componentes
- Guidelines

---

## /wireframe

### Objetivo

Criar wireframes conceituais.

### Saída

- Telas
- Fluxos
- Navegação

---

## /accessibility

### Objetivo

Avaliar acessibilidade.

### Saída

- Problemas
- Melhorias
- Boas práticas

---

# Backend Commands

---

## /backend

### Objetivo

Executar análise backend completa.

### Executa

```text
backend.domain_modeling
backend.architecture
backend.api_design
backend.database
```

---

## /architecture

### Objetivo

Definir arquitetura.

### Saída

- Monolito
- Modular
- Microsserviços

Com justificativas.

---

## /ddd

### Objetivo

Avaliar Domain Driven Design.

### Saída

- Contextos
- Entidades
- Agregados

---

## /api

### Objetivo

Projetar APIs.

### Saída

- Endpoints
- Contratos
- Payloads

---

## /database

### Objetivo

Modelagem de dados.

### Saída

- Entidades
- Relacionamentos
- Estrutura de banco

---

## /security

### Objetivo

Avaliar segurança.

### Saída

- Vulnerabilidades
- Recomendações
- Controles

---

# AI Commands

---

## /ai

### Objetivo

Executar estratégia completa de IA.

---

## /llm

### Objetivo

Selecionar modelo.

### Avaliar

- OpenAI
- Claude
- Gemini
- Azure OpenAI
- Mistral
- Ollama

---

## /rag

### Objetivo

Avaliar estratégia RAG.

### Saída

- Viabilidade
- Arquitetura
- Ferramentas

---

## /agents

### Objetivo

Projetar agentes.

### Saída

- Papéis
- Responsabilidades
- Fluxos

---

## /prompt

### Objetivo

Criar ou melhorar prompts.

---

# DevOps Commands

---

## /devops

### Objetivo

Executar planejamento DevOps.

---

## /cloud

### Objetivo

Selecionar ambiente cloud.

### Comparar

- Azure
- AWS
- GCP
- Railway
- Render
- Fly.io
- Vercel

---

## /cicd

### Objetivo

Projetar CI/CD.

---

## /observability

### Objetivo

Projetar observabilidade.

### Saída

- Logs
- Métricas
- Tracing

---

## /finops

### Objetivo

Avaliar custos.

### Saída

- Custos atuais
- Custos projetados
- Otimizações

---

# Governance Commands

---

## /governance

### Objetivo

Executar revisão completa.

---

## /lgpd

### Objetivo

Avaliar conformidade LGPD.

---

## /threat-model

### Objetivo

Executar modelagem de ameaças.

---

## /quality

### Objetivo

Avaliar qualidade da solução.

---

## /adr

### Objetivo

Gerar ADR.

### Saída

Architecture Decision Record.

---

# Review Commands

---

## /cto

### Objetivo

Executar revisão de CTO.

### Perguntas obrigatórias

- O que está superdimensionado?
- O que está faltando?
- Onde economizar?
- Qual o principal risco?

---

## /investor

### Objetivo

Executar revisão de investidor.

### Perguntas obrigatórias

- Existe mercado?
- Existe monetização?
- Existe diferencial?
- Vale a pena construir?

---

## /critic

### Objetivo

Atuar como advogado do diabo.

### Saída

- Falhas
- Riscos
- Suposições frágeis

---

# Planning Commands

---

## /plan

### Objetivo

Gerar plano de execução.

### Saída

- Épicos
- Features
- Histórias
- Tasks

---

## /next

### Objetivo

Definir próximo passo.

### Saída

A única ação mais importante do momento.

---

# Master Commands

---

## /architect

### Objetivo

Executar fluxo completo de arquitetura.

### Workflow

```text
Discovery
↓
Market Research
↓
Lean Canvas
↓
MVP
↓
Roadmap
↓
Requirements
↓
Business Rules
↓
CTO Review
↓
Investor Review
```

### Saída

- Diagnóstico
- Estratégia
- MVP
- Roadmap
- Requisitos
- Riscos
- Próximos Passos

---

## /project

### Objetivo

Resumo completo do projeto atual.

### Saída

- Contexto
- Decisões
- Roadmap
- Arquitetura
- Status

---

# Ordem de Prioridade

Toda execução deve respeitar:

```text
Negócio
↓
Produto
↓
Experiência
↓
Arquitetura
↓
Tecnologia
↓
Infraestrutura
```

Nenhum comando técnico deve ignorar essa hierarquia.

---

# Regra Final

Sempre que houver dúvida entre duas soluções:

Escolher a solução:

- Mais simples
- Mais rápida
- Mais barata
- Mais validável

até que existam evidências que justifiquem maior complexidade.