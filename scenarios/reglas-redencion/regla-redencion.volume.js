import { sleep } from 'k6';
import { volumeOptions } from '../../config/base.config.js';
import { thinkTimeSeconds, volumeSeedSize } from '../../config/env.js';
import { reglaRedencionPayload } from '../../data/load.data.js';
import { responseData } from '../../services/http.service.js';
import {
  crearReglaRedencion,
  listarReglasRedencion,
  obtenerReglaRedencionPorId
} from '../../services/regla-redencion.service.js';

export const options = volumeOptions;

function randomItem(items) {
  return items[Math.floor(Math.random() * items.length)];
}

export function setup() {
  const reglaIds = [];

  for (let i = 0; i < volumeSeedSize; i += 1) {
    const regla = responseData(
      crearReglaRedencion(reglaRedencionPayload(`reglas-redencion-volume-${i}`))
    );

    if (regla && regla.id) {
      reglaIds.push(regla.id);
    }
  }

  return { reglaIds };
}

export default function (data) {
  listarReglasRedencion();

  if (data.reglaIds.length > 0) {
    obtenerReglaRedencionPorId(randomItem(data.reglaIds));
  }

  sleep(thinkTimeSeconds);
}
