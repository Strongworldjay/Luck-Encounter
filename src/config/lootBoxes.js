// A box has one main item. Its rarity is weighted around the selected tier.
// Optional category drops use the existing chest bonus rates and rarity tables.
export const LOOT_BOX_WEIGHTS = {
  Common:    { Common: .95, Uncommon: .05 },
  Uncommon:  { Common: .20, Uncommon: .70, Rare: .5 },
  Rare:      { Uncommon: .20, Rare: .75, VeryRare: .5 },
  VeryRare:  { Rare: .20, VeryRare: .75, Legendary: .5 },
  Legendary: { VeryRare: .20, Legendary: .75, Unique: .5 },
  Unique:    { Legendary: .25, Unique: .75 },
};
