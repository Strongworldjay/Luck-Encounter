import test from 'node:test';
import assert from 'node:assert/strict';
import { EMPTY_FILTERS, ITEMS, ITEM_BY_ID, filterEntries, toEntries } from '../src/data/items/index.js';
import { BLUEPRINT_CATEGORY } from '../src/data/items/blueprints.js';
import { SHOP_ITEM_CATEGORIES } from '../src/config/itemGroups.js';
import { REWARD_ITEM_TYPES } from '../src/config/rewards.js';
import { chestPools } from '../src/utils/chestPools.js';
import { openLootBox } from '../src/utils/lootBoxes.js';
import { crystalPools } from '../src/utils/monsterCrystals.js';

const entries = toEntries();
const isBlueprint = (entry) => entry.category === BLUEPRINT_CATEGORY;

test('starter blueprints are separate catalog items with their counterpart rarity', () => {
  const plans = ITEMS.filter((item) => item.blueprintOf);
  assert(plans.some((plan) => plan.name === 'Blueprint: Lightscreen Hover Boots'));
  assert(plans.some((plan) => plan.name === "Blueprint: Detective's Monocle"));
  for (const plan of plans) {
    const counterpart = ITEM_BY_ID.get(plan.blueprintOf);
    assert(counterpart);
    assert.equal(plan.name, `Blueprint: ${counterpart.name}`);
    assert(plan.variants.every(isBlueprint));
    assert.deepEqual(new Set(plan.variants.map((v) => v.rarity)), new Set(counterpart.variants.map((v) => v.rarity)));
  }
});

test('shop stock, card rewards, chests and crystal pools require Inventor for blueprints', () => {
  const crystal = { type: 'Construct', rarity: 'Rare' };
  const pools = (inventor) => {
    const filters = { ...EMPTY_FILTERS, inventor };
    const { matching, neutral } = crystalPools(entries, { ...crystal, inventor });
    return [
      filterEntries(entries.filter((entry) => SHOP_ITEM_CATEGORIES.includes(entry.category)), filters),
      filterEntries(entries.filter((entry) => REWARD_ITEM_TYPES.includes(entry.category)), filters),
      chestPools(entries, filters, 'Random').main,
      [...matching, ...neutral],
    ];
  };
  assert(pools(false).every((pool) => !pool.some(isBlueprint)));
  assert(pools(true).every((pool) => pool.some(isBlueprint) && pool.some((entry) => !isBlueprint(entry))));
});

test('a Blueprint category selection yields a Loot Box reward only with Inventor enabled', () => {
  const filters = { ...EMPTY_FILTERS, categories: [BLUEPRINT_CATEGORY] };
  const box = { type: 'Random', rarity: 'Rare' };
  assert.equal(openLootBox(entries, { ...box, filters }, () => .9), null);
  const result = openLootBox(entries, { ...box, filters: { ...filters, inventor: true } }, () => .9);
  assert.equal(result.items.length, 1);
  assert(isBlueprint(result.items[0]));
});
