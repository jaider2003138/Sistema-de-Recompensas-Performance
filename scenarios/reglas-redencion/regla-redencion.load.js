import { sleep } from 'k6';
import { loadOptions } from '../../config/base.config.js';
import { thinkTimeSeconds } from '../../config/env.js';
import {
  reglaRedencionPayload,
  reglaRedencionUpdatePayload
} from '../../data/load.data.js';
import { responseData } from '../../services/http.service.js';
import {
  actualizarReglaRedencion,
  cambiarEstadoReglaRedencion,
  crearReglaRedencion,
  listarReglasRedencion,
  obtenerReglaRedencionPorId
} from '../../services/regla-redencion.service.js';

export const options = loadOptions;

export default function () {
  const crearResponse = crearReglaRedencion(reglaRedencionPayload());
  const regla = responseData(crearResponse);

  listarReglasRedencion();

  if (regla && regla.id) {
    obtenerReglaRedencionPorId(regla.id);
    actualizarReglaRedencion(regla.id, reglaRedencionUpdatePayload());
    cambiarEstadoReglaRedencion(regla.id, true);
  }

  sleep(thinkTimeSeconds);
}
