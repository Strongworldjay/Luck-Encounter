import { WORLD_ART_CATEGORIES } from './taxonomy.js';

const SYSTEM_CATEGORIES = new Set([
  ...WORLD_ART_CATEGORIES, 'SkillBook', 'Mana', 'Stamina', 'SkillPoints',
  'Experience', 'EXP',
]);

// Names identify Midan-only equipment and consumables that share otherwise
// ordinary categories (Potion, Scrolls, Gems, Sword, and so on).
const SYSTEM_NAME = /\b(?:mana|stamina|skill points?|exp|system calling|world arts?|attack arts?|boost arts?|passive arts?|monster crystals?|warp crystals?|aspect orb|enchantment gems?)\b/i;

export function isMidanExclusive(item) {
  return (item.variants ?? [item]).some((variant) => SYSTEM_CATEGORIES.has(variant.category))
    || SYSTEM_NAME.test(item.name);
}
