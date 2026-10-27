// Ocular Art families use the standard F–S progression. One Skill Book per
// family is derived by the shared catalog builder.
const gazes = [
  ['Petrifying Gaze', 'Petrified'], ['Withering Gaze', 'Necrotic'],
  ['Ruinous Gaze', 'Chaos'], ['Death Gaze', 'Necrotic'],
  ['Burning Gaze', 'Lava'], ['Soul-Piercing Gaze', 'Psychic'],
  ['Disintegration Gaze', 'Arcane'], ['Annihilation Gaze', 'Void'],
  ['Evil Eye: Misfortune', 'Chaos'], ['Evil Eye: Bloodletting', 'Blood'],
  ['Evil Eye: Oblivion', 'Void'], ['Evil Eye: Subjugation', 'Psychic'],
  ['Evil Eye: Madness', 'Psychic'], ['Evil Eye: Soul Shackles', 'Necrotic'],
  ['Evil Eye: Corruption', 'Toxic'],
];

const boosts = [
  ['Eyes of the Predator', 'Primal', 'Beast'],
  ['Eyes of the Duelist', 'Order'], ['Eyes of the Hunter', 'Forest'],
  ['Eyes of the Emperor', 'Gold'], ['Eyes of the Oracle', 'Time'],
  ['Eyes of the Dead', 'Undead', 'Undead'],
  ['Eyes of the Dragon', 'Primal', 'Dragon'],
  ['Eyes of the Executioner', 'Blood'], ['Thousandfold Eye', 'Psychic'],
  ['Phantom Eye', 'Ethereal'], ['Battle Eye', 'Primal'],
  ['All-Seeing Eye', 'Arcane'], ['Eyes of the Usurper', 'Shadow'],
  ['Eyes of the Unshaken', 'Order'],
  ['Mystic Eyes of Severance', 'Arcane'],
  ['Mystic Eyes of Causality', 'Time'],
  ['Mystic Eyes of Stillness', 'Order'],
  ['Mystic Eyes of Reversal', 'Mirror'],
  ['Mystic Eyes of Dominion', 'Psychic'],
  ['Mystic Eyes of Reflection', 'Mirror'],
  ['Mystic Eyes of Nothingness', 'Void'],
  ['Mystic Eyes of Eternity', 'Time'],
  ['Mystic Eyes of Falsehood', 'Illusion'],
  ['Mystic Eyes of the End', 'Necrotic'],
  ['Mystic Eyes of Creation', 'Arcane'],
  ['Mystic Eyes of Destruction', 'Chaos'],
  ['Mystic Eyes of Providence', 'Celestial'],
  ['Mystic Eyes of Equilibrium', 'Order'],
  ['Mystic Eyes of the Unwritten', 'Void'],
  ['Eye of Perfect Clarity', 'Light'],
];

const passives = [
  ['Mana Sight', 'Arcane'], ['Soul Sight', 'Psychic'],
  ['Heat Sight', 'Lava'], ['Blood Sight', 'Blood'],
  ['Spirit Sight', 'Ethereal'], ['Weakness Sight', 'Primal'],
  ["Predator's Vision", 'Primal', 'Beast'],
  ['Peripheral Mastery', 'Primal'], ['Blindspot Vision', 'Shadow'],
  ['Death Perception', 'Necrotic'], ['Threadsight', 'Web'],
  ['Farsight', 'Sky'], ['Aether Sight', 'Arcane'],
  ['Veilpiercer', 'Illusion'], ['Truesight', 'Light'],
];

const family = (category, [name, theme, type = 'Neutral']) => ({
  name, category, themes: [theme], types: [type], firstRank: 'F',
});

export const OCULAR_ART_FAMILIES = [
  ...gazes.map((row) => family('MagicArt', row)),
  ...boosts.map((row) => family('BoostArt', row)),
  ...passives.map((row) => family('PassiveArt', row)),
];
