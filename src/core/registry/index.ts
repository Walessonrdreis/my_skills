import * as fs from 'fs';
import * as path from 'path';
import { fileURLToPath } from 'url';
import {
    SkillsRegistry,
    CommandsRegistry,
    SkillRegistryEntry,
} from '../../shared/interfaces';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REGISTRY_DIR = path.resolve(__dirname, '../../../registry');

export class Registry {
    private skills: SkillsRegistry = {};
    private commands: CommandsRegistry = {};
    private loaded = false;

    load(): void {
        const skillsPath = path.join(REGISTRY_DIR, 'skills_registry.json');
        const commandsPath = path.join(REGISTRY_DIR, 'commands_registry.json');

        if (!fs.existsSync(skillsPath)) {
            throw new Error(`skills_registry.json not found at ${skillsPath}`);
        }
        if (!fs.existsSync(commandsPath)) {
            throw new Error(`commands_registry.json not found at ${commandsPath}`);
        }

        this.skills = JSON.parse(fs.readFileSync(skillsPath, 'utf-8'));
        this.commands = JSON.parse(fs.readFileSync(commandsPath, 'utf-8'));
        this.loaded = true;
    }

    getSkillEntry(skillId: string): SkillRegistryEntry | undefined {
        this.ensureLoaded();
        return this.skills[skillId];
    }

    getSkillForCommand(command: string): string | undefined {
        this.ensureLoaded();
        return this.commands[command];
    }

    isSkillEnabled(skillId: string): boolean {
        const entry = this.getSkillEntry(skillId);
        return entry ? entry.enabled : false;
    }

    getAllSkills(): SkillsRegistry {
        this.ensureLoaded();
        return { ...this.skills };
    }

    getAllCommands(): CommandsRegistry {
        this.ensureLoaded();
        return { ...this.commands };
    }

    private ensureLoaded(): void {
        if (!this.loaded) {
            this.load();
        }
    }
}
