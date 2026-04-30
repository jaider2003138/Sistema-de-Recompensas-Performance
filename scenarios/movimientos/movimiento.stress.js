import runMovimientoLoad, { setup } from './movimiento.load.js';
import { stressOptions } from '../../config/base.config.js';

export { setup };
export const options = stressOptions;

export default runMovimientoLoad;
