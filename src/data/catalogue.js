// Sample catalogue. Prices are in rupees and invented for the demo.
import { silks } from './silks.js';
const S = (id, kind, price, colour) => ({ id: 's-' + id, silk: id, name: silks[id].name, kind, price, colour, img: `/art/cards/${id}.webp` });
export const sarees = [
  S('mayil', 'Kanjivaram', 28400, 'Blue'), S('manjal', 'Kanjivaram', 24800, 'Yellow'), S('kumkum', 'Bridal', 46500, 'Red'), S('neerali', 'Soft silk', 14200, 'Green'),
  S('thamarai', 'Kanjivaram', 26900, 'Pink'), S('karuppu', 'Bridal', 52800, 'Dark'), S('kovai', 'Soft silk', 12600, 'Pink'), S('kadal', 'Kanjivaram', 31200, 'Blue'),
  S('madras', 'Checks', 9800, 'Green'), S('vennila', 'Tissue', 34600, 'Ivory'), S('naaval', 'Kanjivaram', 29800, 'Violet'), S('pachai', 'Soft silk', 11900, 'Green'),
  S('maanthalir', 'Kanjivaram', 25600, 'Red'), S('megam', 'Soft silk', 13400, 'Blue'), S('koorai', 'Checks', 16900, 'Yellow'), S('panneer', 'Tissue', 21800, 'Pink'),
  S('arakku', 'Bridal', 58200, 'Red'), S('ilai', 'Kanjivaram', 27300, 'Green'), S('mazhai', 'Soft silk', 12900, 'Blue'), S('sandhanam', 'Tissue', 23700, 'Ivory'),
  S('neelamani', 'Kanjivaram', 33100, 'Blue'), S('semmann', 'Checks', 10400, 'Red'), S('kattam', 'Checks', 11200, 'Violet'), S('sevvandhi', 'Kanjivaram', 22500, 'Yellow'),
];
export const kinds = ['All', 'Kanjivaram', 'Bridal', 'Soft silk', 'Tissue', 'Checks'];
export const colours = ['Any colour', 'Red', 'Pink', 'Yellow', 'Green', 'Blue', 'Violet', 'Ivory', 'Dark'];
export const priceBands = [['Any price', 0, 1e9], ['Under ₹15,000', 0, 15000], ['₹15,000 to ₹30,000', 15000, 30001], ['Above ₹30,000', 30001, 1e9]];
export const priceOf = Object.fromEntries(sarees.map(s => [s.silk, s.price]));

const gems = { ruby: 'Ruby', emerald: 'Emerald', pearl: 'Pearl' };
// where each woman wears each piece, as x and y from 0 to 1. `c` is the middle of her body, `w` the photo width.
const worn = {
  mayil: { w: 393, c: .42, blouse: [.76, .29], necklace: [.48, .165], jhumka: [.42, .125], bangles: [.8, .475], belt: [.38, .37] },
  thamarai: { w: 480, c: .6, blouse: [.35, .225], necklace: [.62, .17], jhumka: [.56, .12], bangles: [.9, .5], belt: [.62, .37] },
  manjal: { w: 383, c: .48, blouse: [.14, .245], necklace: [.48, .175], jhumka: [.55, .115], bangles: [.63, .43], belt: [.47, .37] },
  kadal: { w: 724, c: .34, blouse: [.31, .23], necklace: [.31, .165], jhumka: [.25, .12], bangles: [.765, .31], belt: [.34, .35] },
  kumkum: { w: 369, c: .46, blouse: [.15, .26], necklace: [.42, .23], jhumka: [.5, .115], bangles: [.6, .375], belt: [.41, .345] },
  ilai: { w: 641, c: .3, blouse: [.14, .25], necklace: [.335, .17], jhumka: [.35, .11], bangles: [.455, .325], belt: [.325, .36] },
  naaval: { w: 352, c: .48, blouse: [.85, .265], necklace: [.5, .165], jhumka: [.55, .115], bangles: [.9, .485], belt: [.49, .35] },
  sandhanam: { w: 387, c: .5, blouse: [.16, .25], necklace: [.5, .165], jhumka: [.55, .11], bangles: [.27, .37], belt: [.5, .33] },
};
const look = (silk, title, gem, note) => {
  const b = 2900 + (silk.length * 173) % 1500, g = gems[gem], W = worn[silk];
  const P = (k, name, price, img, at) => ({ id: `l-${silk}-${k}`, name, price, img, at });
  return { silk, title, note, w: W.w, c: W.c, img: `/art/women/${silk}.webp`, pieces: [
    P('saree', silks[silk].name, priceOf[silk], `/art/pieces/saree-${silk}.webp`, [W.c, .6, 1.3]),
    P('blouse', 'Zari Border Blouse', b, `/art/pieces/blouse-${silk}.webp`, [...W.blouse, 2.5]),
    P('necklace', `${g} Fish Haaram`, gem === 'ruby' ? 8600 : 9400, `/art/pieces/necklace-${gem}.webp`, [...W.necklace, 3.4]),
    P('jhumka', `${g} Jhumkas`, 4300, `/art/pieces/jhumka-${gem}.webp`, [...W.jhumka, 3.3]),
    P('bangles', 'Glass and Gold Bangles', 3200, `/art/pieces/bangles-${silk}.webp`, [...W.bangles, 3]),
    P('belt', `${g} Ottiyanam`, 11800, `/art/pieces/belt-${gem}.webp`, [...W.belt, 2.7]),
  ] };
};
export const looks = [
  look('mayil', 'Peacock hour', 'ruby', 'For the evening reception'), look('thamarai', 'Lotus tank', 'emerald', 'For a morning at the temple'),
  look('manjal', 'Turmeric day', 'ruby', 'For the nalangu'), look('kadal', 'Deep water', 'pearl', 'For the last guest to leave'),
  look('kumkum', 'Muhurtham red', 'ruby', 'For the hour itself'), look('ilai', 'Banana leaf', 'emerald', 'For the wedding lunch'),
  look('naaval', 'Jamun season', 'pearl', 'For the sangeet'), look('sandhanam', 'Sandal and jasmine', 'emerald', 'For the quiet days after'),
];
const rack = (silk, type, name, price) => { const k = { saree: 'saree', short: 'short', long: 'long' }[type]; return { id: `r-${k}-${silk}`, silk, type, name, price, front: `/art/rack/${k}-${silk}-front.webp`, back: `/art/rack/${k}-${silk}-back.webp` }; };
export const rackPieces = [
  ...['koorai', 'kadal', 'sandhanam', 'madras', 'naaval', 'mayil', 'kumkum', 'ilai', 'mazhai'].map(k => rack(k, 'saree', silks[k].name, priceOf[k])),
  ...[['mayil', 3400], ['kumkum', 3900], ['thamarai', 3600], ['kadal', 3500], ['manjal', 3700]].map(([k, p]) => rack(k, 'short', silks[k].name.split(' ')[0] + ' Elbow Blouse', p)),
  ...[['thamarai', 4800], ['ilai', 4600], ['naaval', 4900], ['sevvandhi', 4700]].map(([k, p]) => rack(k, 'long', silks[k].name.split(' ')[0] + ' Full-Sleeve Blouse', p)),
];
export const rackTypes = [['all', 'Everything'], ['saree', 'Sarees'], ['short', 'Elbow blouses'], ['long', 'Full-sleeve blouses']];

export const moods = [
  { id: 'muhurtham', title: 'Muhurtham', silk: 'kumkum', line: 'Red silk, wet flowers, seven steps', to: '#bridal' },
  { id: 'temple', title: 'Temple morning', silk: 'thamarai', line: 'Stone still cool under your feet', to: '#look' },
  { id: 'heirloom', title: 'Heirloom', silk: 'naaval', line: 'Your grandmother would ask to hold it', to: '#muse' },
  { id: 'festival', title: 'Pongal light', silk: 'manjal', line: 'Turmeric, sugarcane, a loud kitchen', to: '#sarees' },
  { id: 'everyday', title: 'Everyday silk', silk: 'ilai', line: 'Light enough to forget you wear it', to: '#rack' },
  { id: 'evening', title: 'After dark', silk: 'kadal', line: 'Deep water, one lamp, gold thread', to: '#films' },
];
export const muses = ['kumkum', 'mayil', 'sevvandhi', 'naaval', 'manjal', 'thamarai', 'kadal', 'arakku', 'ilai', 'sandhanam'].map((k, i) => ({
  id: 'm-' + k, silk: k, name: silks[k].name, price: priceOf[k], img: `/art/muse/${k}.webp`,
  line: ['Mango buttas on wedding red.', 'Teal one way, blue the other.', 'A climbing vine in burnt orange.', 'Jamun purple that flares to pink.', 'Gold coins on a turmeric ground.', 'Lotus pink with a leaf green edge.', 'Fish buttas on deep sea blue.', 'Lac maroon, the oldest bridal shade.', 'Banana leaf green, kumkum border.', 'Sandal ivory with a red temple edge.'][i],
}));
export const brides = [['kumkum', 'Agni Muhurtham', 64800], ['manjal', 'Nalangu Gold', 41200], ['naaval', 'Naaval Nischayam', 48700], ['thamarai', 'Thamarai Kalyanam', 52300], ['ilai', 'Vaazhai Pandal', 44900], ['arakku', 'Arakku Thaali', 71500], ['kadal', 'Kadal Reception', 56400]]
  .map(([silk, name, price]) => ({ id: 'b-' + silk, silk, name, price, img: `/art/brides/${silk}.webp` }));
export const films = [
  { id: 'flame', title: 'Petals at the muhurtham', line: 'Kumkum Muhurtham' }, { id: 'temple', title: 'Lotus for the temple', line: 'Thamarai Pink' },
  { id: 'ripple', title: 'Wind in the banana garden', line: 'Vaazhai Ilai' }, { id: 'loom', title: 'One row at a time', line: 'On the handloom' }, { id: 'shoal', title: 'After dark, by the water', line: 'Kadal Neelam' },
];
export const loomSilks = ['kumkum', 'kadal', 'sandhanam', 'koorai', 'naaval', 'manjal', 'mayil', 'madras', 'thamarai'];
