# Skill Contract Standard

## Objetivo

Este documento define o padrão oficial para criação, evolução, manutenção e validação de todas as skills da plataforma **My Skills**.

Todas as skills, independentemente do domínio, devem seguir este contrato.

O objetivo é garantir:

- Consistência
- Reutilização
- Escalabilidade
- Governança
- Facilidade de manutenção

---

# Princípios

## Responsabilidade Única

Cada skill deve resolver apenas um problema.

Exemplo:

✅ product.discovery

✅ backend.api_design

✅ frontend.ux

❌ product_complete_solution

❌ backend_everything

---

## Baixo Acoplamento

Uma skill nunca deve depender diretamente da implementação interna de outra skill.

Toda comunicação deve ocorrer através do:

```text
Orchestrator
```

ou

```text
Workflow Engine
```

---

## Alta Coesão

Todos os componentes internos da skill devem possuir o mesmo propósito.

---

## Reutilização

Antes de criar uma skill:

Perguntar:

```text
Uma skill existente já resolve este problema?
```

Se sim:

Reutilizar.

---

# Estrutura Obrigatória

Toda skill deve seguir a seguinte estrutura:

```text
skill-name/
│
├── skill.md
├── metadata.json
├── commands.json
├── examples/
├── templates/
├── tests/
└── changelog.md
```

---

# skill.md

## Objetivo

Define o comportamento da skill.

Deve conter:

```text
Objetivo
Responsabilidades
Entradas
Saídas
Limitações
Exemplos
```

---

## Exemplo

```markdown
# Product Discovery

## Objetivo

Ajudar a transformar uma ideia em uma oportunidade validada.

## Entradas

- ideia
- contexto
- restrições

## Saídas

- problema
- usuários
- hipóteses
```

---

# metadata.json

## Objetivo

Descrever a skill para o sistema.

---

## Estrutura Obrigatória

```json
{
  "id": "product.discovery",
  "name": "Product Discovery",
  "version": "1.0.0",
  "status": "official",
  "domain": "product",
  "owner": "my_skills",
  "description": "Executa discovery de produto",
  "tags": [
    "product",
    "discovery",
    "validation"
  ]
}
```

---

# Campos Obrigatórios

## id

Identificador único.

Exemplo:

```text
product.discovery
```

---

## version

Versionamento semântico.

Formato:

```text
MAJOR.MINOR.PATCH
```

Exemplo:

```text
1.0.0
```

---

## status

Valores válidos:

```text
official
community
experimental
deprecated
```

---

## domain

Domínio da skill.

Exemplos:

```text
product
frontend
backend
ai
devops
governance
```

---

# commands.json

## Objetivo

Registrar comandos suportados.

---

## Exemplo

```json
{
  "commands": [
    "/idea",
    "/discovery"
  ]
}
```

---

# examples

## Objetivo

Demonstrar uso real.

Toda skill deve possuir exemplos.

---

## Exemplo

```text
Input

/idea Sistema de gestão escolar

Output

Problema
Usuários
Oportunidade
```

---

# templates

## Objetivo

Artefatos reutilizáveis usados pela skill.

---

## Exemplos

```text
Lean Canvas
User Story
ADR
Roadmap
```

---

# tests

## Objetivo

Validar a qualidade da skill.

---

## Tipos

### Happy Path

Fluxo esperado.

---

### Edge Cases

Casos extremos.

---

### Invalid Inputs

Entradas inválidas.

---

# changelog.md

## Objetivo

Registrar alterações.

---

## Estrutura

```markdown
# Changelog

## 1.1.0

- Adicionado benchmark

## 1.0.0

- Primeira versão
```

---

# Entradas

Toda skill deve declarar entradas.

---

## Exemplo

```json
{
  "inputs": [
    "idea",
    "business_context",
    "constraints"
  ]
}
```

---

# Saídas

Toda skill deve declarar saídas.

---

## Exemplo

```json
{
  "outputs": [
    "problem",
    "audience",
    "hypothesis"
  ]
}
```

---

# Dependências

Uma skill pode possuir dependências.

---

## Exemplo

```json
{
  "dependencies": [
    "knowledge.business_frameworks",
    "knowledge.startup_frameworks"
  ]
}
```

---

# Limitações

Toda skill deve documentar claramente seus limites.

---

## Exemplo

```text
Esta skill não:

- Define APIs
- Escolhe banco de dados
- Cria wireframes
```

---

# Critérios de Qualidade

Toda skill deve:

✅ Resolver um único problema

✅ Possuir documentação

✅ Possuir exemplos

✅ Possuir testes

✅ Declarar entradas

✅ Declarar saídas

✅ Declarar dependências

---

# Critérios de Rejeição

Uma skill não deve ser aprovada se:

❌ Possuir múltiplas responsabilidades

❌ Não possuir documentação

❌ Não possuir testes

❌ Duplicar funcionalidades existentes

❌ Possuir dependências não documentadas

❌ Gerar saídas inconsistentes

---

# Lifecycle de Skills

## Experimental

```text
marketplace/experimental
```

Estado inicial.

---

## Community

```text
marketplace/community
```

Skill validada parcialmente.

---

## Official

```text
marketplace/official
```

Skill aprovada para produção.

---

## Deprecated

```text
marketplace/deprecated
```

Skill removida gradualmente.

---

# Sistema de Versionamento

## PATCH

```text
1.0.1
```

Correções.

---

## MINOR

```text
1.1.0
```

Novas funcionalidades compatíveis.

---

## MAJOR

```text
2.0.0
```

Mudanças incompatíveis.

---

# Convenções de Nome

## Domínios

Formato:

```text
domain.skill
```

---

## Exemplos

```text
product.discovery

product.mvp

frontend.ux

backend.api_design

ai.rag

devops.cloud
```

---

# Contrato de Resposta

Toda skill deve produzir respostas estruturadas.

Formato recomendado:

```text
Diagnóstico

Análise

Alternativas

Recomendação

Riscos

Próximos Passos
```

---

# Contrato de Decisão

Toda recomendação deve explicar:

## O que

Solução proposta.

---

## Por quê

Motivação.

---

## Benefícios

Ganhos esperados.

---

## Riscos

Problemas possíveis.

---

## Trade-offs

O que foi sacrificado.

---

# Contrato de Conhecimento

Antes de criar novo conteúdo, a skill deve verificar:

```text
knowledge/
```

para reutilizar:

- padrões;
- frameworks;
- checklists;
- templates.

Evitar duplicação.

---

# Contrato de Integração

Uma skill nunca deve:

- modificar outra skill;
- alterar metadata de terceiros;
- alterar registros diretamente.

Toda integração deve ocorrer através do:

```text
Orchestrator
```

ou

```text
Workflow Engine
```

---

# Checklist de Aprovação

Antes de promover uma skill para Official:

- [ ] Possui skill.md
- [ ] Possui metadata.json
- [ ] Possui commands.json
- [ ] Possui exemplos
- [ ] Possui templates
- [ ] Possui testes
- [ ] Possui changelog
- [ ] Possui entradas documentadas
- [ ] Possui saídas documentadas
- [ ] Não duplica funcionalidade existente
- [ ] Segue convenções de nomenclatura
- [ ] Segue contrato de resposta

---

# Definição de Pronto

Uma skill é considerada pronta quando:

1. Possui documentação completa.
2. Possui estrutura padronizada.
3. Passa nos testes.
4. Produz saídas consistentes.
5. Está registrada no Registry.
6. Pode ser utilizada pelo Orchestrator sem modificações adicionais.

---

# Objetivo Final

Garantir que todas as skills do ecossistema My Skills sejam:

- Modulares
- Reutilizáveis
- Testáveis
- Escaláveis
- Governáveis
- Evolutivas

permitindo que a plataforma cresça continuamente sem perda de qualidade arquitetural.