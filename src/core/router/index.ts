import { Registry } from '../registry';
import { SkillRegistryEntry, CommandInput } from '../../shared/interfaces';

export interface RouteResult {
    skillId: string;
    entry: SkillRegistryEntry;
    command: string;
}

export class Router {
    constructor(private registry: Registry) { }

    route(input: CommandInput): RouteResult {
        const command = input.command;
        const skillId = this.registry.getSkillForCommand(command);

        if (!skillId) {
            throw new Error(`No skill registered for command "${command}"`);
        }

        const entry = this.registry.getSkillEntry(skillId);

        if (!entry) {
            throw new Error(
                `Skill "${skillId}" found in commands registry but not in skills registry`
            );
        }

        if (!entry.enabled) {
            throw new Error(`Skill "${skillId}" is disabled`);
        }

        return {
            skillId,
            entry,
            command,
        };
    }
}
