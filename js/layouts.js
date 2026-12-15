/**
 * Quiet Mahjong — authored layouts. Each layout is layers of ASCII rows:
 * '#' is a tile at column c, row r of that layer. Even layers sit on the
 * base grid (x = 2c, y = 2r); odd layers straddle it (x = 2c + 1, y = 2r + 1),
 * as in rules.layoutFor. A layout needs an even tile count.
 */
const L = (id, name, tier, layers) => ({ id, name, tier, layers });

/** The permanent shelf. */
export const SHELF = [
  L('pagoda', 'Pagoda', 'medium', [
    ['##########', '##########', '##########'],
    ['########', '########'],
    ['', ' ######'],
  ]),
  L('lantern-row', 'Lantern Row', 'small', [
    ['############', '', '############'],
    ['  ########'],
  ]),
  L('stepping-pond', 'Stepping Pond', 'medium', [
    ['  ######', ' ########', '##########', '##########', ' ########', '  ######'],
    ['   ####', '   ####', '   ####'],
  ]),
  L('twin-moons', 'Twin Moons', 'medium', [
    ['  ####  ####  ', '######  ######', '######  ######', '  ####  ####  '],
    ['  ###   ###', '  ###   ###'],
  ]),
  L('long-bridge', 'Long Bridge', 'large', [
    ['##############', '##############', '##############'],
    [' ############', ' ############'],
    ['  ##########', '  ##########'],
    ['   ########'],
  ]),
  L('stone-ring', 'Stone Ring', 'medium', [
    ['  ######  ', ' ##    ## ', '##      ##', '##      ##', ' ##    ## ', '  ######  '],
    ['  #####', '', '', '', '  #####'],
  ]),
  L('moon-terrace', 'Moon Terrace', 'grand', [
    ['############', '############', '############', '############', '############', '############'],
    [' ##########', ' ##########', ' ##########', ' ##########'],
    ['  ########', '  ########', '  ########'],
    ['   ######', '   ######'],
  ]),
  L('crescent', 'Crescent', 'small', [
    [' ####', '###', '##', '###', ' ####'],
    ['##'],
  ]),
];

/** Rotating packs: one is on the shelf at a time, replaced every PACK_DAYS. */
export const PACK_DAYS = 28;
export const PACKS = [
  { id: 'blossom', name: 'Blossom Pack', layouts: [
    L('petal-fan', 'Petal Fan', 'medium', [
      ['    ##    ', '  ######  ', ' ######## ', '##########', ' ######## ', '  ######  '],
      ['   ####', '  ####', '   ##'],
    ]),
    L('plum-bough', 'Plum Bough', 'small', [
      ['  ####', ' ######', '########', ' ######', '  ####'],
      ['  ###', '  ###'],
    ]),
    L('falling-petals', 'Falling Petals', 'large', [
      ['#  #  #  #  #', ' ## ## ## ## ', '#  #  #  #  #', ' ######## ##', '############', ' ##########'],
      ['  ####  ####', '  ####  ####', '   ##   ##'],
    ]),
  ] },
  { id: 'harvest', name: 'Harvest Pack', layouts: [
    L('rice-terraces', 'Rice Terraces', 'large', [
      ['##############', '##############', '##############', '##############'],
      [' ############', ' ############', ' ############'],
      ['  ##########', '  ##########'],
      ['   ########'],
    ]),
    L('lantern-gate', 'Lantern Gate', 'medium', [
      ['##  ####  ##', '##  ####  ##', '############', '############', '##        ##', '##        ##'],
      ['    ####', '    ####'],
    ]),
    L('wheat-sheaf', 'Wheat Sheaf', 'small', [
      ['  ##  ', ' #### ', '######', '######', ' #### '],
      [' ####'],
    ]),
  ] },
  { id: 'frost', name: 'Frost Pack', layouts: [
    L('snowflake', 'Snowflake', 'large', [
      ['     ##     ', '  ## #### ## ', '  ########## ', '############', '  ########## ', '  ## #### ## ', '     ##     '],
      ['   ####', '   ####', '   ####'],
    ]),
    L('ice-steps', 'Ice Steps', 'medium', [
      ['########', ' #######', '  ######', '   #####', '    ####'],
      ['  ####', '   ##'],
    ]),
    L('hush', 'Hush', 'small', [
      ['########', '########', '########'],
    ]),
  ] },
];

export function allLayouts() { return SHELF.concat(PACKS.flatMap(p => p.layouts)); }
export function layoutDef(id) { return allLayouts().find(l => l.id === id) || null; }

/** Tile positions {x,y,z} for a layout id, sorted bottom layer first. */
export function layoutPositions(id) {
  const def = layoutDef(id);
  if (!def) return null;
  const out = [];
  def.layers.forEach((rows, z) => {
    rows.forEach((row, r) => {
      for (let c = 0; c < row.length; c++) {
        if (row[c] === '#') out.push({ x: c * 2 + (z % 2), y: r * 2 + (z % 2), z });
      }
    });
  });
  out.sort((a, b) => a.z - b.z || a.y - b.y || a.x - b.x);
  return out;
}

/** The pack on the shelf for a UTC date ('YYYY-MM-DD') and when it leaves. */
export function activePack(dateIso) {
  const day = Math.floor(Date.parse(dateIso + 'T00:00:00Z') / 86400000);
  const n = Math.floor(day / PACK_DAYS);
  return { pack: PACKS[n % PACKS.length], until: new Date((n + 1) * PACK_DAYS * 86400000).toISOString().slice(0, 10) };
}
