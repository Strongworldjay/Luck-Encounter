import test from 'node:test';
import assert from 'node:assert/strict';
import { OCULAR_ART_FAMILIES } from '../src/data/items/ocularArts.js';
import { NEW_ART_ITEMS } from '../src/data/items/newArts.js';
import { ITEMS, EMPTY_FILTERS, filterEntries, toEntries } from '../src/data/items/index.js';
import { isMidanExclusive } from '../src/data/items/midan.js';
import { SHOP_ITEM_CATEGORIES, SHOP_PRESETS } from '../src/config/itemGroups.js';
import { REWARD_ITEM_TYPES } from '../src/config/rewards.js';
import { lootBoxPools, openLootBox } from '../src/utils/lootBoxes.js';

const entries = toEntries();

test('all 60 ocular Art families have six ranks and one matching Skill Book', () => {
  assert.equal(OCULAR_ART_FAMILIES.length, 60);
  assert.equal(OCULAR_ART_FAMILIES.filter((art) => art.category === 'MagicArt').length, 15);
  assert.equal(OCULAR_ART_FAMILIES.filter((art) => art.category === 'BoostArt').length, 30);
  assert.equal(OCULAR_ART_FAMILIES.filter((art) => art.category === 'PassiveArt').length, 15);
  assert.equal(new Set(OCULAR_ART_FAMILIES.map((art) => art.name)).size, 60);
  for (const art of OCULAR_ART_FAMILIES) {
    const ranks = NEW_ART_ITEMS.filter((item) => item.name.startsWith(`${art.name} `));
    assert.deepEqual(ranks.map((item) => item.name), ['F','D','C','B','A','S'].map((rank) => `${art.name} ${rank}`), art.name);
    assert(ranks.every((item) => item.variants[0].category === art.category), art.name);
    const books = ITEMS.filter((item) => item.teachesArt?.name === art.name);
    assert.equal(books.length, 1, art.name);
    assert.equal(books[0].teachesArt.category, art.category);
    assert.equal(books[0].variants[0].rarity, 'Uncommon');
  }
  assert(ITEMS.some((item) => item.name === 'Boost Art Skill Book: Eye of Perfect Clarity'));
});

test('Non Midan excludes System entries across regular item categories', () => {
  for (const name of [
    'Mana Scimitar', 'Stamina Plate', 'Mana Potion', 'EXP Flask',
    'Skill Point Flask', 'Empty Aspect Orb', 'Warp Crystal',
    '+1 Enchantment Gem',
    'S Rank System Calling Scroll: Ascended Calling Crown of the Worldspine',
    'Magic Art Skill Book: Flash',
  ]) {
    const item = ITEMS.find((entry) => entry.name === name);
    assert(item, name);
    assert(isMidanExclusive(item), name);
  }
  for (const name of ['Potion of Standard Healing', 'Adamantine Longsword', 'Infernal Calling Spell Scroll']) {
    const item = ITEMS.find((entry) => entry.name === name);
    assert(item, name);
    assert(!isMidanExclusive(item), name);
  }
  const filters = { ...EMPTY_FILTERS, nonMidan:true };
  for (const categories of [SHOP_ITEM_CATEGORIES, REWARD_ITEM_TYPES]) {
    const pool = filterEntries(entries.filter((entry) => categories.includes(entry.category)), filters);
    assert(pool.length);
    assert(pool.every((item) => !isMidanExclusive(item)));
  }
  assert(SHOP_PRESETS['Magic Shop'].includes('SkillBook'));
  assert(SHOP_PRESETS['General Store'].includes('SkillBook'));
});

test('Non Midan applies to both main and bonus Loot Box rewards', () => {
  const filters = { ...EMPTY_FILTERS, nonMidan:true };
  for (const type of ['Random', 'Jewelry', 'Supplies']) {
    const { main, bonus } = lootBoxPools(entries, filters, type);
    assert(main.length, type);
    assert(main.every((item) => !isMidanExclusive(item)), type);
    assert(Object.values(bonus).flat().every((item) => !isMidanExclusive(item)), type);
    assert.deepEqual(bonus.SkillBook, []);
  }
  const result = openLootBox(entries, { rarity:'Rare', type:'Random', filters }, () => .999);
  assert(result?.items.every((item) => !isMidanExclusive(item)));
  assert(lootBoxPools(entries, EMPTY_FILTERS, 'Random').bonus.SkillBook.length > 0);
});
