# Architecture

## Objetivo

Este documento define a arquitetura oficial da plataforma **My Skills**, estabelecendo responsabilidades, fluxos, contratos, governança e princípios que deverão ser seguidos por todos os módulos, skills, plugins e componentes futuros.

O objetivo é permitir que a plataforma cresça de forma sustentável sem gerar acoplamento excessivo, duplicação de conhecimento ou comportamentos inconsistentes.

---

# Princípios Arquiteturais

## Modularidade

Cada módulo deve possuir responsabilidade única.

Exemplos:

✅ Product → produto

✅ Frontend → experiência do usuário

✅ Backend → arquitetura e implementação

❌ Product decidindo API

❌ Backend decidindo estratégia de negócio

---

## Separação de Responsabilidades

Cada camada resolve um problema específico.

```text
Core
↓
Skills
↓
Knowledge
↓
Templates
↓
Projects
```

---

## Composição sobre Acoplamento

As funcionalidades devem ser compostas através de workflows.

Evitar dependências diretas entre skills.

Preferir:

```text
Orchestrator
 ↓
 Skill A
 ↓
 Skill B
 ↓
 Skill C
```

Ao invés de:

```text
Skill A
 ↓
 chama Skill B
 ↓
 chama Skill C
```

---

## Conhecimento Centralizado

Todo conhecimento reutilizável deve residir em:

```text
knowledge/
```

Nenhuma skill deve duplicar:

- Frameworks
- Padrões
- Checklists
- Matrizes
- Guias

---

## Product First

Toda solução deve começar pelo entendimento do problema.

Fluxo obrigatório:

```text
Problema
↓
Usuário
↓
Negócio
↓
Produto
↓
Arquitetura
↓
Tecnologia
```

---

# Visão Geral da Plataforma

```text
my_skills/
│
├── src
├── skills
├── knowledge
├── marketplace
├── templates
├── configs
├── registry
├── docs
├── tests
└── projects
```

---

# Camadas da Arquitetura

## Core Layer

Localização:

```text
src/core
```

Responsável por:

- Orquestração
- Roteamento
- Memória
- Contexto
- Workflows
- Plugins

Não possui conhecimento de negócio.

Não toma decisões de produto.

---

## Skills Layer

Localização:

```text
src/skills
```

Responsável por:

- Análise especializada
- Processamento de contexto
- Produção de artefatos

Cada skill deve ser independente.

---

## Knowledge Layer

Localização:

```text
knowledge
```

Responsável por:

- Frameworks
- Design Patterns
- Architecture Patterns
- Práticas de Engenharia
- Checklists
- Matrizes de Decisão

Funciona como base de conhecimento compartilhada.

---

## Marketplace Layer

Localização:

```text
marketplace
```

Responsável por:

- Skills externas
- Extensões
- Plugins
- Experimentos

Nenhuma skill externa pode acessar diretamente o Core.

---

## Project Layer

Localização:

```text
projects
```

Responsável por:

- Armazenamento de projetos
- Contexto
- Decisões
- Histórico

---

# Arquitetura do Core

```text
core/
│
├── orchestrator
├── router
├── workflow-engine
├── memory
├── context
├── registry
└── plugin-manager
```

---

## Orchestrator

Responsabilidade:

Coordenar a execução da plataforma.

Funções:

- Analisar intenção
- Selecionar skills
- Executar workflows
- Consolidar resultados
- Evitar duplicidade

O Orchestrator nunca produz análise especializada.

Ele coordena.

---

## Router

Responsabilidade:

Mapear comandos para execução.

Exemplo:

```text
/idea
```

↓

```text
product.discovery
```

---

## Workflow Engine

Responsabilidade:

Executar pipelines.

Exemplo:

```text
Discovery
↓
MVP
↓
Roadmap
↓
Requirements
```

---

## Memory

Responsabilidade:

Persistência de informações.

Exemplos:

- decisões
- premissas
- contexto
- histórico

---

## Registry

Responsabilidade:

Catálogo oficial.

Contém:

- skills
- comandos
- workflows
- templates

---

## Plugin Manager

Responsabilidade:

Descobrir e carregar plugins externos.

---

# Domínios de Especialização

## Product

Responsabilidade:

Definir o produto.

Inclui:

```text
Discovery
MVP
Roadmap
Requirements
Business Rules
Investor Review
CTO Review
```

---

## Frontend

Responsabilidade:

Definir experiência e interface.

Inclui:

```text
UX
UI
Design System
Componentização
Acessibilidade
```

---

## Backend

Responsabilidade:

Definir arquitetura técnica.

Inclui:

```text
DDD
APIs
Banco de Dados
Integrações
Segurança
```

---

## AI

Responsabilidade:

Definir componentes de IA.

Inclui:

```text
RAG
Agents
LLMs
Embeddings
Evaluation
```

---

## DevOps

Responsabilidade:

Infraestrutura e operação.

Inclui:

```text
Cloud
CI/CD
Deploy
Observabilidade
FinOps
```

---

## Governance

Responsabilidade:

Garantir qualidade e conformidade.

Inclui:

```text
LGPD
Compliance
ADR
Threat Model
Quality
```

---

# Fluxo de Execução

## Fluxo Principal

```text
Usuário
↓
Orchestrator
↓
Workflow Engine
↓
Skills
↓
Consolidação
↓
Resposta
```

---

## Fluxo de Produto

```text
Ideia
↓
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
```

---

## Fluxo de Arquitetura

```text
Produto
↓
Frontend
↓
Backend
↓
AI
↓
DevOps
↓
Governance
```

---

# Contrato de Skills

Toda skill deve seguir o mesmo contrato.

Estrutura mínima:

```text
skill/
│
├── skill.md
├── metadata.json
├── commands.json
├── examples/
└── templates/
```

---

## Metadata

Exemplo:

```json
{
  "name": "product.discovery",
  "version": "1.0.0",
  "description": "Executa discovery de produto",
  "owner": "my_skills"
}
```

---

# Ciclo de Vida de uma Skill

## Fase 1

Experimental

```text
marketplace/experimental
```

---

## Fase 2

Community

```text
marketplace/community
```

---

## Fase 3

Official

```text
marketplace/official
```

---

## Fase 4

Deprecated

```text
marketplace/deprecated
```

---

# Sistema de Comandos

Todo comando deve possuir:

- objetivo
- skill associada
- entradas
- saídas

Exemplo:

```text
/idea
```

↓

```text
product.discovery
```

---

# Sistema de Templates

Todo artefato deve utilizar templates.

Exemplos:

```text
Lean Canvas
ADR
Roadmap
Requirements
API Spec
Architecture Review
```

---

# Sistema de Memória

Memória deve armazenar:

## Contexto

```text
objetivos
restrições
usuários
```

---

## Decisões

```text
stack escolhida
arquitetura
trade-offs
```

---

## Histórico

```text
versões
mudanças
revisões
```

---

# Hierarquia de Decisão

Todas as decisões devem respeitar:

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

---

# Critérios de Qualidade

Toda resposta produzida pelo sistema deve ser:

- Clara
- Justificada
- Acionável
- Reutilizável
- Escalável
- Consistente

---

# Regras de Evolução

Antes de criar uma nova skill:

Perguntar:

```text
Ela resolve um problema novo?
```

Se não:

Reutilizar skill existente.

---

Antes de criar conhecimento novo:

Perguntar:

```text
Já existe algo semelhante em knowledge?
```

Se sim:

Reutilizar.

---

Antes de criar um workflow:

Perguntar:

```text
Ele pode ser composto por workflows existentes?
```

Se sim:

Compor.

---

# Objetivo Arquitetural Final

Construir uma plataforma orientada por especialistas capaz de transformar qualquer ideia em:

- Produto
- Estratégia
- Requisitos
- Arquitetura
- Implementação

utilizando módulos independentes, reutilizáveis e governados por um único mecanismo de orquestração.