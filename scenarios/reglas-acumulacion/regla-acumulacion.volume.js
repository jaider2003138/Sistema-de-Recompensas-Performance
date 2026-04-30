import { sleep } from 'k6';
import { volumeOptions } from '../../config/base.config.js';
import { thinkTimeSeconds, volumeSeedSize } from '../../config/env.js';
import { reglaAcumulacionPayload } from '../../data/load.data.js';
import { responseData } from '../../services/http.service.js';
import {
  crearReglaAcumulacion,
  listarReglasAcumulacion,
  obtenerReglaAcumulacionPorId
} from '../../services/regla-acumulacion.service.js';

export const options = volumeOptions;

function randomItem(items) {
  return items[Math.floor(Math.random() * items.length)];
}

export function setup() {
  const reglaIds = [];

  for (let i = 0; i < volumeSeedSize; i += 1) {
    const regla = responseData(
      crearReglaAcumulacion(reglaAcumulacionPayload(`reglas-acumulacion-volume-${i}`))
    );

    if (regla && regla.id) {
      reglaIds.push(regla.id);
    }
  }

  return { reglaIds };
}

export default function (data) {
  listarReglasAcumulacion();

  if (data.reglaIds.length > 0) {
    obtenerReglaAcumulacionPorId(randomItem(data.reglaIds));
  }

  sleep(thinkTimeSeconds);
}
