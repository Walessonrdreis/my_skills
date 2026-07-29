# Contexto das Sessões

Log cronológico de cada sessão de trabalho relevante neste projeto: o que foi feito, decisões tomadas e o que ficou pendente. Mantido pela skill `memoria-sessao` (`.claude/skills/memoria-sessao/SKILL.md`).

Objetivo: qualquer nova conversa (ou pessoa) consegue ler as entradas mais recentes abaixo e entender rapidamente onde o trabalho parou, sem precisar reconstruir o contexto a partir do histórico de chat ou do git log.

Para o que foi implementado tecnicamente (não o que aconteceu em cada sessão), veja `docs/GERAL.md`.

---

## 2026-07-28 — MVP do Orchestrator My Skills

- **Autor/Interlocutor:** Walesson
- **O que foi feito:** implementado o MVP operacional da plataforma My Skills, incluindo: (1) `registry/skills_registry.json` e `registry/commands_registry.json` com o mapeamento inicial; (2) skill oficial `product.discovery` em `skills/product/discovery/` com skill.md, metadata.json, commands.json, changelog.md e diretórios de suporte; (3) módulo `Registry` em `src/core/registry/index.ts` para carregar os JSONs; (4) `Router` em `src/core/router/index.ts` para mapear comando → skill; (5) `Orchestrator` em `src/core/orchestrator/index.ts` coordenando o fluxo completo; (6) skill executor em `src/skills/product/discovery/index.ts` com geração das 5 seções (Diagnóstico, Usuários, Problemas, Hipóteses, Próximos Passos); (7) CLI em `src/cli/index.ts` com suporte a `/idea` e `/discovery`; (8) configuração de package.json e tsconfig.json para execução via `pnpm start`.
- **Decisões tomadas:** uso de `tsx` para execução direta TypeScript sem build step, JSON files como fonte de registro (sem banco de dados), ESM modules com `"type": "module"`, path relativo via `import.meta.url` para leitura dos registries. Skill executor implementado como template text processor (sem dependência de LLM externa).
- **Pendências / próximos passos:** Nesta entrega: nada. Próximas skills previstas: `product.mvp` e `product.roadmap`, e então o comando composto `/architect` (Discovery → MVP → Roadmap).
- **Docs relacionadas:** —
