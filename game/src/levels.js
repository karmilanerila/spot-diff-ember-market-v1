// Level catalogue: six hand-built scenes, each with its differences
// listed by the id the scene painter checks, where they sit on the
// 600x450 panel, how generous the click radius is, and a fair hint.

import {
  paintEmberMarketScene, paintHarborDawnScene, paintRooftopGardenScene,
} from './scenes-a.js';
import {
  paintClocktowerSquareScene, paintDesertCaravanScene, paintSnowyVillageScene,
} from './scenes-b.js';

function difference(id, x, y, radius, label, hint) {
  return { id, x, y, radius, label, hint };
}

export const DIFFICULTIES = {
  relaxed: { label: 'Relaxed', timeScale: 1.5, hints: 5, wrongPenaltySeconds: 3 },
  normal: { label: 'Normal', timeScale: 1, hints: 3, wrongPenaltySeconds: 5 },
  expert: { label: 'Expert', timeScale: 0.72, hints: 2, wrongPenaltySeconds: 8 },
};

export const LEVELS = [
  {
    id: 'ember-market',
    name: 'Ember Market at Dusk',
    tagline: 'Lanterns, tea and one very smug cat.',
    timeSeconds: 150,
    paint: paintEmberMarketScene,
    differences: [
      difference('moon-full', 520, 58, 40, 'The moon filled itself in', 'Look up, top right.'),
      difference('lantern-teal', 92, 150, 38, 'A lantern changed its glow', 'The big lantern on the left.'),
      difference('sign-pie', 300, 117, 42, 'The stall sign changed its menu', 'Read the hanging sign.'),
      difference('bulb-missing', 415, 81, 28, 'One string bulb went dark', 'Follow the lights overhead.'),
      difference('awning-blue', 300, 212, 44, 'The middle awning swapped colours', 'Stripes, centre stall.'),
      difference('fruit-green', 84, 292, 42, 'The oranges turned into apples', 'Fruit pile, bottom left.'),
      difference('cat-gone', 468, 338, 40, 'The crate cat wandered off', 'Who sat on the crates?'),
    ],
  },
  {
    id: 'harbor-dawn',
    name: 'Harbor at Dawn',
    tagline: 'Sails, gulls and a lighthouse with secrets.',
    timeSeconds: 165,
    paint: paintHarborDawnScene,
    differences: [
      difference('flag-gone', 494, 60, 32, 'The lighthouse flag vanished', 'Above the lighthouse roof.'),
      difference('lamp-off', 480, 116, 36, 'The lighthouse lamp went out', 'No beam this morning.'),
      difference('gull-added', 336, 76, 30, 'An extra gull joined the sky', 'Count the birds.'),
      difference('window-dark', 122, 227, 32, 'A harbor window went dark', 'The blue house, left side.'),
      difference('sail-red', 196, 268, 50, 'The big sail turned red-striped', 'The nearest boat.'),
      difference('fish-sign', 268, 416, 40, 'The dock sign changed its catch', 'Read the dock sign.'),
      difference('barrel-blue', 368, 406, 38, 'A barrel got a blue coat', 'Barrels along the dock.'),
      difference('buoy-yellow', 522, 356, 36, 'The buoy changed colour', 'Bobbing by the rocks.'),
    ],
  },
  {
    id: 'rooftop-garden',
    name: 'Rooftop Garden',
    tagline: 'Laundry, tomatoes and a bee with places to be.',
    timeSeconds: 165,
    paint: paintRooftopGardenScene,
    differences: [
      difference('shirt-teal', 86, 142, 38, 'A shirt changed colour on the line', 'First shirt on the laundry line.'),
      difference('birdhouse-hole', 528, 124, 38, 'The birdhouse door became a flower', 'Top right, on the pole.'),
      difference('bee-gone', 410, 156, 32, 'The bee buzzed away', 'Something hovered mid-air.'),
      difference('sunflower-pink', 492, 196, 42, 'A sunflower blushed pink', 'The tall flower, right side.'),
      difference('tomatoes-fewer', 308, 250, 50, 'Three tomatoes were picked', 'Count the vine.'),
      difference('can-red', 108, 396, 44, 'The watering can turned red', 'Bottom left corner.'),
      difference('teapot-purple', 436, 376, 40, 'The teapot turned purple', 'On the little table.'),
      difference('cat-tail-down', 268, 388, 40, 'The garden cat lowered its tail', 'Watch the cat closely.'),
    ],
  },
  {
    id: 'clocktower-square',
    name: 'Clocktower Square',
    tagline: 'Pigeons, banners and a clock that lies.',
    timeSeconds: 180,
    paint: paintClocktowerSquareScene,
    differences: [
      difference('tower-flag-teal', 315, 34, 32, 'The tower flag changed colour', 'Right at the top.'),
      difference('clock-late', 300, 168, 48, 'The clock jumped hours ahead', 'What time is it, really?'),
      difference('banner-purple', 198, 146, 44, 'The left banners turned purple', 'Bunting by the tower.'),
      difference('bakery-sign', 78, 271, 44, 'The bakery became a bookshop', 'Read the left shop sign.'),
      difference('window-dark', 492, 212, 34, 'A square window went dark', 'Right building, upper floor.'),
      difference('fountain-dry', 300, 378, 54, 'The fountain ran dry', 'Centre of the plaza.'),
      difference('lamp-off', 168, 300, 38, 'A street lamp went out', 'Left lamp post.'),
      difference('bike-green', 492, 402, 48, 'The bicycle got a green frame', 'Parked bottom right.'),
      difference('pigeon-gone', 392, 428, 34, 'One pigeon flew the square', 'Count the pigeons.'),
    ],
  },
  {
    id: 'desert-caravan',
    name: 'Desert Caravan Camp',
    tagline: 'Camels, dates and lantern light on the dunes.',
    timeSeconds: 180,
    paint: paintDesertCaravanScene,
    differences: [
      difference('dates-gone', 92, 222, 40, 'The palm dates were harvested', 'Under the left palm crown.'),
      difference('camp-flag-gone', 239, 232, 34, 'The camp flag disappeared', 'Above the big tent.'),
      difference('tent-teal', 224, 300, 60, 'The big tent changed its stripes', 'Left tent, wide stripes.'),
      difference('camp-lantern-teal', 196, 330, 32, 'A camp lantern turned teal', 'Hanging by the big tent.'),
      difference('saddle-blue', 315, 329, 44, 'The lead camel got a blue saddle', 'The big camel, centre.'),
      difference('small-camel-saddle', 91, 386, 36, 'The young camel swapped saddles', 'The small camel, bottom left.'),
      difference('cactus-flower-gone', 548, 342, 34, 'The cactus flower closed', 'Top of the cactus.'),
      difference('rug-green', 238, 418, 54, 'The camp rug turned green', 'Spread on the sand.'),
      difference('jar-purple', 388, 424, 32, 'A water jar turned purple', 'Jars by the crates.'),
    ],
  },
  {
    id: 'snowy-village',
    name: 'Snowy Village',
    tagline: 'Wreaths, cocoa and a snowman in a new scarf.',
    timeSeconds: 195,
    paint: paintSnowyVillageScene,
    differences: [
      difference('moon-crescent', 72, 62, 38, 'The moon slimmed to a crescent', 'Top left corner.'),
      difference('wreath-gone', 102, 274, 34, 'The door wreath was taken down', 'Left house door.'),
      difference('window-dark', 140, 263, 34, 'A village window went dark', 'Left house, right window.'),
      difference('smoke-gone', 358, 104, 46, 'The chimney stopped smoking', 'Above the middle house.'),
      difference('icicles-gone', 306, 210, 46, 'The icicles melted away', 'Under the middle roof.'),
      difference('pine-star-gone', 196, 252, 34, 'The pine lost its star', 'Top of the tall pine.'),
      difference('scarf-teal', 292, 362, 38, 'The snowman swapped scarves', 'Around his neck.'),
      difference('sled-blue', 452, 420, 50, 'The sled turned blue', 'Loaded with presents.'),
      difference('lantern-green', 540, 392, 34, 'A lantern glows green now', 'Bottom right lantern.'),
      difference('sign-cocoa', 79, 409, 42, 'The inn sign advertises cocoa', 'Read the little sign.'),
    ],
  },
];

export function totalDifferences() {
  return LEVELS.reduce((sum, level) => sum + level.differences.length, 0);
}

export function hardestLevel() {
  return LEVELS.reduce((best, level) => (
    level.differences.length > best.differences.length ? level : best
  ), LEVELS[0]);
}

export function levelByIndex(index) {
  return LEVELS[Math.max(0, Math.min(LEVELS.length - 1, index))];
}
