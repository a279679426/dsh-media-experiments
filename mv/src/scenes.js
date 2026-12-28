import './shots_a.js';
import './shots_b.js';
import { SCENES } from './stage.js';
SCENES.sort((a, b) => a.t0 - b.t0);
export { SCENES };
