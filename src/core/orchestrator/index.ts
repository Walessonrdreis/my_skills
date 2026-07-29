import { Registry } from '../registry';
import { Router } from '../router';
import { getSkillExecutor } from '../../skills';
import {
    CommandInput,
    OrchestratorResponse,
} from '../../shared/interfaces';

export class Orchestrator {
    private registry: Registry;
    private router: Router;

    constructor() {
        this.registry = new Registry();
        this.router = new Router(this.registry);
    }

    execute(input: CommandInput): OrchestratorResponse {
        try {
            // 1. Router: descobre qual skill atende o comando
            const route = this.router.route(input);

            // 2. Registry: valida se a skill está habilitada
            const entry = this.registry.getSkillEntry(route.skillId);
            if (!entry || !entry.enabled) {
                throw new Error(`Skill "${route.skillId}" não está disponível`);
            }

            // 3. Carrega e executa a skill
            const executor = getSkillExecutor(route.skillId);
            if (!executor) {
                throw new Error(
                    `Executor não encontrado para skill "${route.skillId}"`
                );
            }

            const output = executor({ idea: input.args });

            return {
                command: input.command,
                skillId: route.skillId,
                output,
                success: true,
            };
        } catch (error) {
            return {
                command: input.command,
                skillId: '',
                output: {
                    skillId: '',
                    sections: [],
                    raw: '',
                },
                success: false,
                error: error instanceof Error ? error.message : String(error),
            };
        }
    }
}
