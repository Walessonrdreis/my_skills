import { SkillOutput, SkillSection } from '../../../shared/interfaces';

export interface DiscoveryInput {
    idea: string;
    context?: string;
}

export function executeDiscovery(input: DiscoveryInput): SkillOutput {
    const idea = input.idea.trim();
    const sections: SkillSection[] = generateSections(idea);

    const raw = sections.map((s) => `## ${s.title}\n${s.content}`).join('\n\n');

    return {
        skillId: 'product.discovery',
        sections,
        raw,
    };
}

function generateSections(idea: string): SkillSection[] {
    return [
        {
            title: 'Diagnóstico',
            content: generateDiagnosis(idea),
        },
        {
            title: 'Usuários',
            content: generateUsers(idea),
        },
        {
            title: 'Problemas',
            content: generateProblems(idea),
        },
        {
            title: 'Hipóteses',
            content: generateHypotheses(idea),
        },
        {
            title: 'Próximos Passos',
            content: generateNextSteps(idea),
        },
    ];
}

function generateDiagnosis(idea: string): string {
    return (
        `A ideia "${idea}" apresenta uma oportunidade de solução digital ` +
        `que merece ser investigada. O diagnóstico inicial sugere que existe ` +
        `uma demanda latente por organização, eficiência ou conexão entre ` +
        `os agentes envolvidos. Recomenda-se aprofundar o entendimento do ` +
        `problema antes de definir qualquer solução.`
    );
}

function generateUsers(idea: string): string {
    return (
        `Os principais públicos impactados por "${idea}" incluem:\n\n` +
        `- **Usuários primários**: Pessoas que sentirão o problema diretamente no dia a dia\n` +
        `- **Usuários secundários**: Profissionais ou equipes que dão suporte à operação\n` +
        `- **Decisores**: Gestores ou proprietários que autorizam investimentos\n\n` +
        `*Nota: Recomenda-se entrevistar ao menos 5 representantes de cada grupo.*`
    );
}

function generateProblems(idea: string): string {
    return (
        `Com base na ideia "${idea}", os problemas potenciais identificados são:\n\n` +
        `1. **Falta de estrutura** — Processos manuais ou inexistentes geram retrabalho\n` +
        `2. **Assimetria de informação** — Dados não centralizados dificultam decisões\n` +
        `3. **Baixa eficiência** — Tempo perdido em atividades que poderiam ser automatizadas\n` +
        `4. **Experiência fragmentada** — Usuários enfrentam dificuldades sem uma solução integrada\n\n` +
        `*Nota: Validar cada problema com usuários reais antes de priorizar.*`
    );
}

function generateHypotheses(idea: string): string {
    return (
        `Hipóteses a serem validadas sobre "${idea}":\n\n` +
        `1. **H1**: Os usuários sentem dor suficiente para buscar ativamente uma solução\n` +
        `2. **H2**: Uma solução digital reduziria significativamente o tempo gasto em tarefas-chave\n` +
        `3. **H3**: Os usuários estariam dispostos a pagar por uma solução bem projetada\n` +
        `4. **H4**: O mercado-alvo é grande o suficiente para sustentar o negócio\n\n` +
        `*Método sugerido: entrevistas qualitativas seguidas de questionários quantitativos.*`
    );
}

function generateNextSteps(idea: string): string {
    return (
        `Próximos passos recomendados para "${idea}":\n\n` +
        `1. **Realizar 5 a 10 entrevistas** com potenciais usuários para validar o problema\n` +
        `2. **Mapear concorrentes** diretos e indiretos no mercado\n` +
        `3. **Definir MVP** com a funcionalidade essencial que resolve a maior dor\n` +
        `4. **Criar protótipo navegável** para testar a solução com usuários\n` +
        `5. **Validar disposição a pagar** antes de iniciar o desenvolvimento`
    );
}
