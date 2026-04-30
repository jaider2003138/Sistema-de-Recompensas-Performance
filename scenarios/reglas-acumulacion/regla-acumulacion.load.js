import { sleep } from 'k6';
import { loadOptions } from '../../config/base.config.js';
import { thinkTimeSeconds } from '../../config/env.js';
import {
  reglaAcumulacionPayload,
  reglaAcumulacionUpdatePayload
} from '../../data/load.data.js';
import { responseData } from '../../services/http.service.js';
import {
  actualizarReglaAcumulacion,
  cambiarEstadoReglaAcumulacion,
  crearReglaAcumulacion,
  listarReglasAcumulacion,
  obtenerReglaAcumulacionPorId
} from '../../services/regla-acumulacion.service.js';

export const options = loadOptions;

export default function () {
  const crearResponse = crearReglaAcumulacion(reglaAcumulacionPayload());
  const regla = responseData(crearResponse);

  listarReglasAcumulacion();

  if (regla && regla.id) {
    obtenerReglaAcumulacionPorId(regla.id);
    actualizarReglaAcumulacion(regla.id, reglaAcumulacionUpdatePayload());
    cambiarEstadoReglaAcumulacion(regla.id, true);
  }

  sleep(thinkTimeSeconds);
}
