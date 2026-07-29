export interface SkillMetadata {
    id: string;
    name: string;
    version: string;
    status: string;
    domain: string;
    owner: string;
    description?: string;
    tags?: string[];
}

export interface SkillRegistryEntry {
    enabled: boolean;
    domain: string;
    commands: string[];
}

export interface SkillsRegistry {
    [skillId: string]: SkillRegistryEntry;
}

export interface CommandsRegistry {
    [command: string]: string;
}

export interface CommandInput {
    command: string;
    args: string;
    raw: string;
}

export interface SkillOutput {
    skillId: string;
    sections: SkillSection[];
    raw: string;
}

export interface SkillSection {
    title: string;
    content: string;
}

export interface OrchestratorResponse {
    command: string;
    skillId: string;
    output: SkillOutput;
    success: boolean;
    error?: string;
}
