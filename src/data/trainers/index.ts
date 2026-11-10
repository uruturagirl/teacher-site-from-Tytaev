import { stress } from './stress';
import { paronyms } from './paronyms';
import { roots, prefixes, nn } from './spelling';
import { literatureTerms } from './literature';

export type { TrainerItem, TrainerSet, TrainerLayout } from './types';
export { stress };

export const trainerSets = [stress, paronyms, roots, prefixes, nn, literatureTerms];
