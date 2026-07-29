# Estrutura V1 Node.js

```text
my_skills/
│
├── package.json
├── pnpm-workspace.yaml
├── tsconfig.json
├── .gitignore
├── .env.example
├── README.md
│
├── docs/
├── knowledge/
├── marketplace/
├── templates/
├── examples/
├── projects/
├── tests/
├── configs/
├── registry/
├── hooks/
├── standards/
├── labs/
│
├── src/
│   │
│   ├── core/
│   │   ├── orchestrator/
│   │   ├── router/
│   │   ├── workflow-engine/
│   │   ├── context/
│   │   ├── memory/
│   │   ├── registry/
│   │   └── plugin-manager/
│   │
│   ├── commands/
│   │   ├── architect.command.ts
│   │   ├── discovery.command.ts
│   │   ├── roadmap.command.ts
│   │   ├── mvp.command.ts
│   │   ├── frontend.command.ts
│   │   └── backend.command.ts
│   │
│   ├── skills/
│   │   │
│   │   ├── product/
│   │   ├── frontend/
│   │   ├── backend/
│   │   ├── ai/
│   │   ├── devops/
│   │   └── governance/
│   │
│   ├── shared/
│   │   ├── types/
│   │   ├── interfaces/
│   │   ├── contracts/
│   │   ├── enums/
│   │   ├── constants/
│   │   └── utils/
│   │
│   └── cli/
│       ├── index.ts
│       └── commands.ts
│
└── scripts/
    ├── create-skill.ts
    ├── validate-skill.ts
    ├── update-registry.ts
    └── build-docs.ts
```

***

# Estrutura de uma Skill

Exemplo:

```text
src/skills/product/discovery/
│
├── skill.md
├── prompt.md
├── commands.json
├── examples/
├── templates/
└── metadata.json
```

***

# Metadata da Skill

```json
{
  "name": "product.discovery",
  "version": "1.0.0",
  "description": "Executa discovery de produto",
  "owner": "my_skills",
  "commands": [
    "/idea",
    "/discovery"
  ],
  "dependencies": [],
  "outputs": [
    "problemas",
    "hipoteses",
    "publico-alvo"
  ]
}
```

***

# Registry

```text
registry/
│
├── skills.json
├── commands.json
├── workflows.json
└── marketplace.json
```

Exemplo:

```json
{
  "/mvp": "product.mvp",
  "/roadmap": "product.roadmap",
  "/backend": "backend.architecture"
}
```

***

# Workflow Engine

Isto será o coração do projeto.

```text
/architect
```

Executa:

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
↓
product.business_rules
```

Depois consolida tudo.

***

# Futuro: Sistema de Plugins

Você mencionou usar skills do GitHub.

Para isso eu criaria:

```text
marketplace/
│
├── official/
├── community/
└── experimental/
```

Cada skill externa:

```text
marketplace/community/
└── ux-reviewer/
```

teria:

```text
skill.md
metadata.json
prompt.md
```

O `plugin-manager` carrega automaticamente.

***

# Stack que eu escolheria

```text
Node.js 22+
TypeScript
pnpm

zod
commander
yaml
tsx
vitest

LangChain (futuro)
LangGraph (futuro)

OpenAI SDK
Anthropic SDK
Azure OpenAI SDK
```

***

## Minha recomendação final

Antes de criar qualquer skill, implemente apenas estes blocos:

```text
README.md
src/core/orchestrator
src/core/router
src/core/registry
src/core/plugin-manager

src/skills/product/discovery
src/skills/product/mvp
src/skills/product/roadmap

registry/
configs/
```

Com isso você já consegue testar o fluxo completo:

```text
/idea
↓
/discovery
↓
/mvp
↓
/roadmap
↓
/architect
```

e validar a plataforma antes de investir tempo nos módulos de Frontend, Backend, IA e DevOps.
