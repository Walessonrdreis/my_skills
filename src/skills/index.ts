import { SkillOutput } from '../shared/interfaces';
import { DiscoveryInput, executeDiscovery } from './product/discovery';

export type SkillExecutor = (input: Record<string, unknown>) => SkillOutput;

const skillRegistry: Record<string, SkillExecutor> = {
    'product.discovery': (input: Record<string, unknown>) => {
        const discoveryInput: DiscoveryInput = {
            idea: (input.idea as string) || '',
            context: input.context as string | undefined,
        };
        return executeDiscovery(discoveryInput);
    },
};

export function getSkillExecutor(skillId: string): SkillExecutor | undefined {
    return skillRegistry[skillId];
}

export { executeDiscovery } from './product/discovery';
export type { DiscoveryInput } from './product/discovery';
