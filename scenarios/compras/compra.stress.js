import runCompraLoad, { setup } from './compra.load.js';
import { stressOptions } from '../../config/base.config.js';

export { setup };
export const options = stressOptions;

export default runCompraLoad;
