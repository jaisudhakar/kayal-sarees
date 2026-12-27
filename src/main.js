import './styles/main.css';
import { $, $$ } from './lib/stage.js';
import { brand } from './data/brand.js';
import { headings, nav, needle } from './lib/ui.js';
import { initBag } from './lib/bag.js';
import { intro } from './sections/intro.js';
import { hero } from './sections/hero.js';
import { ticker } from './sections/ticker.js';
import { moodsSection } from './sections/moods.js';
import { look } from './sections/look.js';
import { yards } from './sections/yards.js';
import { muse } from './sections/muse.js';
import { sareesSection } from './sections/sarees.js';
import { rack } from './sections/rack.js';
import { filmsSection } from './sections/films.js';
import { bridal } from './sections/bridal.js';
import { loom } from './sections/loom.js';
import { end } from './sections/end.js';
$$('[data-brand]').forEach(e => { e.textContent = brand.name; }); $$('[data-tamil]').forEach(e => { e.textContent = brand.tamil; });
initBag(); const h = hero(); intro(h.ready).then(h.start);
// one broken section must never take the others down
for (const f of [ticker, moodsSection, look, yards, muse, sareesSection, rack, filmsSection, bridal, loom, end, headings, nav, needle]) try { f(); } catch (e) { console.error(f.name, e); }
