import { Orchestrator } from '../core/orchestrator';
import { CommandInput } from '../shared/interfaces';

const orchestrator = new Orchestrator();

function parseInput(raw: string): CommandInput {
    const trimmed = raw.trim();
    const match = trimmed.match(/^\/(\w+)\s*(.*)$/s);

    if (!match) {
        throw new Error(
            'Comando inválido. Use /<comando> <mensagem>\n' +
            'Exemplo: /idea Quero criar um marketplace'
        );
    }

    return {
        command: `/${match[1]}`,
        args: match[2].trim(),
        raw: trimmed,
    };
}

function formatResponse(response: OrchestratorResponse): string {
    if (!response.success) {
        return `❌ Erro: ${response.error || 'Falha desconhecida'}`;
    }

    const lines: string[] = [];
    lines.push(`🔍 Skill: ${response.skillId}`);
    lines.push('');

    for (const section of response.output.sections) {
        lines.push(`## ${section.title}`);
        lines.push(section.content);
        lines.push('');
    }

    return lines.join('\n');
}

// CLI entry point
async function main(): Promise<void> {
    const args = process.argv.slice(2);
    const inputStr = args.join(' ');

    if (!inputStr) {
        console.log(`
🧠 My Skills Platform — MVP

Uso:
  pnpm start "/idea Sua ideia aqui"
  pnpm start "/discovery Sua ideia aqui"

Exemplo:
  pnpm start "/idea Quero criar um marketplace para produtores rurais"
`);
        process.exit(0);
    }

    try {
        const input = parseInput(inputStr);
        const response = orchestrator.execute(input);
        console.log(formatResponse(response));

        if (!response.success) {
            process.exit(1);
        }
    } catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        console.error(`❌ Erro: ${message}`);
        process.exit(1);
    }
}

main();
