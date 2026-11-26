export const BLUEPRINT_CATEGORY = 'Blueprint';

// Add an existing catalog item's exact name here to make a matching blueprint.
const starterItems = [
  'Clockwork Amulet',
  'Propeller Helm',
  "Detective's Monocle",
  'Lightscreen Hover Boots',
  'Far Gear',
  'Powered Armor',
];

export function createBlueprints(items) {
  const byName = new Map(items.filter((item) => item.available !== false).map((item) => [item.name, item]));
  return starterItems.map((name) => {
    const item = byName.get(name);
    if (!item) throw new Error(`Blueprint counterpart missing: ${name}`);
    return {
      id: `blueprint:${item.id}`,
      name: `Blueprint: ${name}`,
      blueprintOf: item.id,
      variants: [...new Set(item.variants.map(({ rarity }) => rarity))].map((rarity) => ({
        category: BLUEPRINT_CATEGORY, rarity,
      })),
      types: item.types,
      themes: [...new Set([...item.themes, 'Paper'])],
      tagBasis: 'derived',
    };
  });
}

export function eligibleForInventor(entry, inventor) {
  return entry.category !== BLUEPRINT_CATEGORY || inventor === true;
}
